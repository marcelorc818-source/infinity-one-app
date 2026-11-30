import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Dumbbell,
  Flame,
  Heart,
  History,
  Home,
  Info,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  SkipForward,
  Sliders,
  Sparkles,
  Timer,
} from 'lucide-react';
import { WORKOUT_ROUTINES } from '../../data/content';
import {
  EXERCISE_LIBRARY,
  buildPersonalizedWeeklyPlan,
  evaluateSmartProgress,
  getExercisesForRoutine,
} from '../../data/exercises';
import {
  getExerciseImageForStage,
  getRoutineImageForStage,
} from '../../data/stageMedia';
import {
  CompletedSession,
  ExerciseItem,
  ExerciseSessionLog,
  MoveCategory,
  MuscleGroupId,
  UserPreferences,
  WorkoutFeedback,
  WorkoutRoutine,
} from '../../types/infinity';
import { ResilientImage } from '../ResilientImage';
import { VitaOrb } from '../VitaOrb';
import { ExerciseDetailModal } from './ExerciseDetailModal';

interface MoveModuleProps {
  prefs: UserPreferences;
  place: 'Casa' | 'Gimnasio';
  onChangePlace: (place: 'Casa' | 'Gimnasio') => void;
  selectedRoutine: WorkoutRoutine | null;
  onSelectRoutine: (routine: WorkoutRoutine | null) => void;
  completedRoutineIdsToday: string[];
  sessionsHistory: CompletedSession[];
  favoriteRoutineIds: string[];
  favoriteExerciseIds: string[];
  onToggleFavoriteRoutine: (routineId: string) => void;
  onToggleFavoriteExercise: (exerciseId: string) => void;
  onCompleteRoutine: (
    routine: WorkoutRoutine,
    details: {
      exerciseLogs: ExerciseSessionLog[];
      feedback: WorkoutFeedback;
      adequateRecovery: boolean;
      progressionGuidance: string;
      targetMuscles: MuscleGroupId[];
      totalVolumeKg: number;
    }
  ) => void;
}

type MoveSubView = 'plan' | 'biblioteca' | 'historial';

const CATEGORIES: (MoveCategory | 'Favoritos')[] = [
  'Todos',
  'Fuerza',
  'Movilidad',
  'Cardio',
  'Equilibrio',
  'Favoritos',
];

const REST_PRESETS = [30, 45, 60, 90, 120];

const FEEDBACK_OPTIONS: {
  id: WorkoutFeedback;
  label: string;
  hint: string;
}[] = [
  { id: 'facil', label: 'Fácil', hint: 'Sobró bastante reserva técnica' },
  { id: 'adecuado', label: 'Adecuado', hint: 'Reto controlado y buena postura' },
  { id: 'muy_dificil', label: 'Muy difícil', hint: 'Esfuerzo alto al límite' },
  { id: 'dolor', label: 'Dolor o molestia', hint: 'Priorizar cuidado articular' },
];

function formatSeconds(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MoveModule({
  prefs,
  place,
  onChangePlace,
  selectedRoutine,
  onSelectRoutine,
  completedRoutineIdsToday,
  sessionsHistory,
  favoriteRoutineIds,
  favoriteExerciseIds,
  onToggleFavoriteRoutine,
  onToggleFavoriteExercise,
  onCompleteRoutine,
}: MoveModuleProps) {
  const [subView, setSubView] = useState<MoveSubView>('plan');
  const [category, setCategory] = useState<MoveCategory | 'Favoritos'>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailExercise, setDetailExercise] = useState<ExerciseItem | null>(null);

  // Active workout timer state
  const [stepIndex, setStepIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Configurable Rest Timer state
  const [restDurationSec, setRestDurationSec] = useState(60);
  const [restSecondsLeft, setRestSecondsLeft] = useState(60);
  const [isRestRunning, setIsRestRunning] = useState(false);

  // Workout Logging (Sets, Reps, Weight, Exercise Replacements)
  const [sessionExercises, setSessionExercises] = useState<ExerciseItem[]>([]);
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseSessionLog[]>([]);
  const [replacingExerciseIdx, setReplacingExerciseIdx] = useState<number | null>(null);

  // Infinity Smart Progress Feedback
  const [feedback, setFeedback] = useState<WorkoutFeedback>('adecuado');
  const [adequateRecovery, setAdequateRecovery] = useState(true);
  const [justFinished, setJustFinished] = useState(false);
  const [celebrationCount, setCelebrationCount] = useState(0);

  const weeklyPlan = useMemo(() => buildPersonalizedWeeklyPlan(prefs), [prefs]);
  const smartAdvice = useMemo(
    () => evaluateSmartProgress(feedback, adequateRecovery),
    [feedback, adequateRecovery]
  );

  // Initialize session exercises, logs & timers when opening a routine
  useEffect(() => {
    if (!selectedRoutine) return;
    setStepIndex(0);
    setSecondsLeft(selectedRoutine.steps[0]?.durationSec ?? 60);
    setIsRunning(false);
    setJustFinished(false);
    setFeedback('adecuado');
    setAdequateRecovery(true);
    setReplacingExerciseIdx(null);

    const mapped = getExercisesForRoutine(selectedRoutine);
    setSessionExercises(mapped);
    setExerciseLogs(
      mapped.map((ex) => ({
        exerciseId: ex.id,
        exerciseName: ex.name,
        targetMuscles: ex.targetMuscles,
        sets: Array.from({ length: ex.defaultSets }, (_, i) => ({
          setNumber: i + 1,
          reps: ex.defaultReps,
          weightKg: ex.defaultWeightKg,
          completed: false,
        })),
      }))
    );

    const defaultRest = mapped[0]?.defaultRestSec ?? 60;
    setRestDurationSec(defaultRest);
    setRestSecondsLeft(defaultRest);
    setIsRestRunning(false);
  }, [selectedRoutine]);

  // Step timer countdown
  useEffect(() => {
    if (!selectedRoutine || !isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        const nextIdx = stepIndex + 1;
        if (nextIdx < selectedRoutine.steps.length) {
          setStepIndex(nextIdx);
          return selectedRoutine.steps[nextIdx].durationSec;
        }
        setIsRunning(false);
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, selectedRoutine, stepIndex]);

  // Configurable Rest Timer countdown
  useEffect(() => {
    if (!isRestRunning) return;
    const timer = window.setInterval(() => {
      setRestSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setIsRestRunning(false);
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRestRunning]);

  const filteredRoutines = WORKOUT_ROUTINES.filter((routine) => {
    if (category === 'Favoritos') {
      return favoriteRoutineIds.includes(routine.id);
    }
    if (routine.place !== place) return false;
    if (category !== 'Todos' && routine.category !== category) return false;
    return true;
  });

  const filteredLibrary = EXERCISE_LIBRARY.filter((ex) => {
    if (category === 'Favoritos' && !favoriteExerciseIds.includes(ex.id)) return false;
    if (category !== 'Todos' && category !== 'Favoritos' && ex.category !== category) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        ex.name.toLowerCase().includes(q) ||
        ex.primaryMuscleLabel.toLowerCase().includes(q) ||
        ex.equipment.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleUpdateSet = (
    exIdx: number,
    setIdx: number,
    patch: Partial<{ reps: number; weightKg: number; completed: boolean }>
  ) => {
    setExerciseLogs((prev) =>
      prev.map((exLog, i) => {
        if (i !== exIdx) return exLog;
        return {
          ...exLog,
          sets: exLog.sets.map((s, j) => (j === setIdx ? { ...s, ...patch } : s)),
        };
      })
    );
  };

  const handleAddSet = (exIdx: number) => {
    setExerciseLogs((prev) =>
      prev.map((exLog, i) => {
        if (i !== exIdx) return exLog;
        const last = exLog.sets[exLog.sets.length - 1] ?? {
          reps: 10,
          weightKg: 0,
        };
        return {
          ...exLog,
          sets: [
            ...exLog.sets,
            {
              setNumber: exLog.sets.length + 1,
              reps: last.reps,
              weightKg: last.weightKg,
              completed: false,
            },
          ],
        };
      })
    );
  };

  const handleSwapExercise = (exIdx: number, replacement: ExerciseItem) => {
    setSessionExercises((prev) => prev.map((ex, i) => (i === exIdx ? replacement : ex)));
    setExerciseLogs((prev) =>
      prev.map((log, i) =>
        i === exIdx
          ? {
              exerciseId: replacement.id,
              exerciseName: replacement.name,
              targetMuscles: replacement.targetMuscles,
              sets: Array.from({ length: replacement.defaultSets }, (_, sIdx) => ({
                setNumber: sIdx + 1,
                reps: replacement.defaultReps,
                weightKg: replacement.defaultWeightKg,
                completed: false,
              })),
            }
          : log
      )
    );
    setReplacingExerciseIdx(null);
  };

  // ACTIVE WORKOUT SESSION + LOGGER + REST TIMER + SMART PROGRESS
  if (selectedRoutine) {
    const currentStep = selectedRoutine.steps[stepIndex] ?? selectedRoutine.steps[0];
    const stepTotal = currentStep.durationSec;
    const stepProgressPct = Math.max(
      0,
      Math.min(100, Math.round(((stepTotal - secondsLeft) / Math.max(stepTotal, 1)) * 100))
    );
    const alreadyDoneToday = completedRoutineIdsToday.includes(selectedRoutine.id);
    const isFavRoutine = favoriteRoutineIds.includes(selectedRoutine.id);

    const totalVolumeKg = exerciseLogs.reduce(
      (sum, ex) =>
        sum +
        ex.sets.reduce((sSum, s) => sSum + (s.completed ? s.reps * Math.max(s.weightKg, 1) : 0), 0),
      0
    );

    const handleSaveWorkout = () => {
      setIsRunning(false);
      setIsRestRunning(false);
      const muscles = Array.from(
        new Set(exerciseLogs.flatMap((ex) => ex.targetMuscles))
      ) as MuscleGroupId[];

      const advice = evaluateSmartProgress(feedback, adequateRecovery);
      setJustFinished(true);
      setCelebrationCount((c) => c + 1);
      onCompleteRoutine(selectedRoutine, {
        exerciseLogs,
        feedback,
        adequateRecovery,
        progressionGuidance: advice.recommendation,
        targetMuscles: muscles,
        totalVolumeKg,
      });
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectRoutine(null)}
            className="min-h-[48px] px-4 -ml-2 rounded-full inline-flex items-center gap-2 text-base font-medium text-[#C4CDD0] hover:text-white hover:bg-[#162E27] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Volver a Move</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavoriteRoutine(selectedRoutine.id)}
            aria-pressed={isFavRoutine}
            className={`min-h-[48px] px-4 rounded-full border text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
              isFavRoutine
                ? 'bg-[#B9F58F] border-[#B9F58F] text-[#10251F]'
                : 'surface-card text-[#C4CDD0] hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavRoutine ? 'fill-current' : ''}`} />
            <span>{isFavRoutine ? 'Rutina favorita' : 'Guardar rutina'}</span>
          </button>
        </div>

        {/* Hero + Live Block Timer */}
        <div className="surface-card rounded-3xl overflow-hidden">
          <div className="relative h-48 sm:h-56 w-full">
            <ResilientImage
              src={getRoutineImageForStage(selectedRoutine, prefs.stage)}
              alt={selectedRoutine.title}
              fallbackTitle={selectedRoutine.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#162E27] via-[#162E27]/55 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <p className="text-sm font-semibold text-[#B9F58F] mb-1">
                {selectedRoutine.place === 'Casa' ? 'En casa' : 'En gimnasio'} ·{' '}
                {selectedRoutine.category} · {selectedRoutine.durationMin} min
              </p>
              <h1 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
                {selectedRoutine.title}
              </h1>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* VITA Moment 3a: Routine Start Presence */}
            <div className="flex items-center gap-3.5 rounded-2xl bg-[#10251F]/70 border border-white/8 px-4 py-3.5">
              <VitaOrb
                size={32}
                module="move"
                state="idle"
                label="VITA acompañando inicio de rutina"
              />
              <p className="text-sm sm:text-base text-[#C4CDD0]">
                <strong className="text-white font-semibold">VITA · Inicio de sesión:</strong>{' '}
                enfócate en técnica limpia y respiración controlada antes de buscar intensidad.
              </p>
            </div>

            {/* Warm-up & Recovery Brief */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="surface-card-slate rounded-2xl p-4">
                <p className="text-sm font-semibold text-[#B9F58F] inline-flex items-center gap-1.5 mb-1">
                  <Flame className="w-4 h-4" />
                  <span>Calentamiento recomendado</span>
                </p>
                <p className="text-sm text-[#C4CDD0]">
                  3–5 minutos de movilidad articular suave de cadera, hombros y respiración nasal
                  antes de cargar peso.
                </p>
              </div>
              <div className="surface-card-slate rounded-2xl p-4">
                <p className="text-sm font-semibold text-[#35C8C1] inline-flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Recuperación al finalizar</span>
                </p>
                <p className="text-sm text-[#C4CDD0]">
                  Camina 2 minutos despacio, hidrátate y realiza 4 exhalaciones lentas para bajar
                  pulsaciones.
                </p>
              </div>
            </div>

            {/* Guided Block Timer + Configurable Rest Timer side by side on desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Main Block Timer */}
              <div className="lg:col-span-7 surface-card-slate rounded-2xl p-5 text-center space-y-3.5">
                <p className="text-sm font-semibold text-[#35C8C1] tabular-nums">
                  Guía de tiempo · Bloque {stepIndex + 1} de {selectedRoutine.steps.length}
                </p>
                <h2 className="font-[Montserrat] text-xl font-bold text-white">
                  {currentStep.name}
                </h2>
                <p className="text-sm sm:text-base text-[#C4CDD0]">{currentStep.cue}</p>
                <div className="font-[Montserrat] text-5xl font-extrabold text-[#B9F58F] tabular-nums py-1">
                  {formatSeconds(secondsLeft)}
                </div>
                <div className="w-full max-w-sm mx-auto h-2 rounded-full bg-[#10251F] overflow-hidden">
                  <div
                    className="h-full bg-[#B9F58F] transition-all duration-300"
                    style={{ width: `${stepProgressPct}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsRunning((r) => !r)}
                    className="min-h-[48px] px-6 rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base inline-flex items-center gap-2"
                  >
                    {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                    <span>{isRunning ? 'Pausar' : 'Iniciar'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = (stepIndex + 1) % selectedRoutine.steps.length;
                      setStepIndex(next);
                      setSecondsLeft(selectedRoutine.steps[next].durationSec);
                    }}
                    className="min-h-[48px] px-4 rounded-full bg-[#162E27] border border-white/10 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <SkipForward className="w-4 h-4 text-[#35C8C1]" />
                    <span>Siguiente</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Reiniciar reloj de bloque"
                    onClick={() => {
                      setIsRunning(false);
                      setStepIndex(0);
                      setSecondsLeft(selectedRoutine.steps[0].durationSec);
                    }}
                    className="min-h-[48px] min-w-[48px] rounded-full bg-[#162E27] border border-white/10 text-[#C4CDD0] hover:text-white inline-flex items-center justify-center"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Configurable Rest Timer */}
              <div className="lg:col-span-5 surface-card-slate rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[Montserrat] text-base font-bold text-white inline-flex items-center gap-2">
                    <Timer className="w-5 h-5 text-[#35C8C1]" />
                    <span>Descanso configurable</span>
                  </span>
                  <span className="font-[Montserrat] text-2xl font-extrabold text-[#35C8C1] tabular-nums">
                    {formatSeconds(restSecondsLeft)}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {REST_PRESETS.map((sec) => {
                    const active = restDurationSec === sec;
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => {
                          setRestDurationSec(sec);
                          setRestSecondsLeft(sec);
                          setIsRestRunning(false);
                        }}
                        className={`min-h-[40px] px-3 rounded-xl text-sm font-semibold tabular-nums transition-colors ${
                          active
                            ? 'bg-[#35C8C1] text-[#10251F]'
                            : 'bg-[#162E27] text-[#C4CDD0] hover:text-white'
                        }`}
                      >
                        {sec}s
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (restSecondsLeft === 0) setRestSecondsLeft(restDurationSec);
                      setIsRestRunning((v) => !v);
                    }}
                    className="flex-1 min-h-[48px] rounded-full bg-[#162E27] hover:bg-[#10251F] border border-[#35C8C1]/45 text-[#35C8C1] font-semibold text-base inline-flex items-center justify-center gap-2"
                  >
                    {isRestRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>
                      {isRestRunning
                        ? 'Pausar descanso'
                        : restSecondsLeft === 0
                          ? 'Descanso listo · Repetir'
                          : 'Iniciar descanso'}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Reiniciar descanso"
                    onClick={() => {
                      setIsRestRunning(false);
                      setRestSecondsLeft(restDurationSec);
                    }}
                    className="min-h-[48px] min-w-[48px] rounded-full bg-[#162E27] border border-white/10 text-[#C4CDD0] hover:text-white flex items-center justify-center"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Workout Logger: Sets, Reps, Weight (kg) & Exercise Replacement */}
            <section aria-label="Registro de series, repeticiones y peso" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-[Montserrat] text-xl font-bold text-white">
                    Registro de entrenamiento
                  </h3>
                  <p className="text-sm text-[#C4CDD0]">
                    Anota tus series, repeticiones y peso (0 kg si trabajas con peso corporal).
                  </p>
                </div>
                {prefs.showAdvancedMetrics && (
                  <span className="text-sm font-semibold text-[#35C8C1] tabular-nums">
                    Volumen registrado: {totalVolumeKg} kg
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {exerciseLogs.map((exLog, exIdx) => {
                  const fullEx = sessionExercises[exIdx];
                  const replacements = (fullEx?.replacements ?? [])
                    .map((id) => EXERCISE_LIBRARY.find((e) => e.id === id))
                    .filter((e): e is ExerciseItem => Boolean(e));

                  return (
                    <div
                      key={`${exLog.exerciseId}-${exIdx}`}
                      className="rounded-2xl bg-[#10251F]/80 border border-white/8 p-4 sm:p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h4 className="font-[Montserrat] text-lg font-bold text-white">
                            {exIdx + 1}. {exLog.exerciseName}
                          </h4>
                          <p className="text-sm text-[#C4CDD0]">
                            {fullEx?.primaryMuscleLabel ?? 'Trabajo funcional'}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {fullEx && (
                            <button
                              type="button"
                              onClick={() => setDetailExercise(fullEx)}
                              className="min-h-[42px] px-3.5 rounded-full bg-[#162E27] hover:bg-[#26343A] border border-white/10 text-sm text-[#C4CDD0] hover:text-white inline-flex items-center gap-1.5"
                            >
                              <Info className="w-4 h-4 text-[#35C8C1]" />
                              <span>Técnica</span>
                            </button>
                          )}

                          {replacements.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setReplacingExerciseIdx(
                                  replacingExerciseIdx === exIdx ? null : exIdx
                                )
                              }
                              className="min-h-[42px] px-3.5 rounded-full bg-[#162E27] hover:bg-[#26343A] border border-[#35C8C1]/35 text-sm font-medium text-[#35C8C1] inline-flex items-center gap-1.5"
                            >
                              <ArrowLeftRight className="w-4 h-4" />
                              <span>Reemplazar</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Inline Replacement Picker */}
                      {replacingExerciseIdx === exIdx && (
                        <div className="rounded-xl bg-[#162E27] border border-[#35C8C1]/35 p-3.5 space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#35C8C1]">
                            Elige un reemplazo seguro para este ejercicio
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {replacements.map((alt) => (
                              <button
                                key={alt.id}
                                type="button"
                                onClick={() => handleSwapExercise(exIdx, alt)}
                                className="min-h-[44px] px-4 rounded-xl bg-[#26343A] hover:bg-[#31434a] text-sm font-semibold text-white text-left"
                              >
                                {alt.name}{' '}
                                <span className="text-xs text-[#C4CDD0]">({alt.equipment})</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Set Rows */}
                      <div className="space-y-2">
                        <div className="grid grid-cols-12 gap-2 text-xs font-semibold text-[#C4CDD0] px-1">
                          <span className="col-span-2">Serie</span>
                          <span className="col-span-4">Repeticiones</span>
                          <span className="col-span-4">Peso (kg)</span>
                          <span className="col-span-2 text-right">Hecho</span>
                        </div>
                        {exLog.sets.map((set, setIdx) => (
                          <div
                            key={set.setNumber}
                            className={`grid grid-cols-12 gap-2 items-center rounded-xl p-2 ${
                              set.completed
                                ? 'bg-[#162E27] border border-[#B9F58F]/35'
                                : 'bg-[#162E27]/55 border border-white/5'
                            }`}
                          >
                            <span className="col-span-2 font-[Montserrat] font-bold text-base text-[#C4CDD0] pl-2 tabular-nums">
                              #{set.setNumber}
                            </span>

                            <div className="col-span-4">
                              <input
                                type="number"
                                min={1}
                                max={100}
                                aria-label={`Repeticiones serie ${set.setNumber}`}
                                value={set.reps}
                                onChange={(e) =>
                                  handleUpdateSet(exIdx, setIdx, {
                                    reps: Math.max(0, Number(e.target.value) || 0),
                                  })
                                }
                                className="w-full min-h-[44px] rounded-lg bg-[#10251F] border border-white/10 px-3 text-base text-white tabular-nums focus:outline-none focus:border-[#B9F58F]"
                              />
                            </div>

                            <div className="col-span-4">
                              <input
                                type="number"
                                min={0}
                                max={300}
                                step={0.5}
                                aria-label={`Peso en kg serie ${set.setNumber}`}
                                value={set.weightKg}
                                onChange={(e) =>
                                  handleUpdateSet(exIdx, setIdx, {
                                    weightKg: Math.max(0, Number(e.target.value) || 0),
                                  })
                                }
                                className="w-full min-h-[44px] rounded-lg bg-[#10251F] border border-white/10 px-3 text-base text-white tabular-nums focus:outline-none focus:border-[#35C8C1]"
                              />
                            </div>

                            <div className="col-span-2 flex justify-end">
                              <button
                                type="button"
                                aria-pressed={set.completed}
                                aria-label={`Marcar serie ${set.setNumber} completada`}
                                onClick={() => {
                                  const nextDone = !set.completed;
                                  handleUpdateSet(exIdx, setIdx, { completed: nextDone });
                                  if (nextDone) {
                                    setRestSecondsLeft(restDurationSec);
                                    setIsRestRunning(true);
                                  }
                                }}
                                className={`min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center transition-colors ${
                                  set.completed
                                    ? 'bg-[#B9F58F] text-[#10251F]'
                                    : 'bg-[#26343A] text-[#C4CDD0] hover:text-white'
                                }`}
                              >
                                <Check className="w-5 h-5 stroke-[2.5]" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddSet(exIdx)}
                        className="min-h-[44px] px-4 rounded-xl bg-[#162E27] hover:bg-[#26343A] border border-white/10 text-sm font-semibold text-[#B9F58F] inline-flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Añadir serie</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* INFINITY SMART PROGRESS — Feedback & Conservative Progression */}
            <section
              aria-label="Infinity Smart Progress: retroalimentación de la sesión"
              className="surface-card-slate rounded-2xl p-5 sm:p-6 space-y-5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B9F58F]">
                  Infinity Smart Progress
                </p>
                <h3 className="font-[Montserrat] text-xl font-bold text-white mt-0.5">
                  ¿Cómo sentiste esta sesión?
                </h3>
                <p className="text-sm text-[#C4CDD0] mt-1">
                  Usamos reglas transparentes y conservadoras. Nunca sugerimos subir intensidad si
                  reportas dolor o descanso insuficiente.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FEEDBACK_OPTIONS.map((opt) => {
                  const active = feedback === opt.id;
                  const activeBorder =
                    opt.id === 'dolor'
                      ? 'border-[#F4BA68] bg-[#162E27]'
                      : 'border-[#B9F58F] bg-[#162E27]';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFeedback(opt.id)}
                      className={`text-left rounded-2xl p-4 min-h-[64px] border transition-colors ${
                        active ? activeBorder : 'bg-[#10251F]/65 border-white/8 hover:bg-[#162E27]'
                      }`}
                    >
                      <p className="font-[Montserrat] text-base font-bold text-white">
                        {opt.label}
                      </p>
                      <p className="text-sm text-[#C4CDD0]">{opt.hint}</p>
                    </button>
                  );
                })}
              </div>

              {/* Adequate Recovery Check */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#10251F]/70 border border-white/8 p-4">
                <div>
                  <p className="text-base font-medium text-white">
                    ¿Llegaste con descanso adecuado hoy?
                  </p>
                  <p className="text-sm text-[#C4CDD0]">
                    Si dormiste poco o te sientes fatigado, protegemos tu progresión.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setAdequateRecovery(true)}
                    className={`min-h-[44px] px-4 rounded-full text-sm font-semibold ${
                      adequateRecovery
                        ? 'bg-[#B9F58F] text-[#10251F]'
                        : 'bg-[#162E27] text-[#C4CDD0]'
                    }`}
                  >
                    Sí
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdequateRecovery(false)}
                    className={`min-h-[44px] px-4 rounded-full text-sm font-semibold ${
                      !adequateRecovery
                        ? 'bg-[#F4BA68] text-[#10251F]'
                        : 'bg-[#162E27] text-[#C4CDD0]'
                    }`}
                  >
                    No del todo
                  </button>
                </div>
              </div>

              {/* Transparent Rule Output */}
              <div className="rounded-2xl bg-[#10251F] border border-white/10 p-4 space-y-1">
                <p
                  className={`text-sm font-bold ${
                    smartAdvice.tone === 'safety' || smartAdvice.tone === 'caution'
                      ? 'text-[#F4BA68]'
                      : smartAdvice.tone === 'positive'
                        ? 'text-[#B9F58F]'
                        : 'text-[#35C8C1]'
                  }`}
                >
                  Orientación transparente · {smartAdvice.label}
                </p>
                <p className="text-base text-[#F2F7F5] leading-relaxed">
                  {smartAdvice.recommendation}
                </p>
              </div>

              <button
                type="button"
                onClick={handleSaveWorkout}
                className="w-full min-h-[54px] rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>
                  {alreadyDoneToday
                    ? 'Guardar nueva sesión registrada'
                    : 'Finalizar y guardar entrenamiento'}
                </span>
              </button>

              {(justFinished || alreadyDoneToday) && (
                <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4">
                  <VitaOrb
                    size={48}
                    module="move"
                    celebrationTrigger={celebrationCount}
                    label="VITA celebrando rutina completada"
                  />
                  <div>
                    <p className="font-[Montserrat] text-base font-bold text-[#B9F58F]">
                      Sesión registrada en tu historial y en Infinity Body Map
                    </p>
                    <p className="text-sm text-[#C4CDD0]">
                      Tus zonas musculares y progresión inteligente ya están actualizadas.
                    </p>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>

        {detailExercise && (
          <ExerciseDetailModal
            exercise={detailExercise}
            stage={prefs.stage}
            isFavorite={favoriteExerciseIds.includes(detailExercise.id)}
            onToggleFavorite={onToggleFavoriteExercise}
            onSelectExercise={setDetailExercise}
            onClose={() => setDetailExercise(null)}
          />
        )}
      </div>
    );
  }

  // MAIN INFINITY MOVE HUB (Plan & Rutinas | Biblioteca | Historial)
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#B9F58F]">Infinity Move</p>
          <h1 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
            Entrena inteligente en tu espacio
          </h1>
        </div>

        {/* Sub-navigation: Plan y Rutinas | Biblioteca | Historial */}
        <div
          role="tablist"
          aria-label="Secciones de Infinity Move"
          className="inline-flex gap-1.5 p-1 rounded-2xl surface-card self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'plan'}
            onClick={() => setSubView('plan')}
            className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
              subView === 'plan'
                ? 'bg-[#26343A] text-[#B9F58F]'
                : 'text-[#C4CDD0] hover:text-white'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span>Plan y rutinas</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'biblioteca'}
            onClick={() => setSubView('biblioteca')}
            className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
              subView === 'biblioteca'
                ? 'bg-[#26343A] text-[#B9F58F]'
                : 'text-[#C4CDD0] hover:text-white'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            <span>Biblioteca</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'historial'}
            onClick={() => setSubView('historial')}
            className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
              subView === 'historial'
                ? 'bg-[#26343A] text-[#B9F58F]'
                : 'text-[#C4CDD0] hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Historial</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: PERSONALIZED WEEKLY PLAN + HOME/GYM ROUTINES */}
      {subView === 'plan' && (
        <div className="space-y-7">
          {/* Personalized Weekly Plan */}
          <section aria-label="Plan semanal personalizado" className="surface-card rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#35C8C1]">
                  Plan semanal personalizado
                </p>
                <h2 className="font-[Montserrat] text-xl font-bold text-white mt-0.5">
                  Diseñado para tu objetivo: {prefs.goal}
                </h2>
              </div>
              <span className="text-sm text-[#C4CDD0]">
                {prefs.level} · {prefs.durationMin} min · {prefs.place}
              </span>
            </div>

            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {weeklyPlan.map((slot) => (
                <div
                  key={slot.dayName}
                  className="min-w-[210px] rounded-2xl bg-[#10251F]/75 border border-white/8 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                      <span className="text-[#B9F58F]">{slot.dayName}</span>
                      <span className="text-[#C4CDD0]">
                        {slot.type === 'entreno' ? 'Sesión activa' : 'Recuperación'}
                      </span>
                    </div>
                    <p className="font-[Montserrat] text-base font-bold text-white leading-snug">
                      {slot.title}
                    </p>
                    <p className="text-xs text-[#C4CDD0] mt-1">{slot.note}</p>
                  </div>

                  {slot.routine && (
                    <button
                      type="button"
                      onClick={() => onSelectRoutine(slot.routine!)}
                      className="min-h-[40px] px-3.5 rounded-full bg-[#26343A] hover:bg-[#31434a] text-sm font-semibold text-[#B9F58F] inline-flex items-center justify-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Abrir sesión</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Prominent En casa | En gimnasio Selector */}
          <div
            role="tablist"
            aria-label="Lugar de entrenamiento"
            className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl surface-card"
          >
            <button
              type="button"
              role="tab"
              aria-selected={place === 'Casa'}
              onClick={() => onChangePlace('Casa')}
              className={`min-h-[52px] rounded-xl font-[Montserrat] font-bold text-base inline-flex items-center justify-center gap-2.5 transition-all ${
                place === 'Casa'
                  ? 'bg-[#B9F58F] text-[#10251F] shadow-md'
                  : 'text-[#C4CDD0] hover:text-white'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>En casa</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={place === 'Gimnasio'}
              onClick={() => onChangePlace('Gimnasio')}
              className={`min-h-[52px] rounded-xl font-[Montserrat] font-bold text-base inline-flex items-center justify-center gap-2.5 transition-all ${
                place === 'Gimnasio'
                  ? 'bg-[#B9F58F] text-[#10251F] shadow-md'
                  : 'text-[#C4CDD0] hover:text-white'
              }`}
            >
              <Building2 className="w-5 h-5" />
              <span>En gimnasio</span>
            </button>
          </div>

          {/* Category Filter Chips + Favorites */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[48px] px-5 rounded-full text-base font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#26343A] border border-[#B9F58F] text-[#B9F58F]'
                      : 'surface-card text-[#C4CDD0] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Routines Grid */}
          {filteredRoutines.length === 0 ? (
            <div className="surface-card rounded-3xl p-8 text-center">
              <p className="font-[Montserrat] text-lg font-bold text-white mb-1">
                {category === 'Favoritos'
                  ? 'Aún no has guardado rutinas favoritas'
                  : 'No hay rutinas con este filtro'}
              </p>
              <p className="text-base text-[#C4CDD0]">
                {category === 'Favoritos'
                  ? 'Toca el ícono de corazón en cualquier rutina para tenerla siempre a mano.'
                  : 'Prueba otro enfoque o cambia entre En casa y En gimnasio.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredRoutines.map((routine) => {
                const doneToday = completedRoutineIdsToday.includes(routine.id);
                const isFav = favoriteRoutineIds.includes(routine.id);
                return (
                  <article
                    key={routine.id}
                    className="surface-card rounded-3xl overflow-hidden flex flex-col justify-between"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <ResilientImage
                        src={getRoutineImageForStage(routine, prefs.stage)}
                        alt={routine.title}
                        fallbackTitle={routine.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#162E27] via-[#162E27]/35 to-transparent" />
                      <button
                        type="button"
                        onClick={() => onToggleFavoriteRoutine(routine.id)}
                        aria-pressed={isFav}
                        aria-label={isFav ? 'Quitar rutina de favoritos' : 'Guardar rutina en favoritos'}
                        className={`absolute top-3.5 right-3.5 min-w-[44px] min-h-[44px] rounded-full backdrop-blur-md border flex items-center justify-center transition-colors ${
                          isFav
                            ? 'bg-[#B9F58F] border-[#B9F58F] text-[#10251F]'
                            : 'bg-[#10251F]/70 border-white/15 text-white hover:bg-[#10251F]'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>

                      <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-sm font-semibold text-[#B9F58F]">
                        <span>{routine.category}</span>
                        <span className="inline-flex items-center gap-1 tabular-nums text-white">
                          <Clock className="w-4 h-4 text-[#B9F58F]" />
                          {routine.durationMin} min
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="font-[Montserrat] text-xl font-bold text-white mb-1.5">
                          {routine.title}
                        </h3>
                        <p className="text-base text-[#C4CDD0] leading-relaxed">
                          {routine.summary}
                        </p>
                        <p className="text-sm text-[#C4CDD0]/80 mt-2.5 flex items-center gap-2">
                          <Dumbbell className="w-4 h-4 text-[#35C8C1] shrink-0" />
                          <span>
                            {routine.level} · {routine.equipment}
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectRoutine(routine)}
                        className={`w-full min-h-[50px] rounded-full font-[Montserrat] font-bold text-base inline-flex items-center justify-center gap-2 transition-colors ${
                          doneToday
                            ? 'bg-[#26343A] border border-[#B9F58F]/50 text-[#B9F58F]'
                            : 'bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F]'
                        }`}
                      >
                        {doneToday ? (
                          <>
                            <CheckCircle2 className="w-5 h-5" />
                            <span>Completada hoy · Abrir de nuevo</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 fill-current" />
                            <span>Empezar y registrar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Clearly Distinguished Visual Placeholder: Future Custom Workout Builder */}
          <div className="rounded-3xl bg-[#162E27]/60 border border-dashed border-[#C4CDD0]/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#26343A] flex items-center justify-center text-[#C4CDD0] shrink-0">
                <Sliders className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C4CDD0]">
                  Próximamente · Vista previa
                </p>
                <h3 className="font-[Montserrat] text-lg font-bold text-white mt-0.5">
                  Constructor personalizado de rutinas
                </h3>
                <p className="text-sm sm:text-base text-[#C4CDD0] mt-1">
                  Podrás armar tus propias secuencias eligiendo ejercicios desde la biblioteca,
                  series y descansos a tu medida.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: SEARCHABLE EXERCISE LIBRARY */}
      {subView === 'biblioteca' && (
        <div className="space-y-5">
          <div className="relative">
            <Search className="w-5 h-5 text-[#C4CDD0] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por ejercicio, músculo o equipo..."
              className="w-full min-h-[52px] rounded-2xl bg-[#162E27] border border-white/10 pl-12 pr-4 text-base text-white placeholder:text-[#C4CDD0]/60 focus:outline-none focus:border-[#B9F58F]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[48px] px-5 rounded-full text-base font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#26343A] border border-[#B9F58F] text-[#B9F58F]'
                      : 'surface-card text-[#C4CDD0] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLibrary.map((exercise) => {
              const isFav = favoriteExerciseIds.includes(exercise.id);
              return (
                <article
                  key={exercise.id}
                  className="surface-card rounded-3xl p-5 flex items-center gap-4 justify-between"
                >
                  <button
                    type="button"
                    onClick={() => setDetailExercise(exercise)}
                    className="flex items-center gap-4 text-left flex-1 min-w-0"
                  >
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                      <ResilientImage
                        src={getExerciseImageForStage(exercise, prefs.stage)}
                        alt={exercise.name}
                        fallbackTitle={exercise.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#B9F58F]">
                        {exercise.category} · {exercise.place}
                      </p>
                      <h3 className="font-[Montserrat] text-base sm:text-lg font-bold text-white truncate">
                        {exercise.name}
                      </h3>
                      <p className="text-sm text-[#C4CDD0] truncate">
                        {exercise.primaryMuscleLabel}
                      </p>
                      <p className="text-xs text-[#35C8C1] mt-1">Ver instrucciones y precauciones</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavoriteExercise(exercise.id)}
                    aria-pressed={isFav}
                    aria-label={isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                    className={`min-w-[48px] min-h-[48px] rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isFav
                        ? 'bg-[#B9F58F] border-[#B9F58F] text-[#10251F]'
                        : 'bg-[#26343A] border-white/10 text-[#C4CDD0] hover:text-white'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: WORKOUT HISTORY */}
      {subView === 'historial' && (
        <div className="space-y-4">
          {sessionsHistory.length === 0 ? (
            <div className="surface-card rounded-3xl p-8 text-center space-y-2">
              <p className="font-[Montserrat] text-xl font-bold text-white">
                Tu historial comienza con tu primera sesión
              </p>
              <p className="text-base text-[#C4CDD0]">
                Al finalizar cualquier rutina en Infinity Move verás aquí tus series, cargas y
                recomendación de Smart Progress.
              </p>
            </div>
          ) : (
            sessionsHistory.map((session) => {
              const feedbackText =
                session.feedback === 'facil'
                  ? 'Fácil'
                  : session.feedback === 'muy_dificil'
                    ? 'Muy difícil'
                    : session.feedback === 'dolor'
                      ? 'Dolor o molestia'
                      : 'Adecuado';
              return (
                <article key={session.id} className="surface-card rounded-3xl p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#35C8C1] tabular-nums">
                        {session.dateKey} · {session.place === 'Casa' ? 'En casa' : 'En gimnasio'} ·{' '}
                        {session.durationMin} min
                      </p>
                      <h3 className="font-[Montserrat] text-xl font-bold text-white mt-0.5">
                        {session.title}
                      </h3>
                    </div>
                    <span className="text-sm font-semibold text-[#B9F58F]">
                      Sensación: {feedbackText}
                    </span>
                  </div>

                  {session.exerciseLogs && session.exerciseLogs.length > 0 && (
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#C4CDD0] tabular-nums">
                      {session.exerciseLogs.map((ex) => {
                        const completedSets = ex.sets.filter((s) => s.completed).length;
                        return (
                          <span key={ex.exerciseId}>
                            <strong className="text-white">{ex.exerciseName}:</strong>{' '}
                            {completedSets}/{ex.sets.length} series
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {prefs.showAdvancedMetrics && session.totalVolumeKg !== undefined && (
                    <p className="text-sm text-[#35C8C1] tabular-nums">
                      Volumen total registrado: {session.totalVolumeKg} kg
                    </p>
                  )}

                  {session.progressionGuidance && (
                    <p className="text-sm text-[#C4CDD0] bg-[#10251F]/70 rounded-xl p-3.5 border border-white/8">
                      <strong className="text-[#B9F58F]">Smart Progress: </strong>
                      {session.progressionGuidance}
                    </p>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      {detailExercise && (
        <ExerciseDetailModal
          exercise={detailExercise}
          stage={prefs.stage}
          isFavorite={favoriteExerciseIds.includes(detailExercise.id)}
          onToggleFavorite={onToggleFavoriteExercise}
          onSelectExercise={setDetailExercise}
          onClose={() => setDetailExercise(null)}
        />
      )}
    </div>
  );
}
