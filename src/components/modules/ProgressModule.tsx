import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Clock,
  Droplets,
  Dumbbell,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Utensils,
} from 'lucide-react';
import {
  LIFE_ARTICLES,
  MIND_HABITS,
  STAGE_OPTIONS,
  getCurrentWeekDays,
  getTodayKey,
} from '../../data/content';
import { SIMPLE_NUTRITION_HABITS } from '../../data/exercises';
import { getStageMedia } from '../../data/stageMedia';
import {
  AgeStage,
  ModuleId,
  MuscleGroupId,
  ProgressStore,
  UserPreferences,
} from '../../types/infinity';
import { ResilientImage } from '../ResilientImage';
import { VitaOrb } from '../VitaOrb';
import { InfinityBodyMap } from './InfinityBodyMap';

interface ProgressModuleProps {
  prefs: UserPreferences;
  progress: ProgressStore;
  celebrationTrigger: number;
  onMilestoneCelebration: (module: ModuleId) => void;
  onChangeStage: (stage: Exclude<AgeStage, null>) => void;
  onToggleSleepHabit: () => void;
  onToggleReducedMotion: () => void;
  onToggleAdvancedMetrics: () => void;
  onEditPreferences: () => void;
  onResetAllData: () => void;
  onBackToWelcome: () => void;
}

interface MilestoneItem {
  id: string;
  title: string;
  detail: string;
  module: ModuleId;
  achieved: boolean;
}

export function ProgressModule({
  prefs,
  progress,
  celebrationTrigger,
  onMilestoneCelebration,
  onChangeStage,
  onToggleSleepHabit,
  onToggleReducedMotion,
  onToggleAdvancedMetrics,
  onEditPreferences,
  onResetAllData,
  onBackToWelcome,
}: ProgressModuleProps) {
  const stageMedia = getStageMedia(prefs.stage);
  const weekDays = getCurrentWeekDays();
  const todayKey = getTodayKey();
  const today = progress.byDay[todayKey] ?? {
    workoutsCompleted: [],
    mindHabitsCompleted: [],
    waterGlasses: 0,
    breathSessions: 0,
    nutritionHabitsCompleted: [],
    sleepHabitDone: false,
  };

  const weekKeySet = new Set(weekDays.map((d) => d.key));
  const weekSessions = progress.sessions.filter((s) => weekKeySet.has(s.dateKey));
  const weekMinutes = weekSessions.reduce((acc, s) => acc + s.durationMin, 0);

  const weekNutritionHabits = weekDays.reduce(
    (sum, day) => sum + (progress.byDay[day.key]?.nutritionHabitsCompleted?.length ?? 0),
    0
  );

  const weekSleepNights = weekDays.reduce((sum, day) => {
    const rec = progress.byDay[day.key];
    const hasSleep = rec?.sleepHabitDone || rec?.mindHabitsCompleted.includes('mind-h5');
    return sum + (hasSleep ? 1 : 0);
  }, 0);

  const weekActiveDays = weekDays.filter((day) => {
    const rec = progress.byDay[day.key];
    if (!rec) return false;
    return (
      rec.workoutsCompleted.length > 0 ||
      rec.mindHabitsCompleted.length > 0 ||
      (rec.nutritionHabitsCompleted?.length ?? 0) > 0 ||
      rec.waterGlasses >= 4 ||
      rec.breathSessions > 0
    );
  }).length;

  // Aggregate muscle activity across last 7 days for Infinity Body Map
  const muscleCounts = useMemo(() => {
    const counts: Record<MuscleGroupId, number> = {
      pecho: 0,
      espalda: 0,
      hombros: 0,
      brazos: 0,
      core: 0,
      gluteos: 0,
      piernas: 0,
      gemelos: 0,
    };

    weekSessions.forEach((session) => {
      const muscles =
        session.targetMuscles && session.targetMuscles.length > 0
          ? session.targetMuscles
          : (['piernas', 'core'] as MuscleGroupId[]);
      muscles.forEach((m) => {
        counts[m] = (counts[m] ?? 0) + 1;
      });
    });

    return counts;
  }, [weekSessions]);

  // Conservative Strength Progression summary
  const latestSession = progress.sessions[0];
  const strengthSummary = useMemo(() => {
    if (!latestSession) {
      return {
        headline: 'Listo para tu base',
        detail: 'Registra tu primera sesión en Infinity Move para activar el seguimiento.',
      };
    }
    if (latestSession.feedback === 'dolor') {
      return {
        headline: 'Modo cuidado activo',
        detail: 'Mantener intensidad controlada y priorizar comodidad articular.',
      };
    }
    if (latestSession.feedback === 'facil' && latestSession.adequateRecovery !== false) {
      return {
        headline: 'Margen para progresar',
        detail: 'Puedes sumar 1–2 repeticiones o un ligero ajuste de carga en tu próxima sesión.',
      };
    }
    return {
      headline: 'Progreso constante',
      detail: `${weekSessions.length} sesiones esta semana con técnica controlada.`,
    };
  }, [latestSession, weekSessions.length]);

  // Contextual VITA encouragement (calm, human, non-judgmental)
  const vitaMessage = useMemo(() => {
    if (latestSession?.feedback === 'dolor') {
      return 'Escuchar las señales de tu cuerpo también es entrenar con inteligencia. Hoy priorizamos suavidad, movilidad y descanso.';
    }
    if (weekSessions.length >= 2 && today.waterGlasses >= 6) {
      return 'Tu ritmo semanal combina fuerza e hidratación con serenidad. Sigue avanzando sin prisa.';
    }
    if (progress.articlesRead.length > 0) {
      return 'Aprender cómo responde tu cuerpo hace que cada hábito sea más sencillo de sostener durante años.';
    }
    return 'No necesitas perfección para avanzar. Una rutina corta, un vaso de agua o una pausa con respiración ya suman hoy.';
  }, [latestSession, weekSessions.length, today.waterGlasses, progress.articlesRead.length]);

  const milestones: MilestoneItem[] = [
    {
      id: 'ms-move-1',
      title: 'Primera rutina semanal',
      detail: 'Completa al menos 1 sesión guiada en Infinity Move.',
      module: 'move',
      achieved: weekSessions.length >= 1,
    },
    {
      id: 'ms-fuel-water',
      title: 'Hidratación plena (8/8)',
      detail: 'Registra 8 vasos de agua en un día desde Infinity Fuel.',
      module: 'fuel',
      achieved: today.waterGlasses >= 8,
    },
    {
      id: 'ms-mind-habits',
      title: 'Calma Mind completa',
      detail: 'Marca los 5 hábitos diarios o completa 3 ciclos de respiración.',
      module: 'mind',
      achieved:
        today.mindHabitsCompleted.length >= MIND_HABITS.length || today.breathSessions >= 3,
    },
    {
      id: 'ms-life-rhythm',
      title: 'Constancia de 3 días',
      detail: 'Suma 3 o más días con acción consciente esta semana.',
      module: 'life',
      achieved: weekActiveDays >= 3,
    },
  ];

  const achievedMilestones = milestones.filter((m) => m.achieved);
  const [localCelebration, setLocalCelebration] = useState(0);
  const [celebratingModule, setCelebratingModule] = useState<ModuleId>(
    achievedMilestones[0]?.module ?? 'move'
  );
  const [confirmReset, setConfirmReset] = useState(false);
  const prevAchievedCountRef = useRef<number>(0);

  useEffect(() => {
    if (achievedMilestones.length > prevAchievedCountRef.current) {
      const latest = achievedMilestones[achievedMilestones.length - 1];
      setCelebratingModule(latest.module);
      setLocalCelebration((c) => c + 1);
      onMilestoneCelebration(latest.module);
    }
    prevAchievedCountRef.current = achievedMilestones.length;
  }, [achievedMilestones, onMilestoneCelebration]);

  const combinedCelebration = celebrationTrigger + localCelebration;
  const sleepDoneToday =
    Boolean(today.sleepHabitDone) || today.mindHabitsCompleted.includes('mind-h5');

  return (
    <div className="space-y-7">
      {/* Header + Contextual VITA Guidance */}
      <section className="surface-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center gap-5">
        <VitaOrb
          size={64}
          module={celebratingModule}
          celebrationTrigger={combinedCelebration}
          label="VITA acompañante en Infinity Insights"
        />
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-[#B9F58F]">Infinity Insights · Mi Progreso</p>
          <h1 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
            Tu pulso real, sin comparaciones
          </h1>
          <p className="text-base text-[#C4CDD0] leading-relaxed">{vitaMessage}</p>
        </div>
      </section>

      {/* Core Insights Grid (Workouts, Duration, Strength Progression, Nutrition, Hydration, Sleep, Capsules) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="surface-card rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#B9F58F] mb-2">
            <span className="text-sm font-semibold">Entrenamientos y duración</span>
            <Dumbbell className="w-5 h-5" />
          </div>
          <p className="font-[Montserrat] text-3xl font-extrabold text-white tabular-nums">
            {weekSessions.length}{' '}
            <span className="text-base font-semibold text-[#C4CDD0]">sesiones</span>
          </p>
          <p className="text-sm text-[#C4CDD0] mt-1 inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="w-4 h-4 text-[#B9F58F]" />
            <span>{weekMinutes} minutos acumulados esta semana</span>
          </p>
        </div>

        <div className="surface-card rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#35C8C1] mb-2">
            <span className="text-sm font-semibold">Progresión de fuerza</span>
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="font-[Montserrat] text-xl font-bold text-white mt-1">
            {strengthSummary.headline}
          </p>
          <p className="text-sm text-[#C4CDD0] mt-1 leading-snug">{strengthSummary.detail}</p>
        </div>

        <div className="surface-card rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#F4BA68] mb-2">
            <span className="text-sm font-semibold">Hábitos de nutrición</span>
            <Utensils className="w-5 h-5" />
          </div>
          <p className="font-[Montserrat] text-3xl font-extrabold text-white tabular-nums">
            {(today.nutritionHabitsCompleted?.length ?? 0)}/{SIMPLE_NUTRITION_HABITS.length}
          </p>
          <p className="text-sm text-[#C4CDD0] mt-1 tabular-nums">
            {weekNutritionHabits} hábitos registrados en 7 días
          </p>
        </div>

        <div className="surface-card rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#35C8C1] mb-2">
            <span className="text-sm font-semibold">Hidratación hoy</span>
            <Droplets className="w-5 h-5" />
          </div>
          <p className="font-[Montserrat] text-3xl font-extrabold text-white tabular-nums">
            {today.waterGlasses}/8
          </p>
          <p className="text-sm text-[#C4CDD0] mt-1">Vasos de agua registrados en Fuel</p>
        </div>

        <div className="surface-card rounded-3xl p-5 flex flex-col justify-between gap-2">
          <div>
            <div className="flex items-center justify-between text-[#B0A6F0] mb-2">
              <span className="text-sm font-semibold">Hábitos de sueño</span>
              <Moon className="w-5 h-5" />
            </div>
            <p className="font-[Montserrat] text-2xl font-extrabold text-white tabular-nums">
              {weekSleepNights}/7 <span className="text-sm font-medium text-[#C4CDD0]">noches</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleSleepHabit}
            className={`min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
              sleepDoneToday
                ? 'bg-[#B0A6F0] text-[#10251F]'
                : 'bg-[#26343A] text-[#C4CDD0] hover:text-white'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{sleepDoneToday ? 'Descanso cuidado hoy' : 'Marcar descanso hoy'}</span>
          </button>
        </div>

        <div className="surface-card rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#C4CDD0] mb-2">
            <span className="text-sm font-semibold">Cápsulas educativas</span>
            <BookOpen className="w-5 h-5 text-[#35C8C1]" />
          </div>
          <p className="font-[Montserrat] text-3xl font-extrabold text-white tabular-nums">
            {progress.articlesRead.length}/{LIFE_ARTICLES.length}
          </p>
          <p className="text-sm text-[#C4CDD0] mt-1">Lecturas completadas en Infinity Life</p>
        </div>
      </section>

      {/* INFINITY BODY MAP (Original Front & Back Anatomical Activity Visualization) */}
      <InfinityBodyMap muscleCounts={muscleCounts} />

      {/* Personal Milestones with VITA Calm Celebration Halo */}
      <section aria-label="Hitos personales con VITA" className="surface-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#B9F58F] mb-1">
              <Award className="w-4 h-4" />
              <span>Hitos personales</span>
            </div>
            <h2 className="font-[Montserrat] text-xl font-bold text-white">
              {achievedMilestones.length > 0
                ? `${achievedMilestones.length} de ${milestones.length} hitos logrados`
                : 'Tus próximos hitos semanales'}
            </h2>
          </div>
          <p className="text-sm text-[#C4CDD0]">
            {achievedMilestones.length > 0
              ? 'Toca cualquier hito alcanzado para celebrar suavemente con VITA.'
              : 'Completa una rutina o hábito para iluminar tu primer hito.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {milestones.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (!item.achieved) return;
                setCelebratingModule(item.module);
                setLocalCelebration((c) => c + 1);
                onMilestoneCelebration(item.module);
              }}
              className={`text-left rounded-2xl p-4 min-h-[76px] flex items-center gap-4 transition-colors ${
                item.achieved
                  ? 'bg-[#26343A] border border-[#B9F58F]/45 hover:bg-[#2d3e45]'
                  : 'bg-[#10251F]/65 border border-white/8 opacity-80 cursor-default'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  item.achieved
                    ? 'bg-[#B9F58F] text-[#10251F]'
                    : 'bg-[#162E27] border border-white/10 text-[#C4CDD0]/70'
                }`}
                aria-hidden="true"
              >
                {item.achieved ? (
                  <Check className="w-5 h-5 stroke-[2.5]" />
                ) : (
                  <Award className="w-4 h-4" />
                )}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-[Montserrat] text-base font-bold text-white">{item.title}</p>
                <p className="text-sm text-[#C4CDD0] mt-0.5">{item.detail}</p>
              </div>
              <span
                className={`text-xs font-semibold shrink-0 ${
                  item.achieved ? 'text-[#B9F58F]' : 'text-[#C4CDD0]/70'
                }`}
              >
                {item.achieved ? 'Logrado' : 'En curso'}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Training History Preview */}
      <section className="surface-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-[Montserrat] text-lg font-bold text-white">
            Historial reciente de entrenamientos
          </h2>
          <span className="text-sm text-[#C4CDD0] tabular-nums">
            {progress.sessions.length} total
          </span>
        </div>

        {progress.sessions.length === 0 ? (
          <p className="text-base text-[#C4CDD0]">
            Aún no hay entrenamientos registrados. Al completar tu primera rutina en Infinity Move
            aparecerá aquí junto con tu progresión.
          </p>
        ) : (
          <div className="space-y-3">
            {progress.sessions.slice(0, 5).map((session) => (
              <div
                key={session.id}
                className="surface-card-slate rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="font-[Montserrat] text-base font-semibold text-white">
                    {session.title}
                  </p>
                  <p className="text-sm text-[#C4CDD0] tabular-nums">
                    {session.place === 'Casa' ? 'En casa' : 'En gimnasio'} · {session.dateKey}
                    {session.feedback ? ` · Sensación: ${session.feedback.replace('_', ' ')}` : ''}
                  </p>
                </div>
                <span className="text-base font-bold text-[#B9F58F] tabular-nums shrink-0">
                  {session.durationMin} min
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* VITA Accessibility (Reduced Motion), Optional Advanced Metrics & Data Control */}
      <section className="surface-card rounded-3xl p-6 space-y-5">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#35C8C1] mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Preferencias y privacidad local</span>
          </div>
          <h2 className="font-[Montserrat] text-lg font-bold text-white">
            Configuración de experiencia y datos personales
          </h2>
          <p className="text-sm text-[#C4CDD0] mt-1">
            Etapa: <strong className="text-white">{prefs.stage ?? 'Sin definir'}</strong> · Objetivo:{' '}
            <strong className="text-white">{prefs.goal}</strong> · Lugar:{' '}
            <strong className="text-white">{prefs.place}</strong> · Sesión:{' '}
            <strong className="text-white">{prefs.durationMin} min</strong>
          </p>
        </div>

        {/* Real-time Stage Selector with Smooth Visual Preview */}
        <div className="rounded-2xl bg-[#10251F]/80 border border-white/10 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-[Montserrat] text-base font-bold text-white">
                Etapa de edad y personalización visual
              </p>
              <p className="text-sm text-[#C4CDD0]">
                Al cambiar tu etapa, las fotografías de Inicio, Move, Life y Bienvenida se actualizan
                al instante.
              </p>
            </div>
            <div className="w-28 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0">
              <ResilientImage
                src={stageMedia.covers.homeFuerza}
                alt={stageMedia.stageLabel}
                fallbackTitle={stageMedia.stageLabel}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Cambiar etapa de edad">
            {STAGE_OPTIONS.map((opt) => {
              const active = prefs.stage === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeStage(opt.id)}
                  className={`min-h-[44px] px-4 rounded-full text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#B9F58F] text-[#10251F]'
                      : 'bg-[#162E27] hover:bg-[#26343A] border border-white/10 text-[#C4CDD0] hover:text-white'
                  }`}
                >
                  {opt.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reduced Motion & Optional Advanced Metrics Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={Boolean(prefs.reducedMotion)}
            onClick={onToggleReducedMotion}
            className="text-left rounded-2xl bg-[#10251F]/80 border border-white/10 p-4 min-h-[68px] flex items-center justify-between gap-4 hover:bg-[#26343A]/70 transition-colors"
          >
            <div>
              <p className="font-[Montserrat] text-base font-bold text-white">
                Movimiento reducido
              </p>
              <p className="text-sm text-[#C4CDD0]">
                Suaviza o detiene animaciones de VITA y transiciones.
              </p>
            </div>
            <span
              className={`min-w-[54px] text-center px-3 py-1.5 rounded-full text-xs font-bold ${
                prefs.reducedMotion
                  ? 'bg-[#B9F58F] text-[#10251F]'
                  : 'bg-[#26343A] text-[#C4CDD0]'
              }`}
            >
              {prefs.reducedMotion ? 'Activo' : 'No'}
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={Boolean(prefs.showAdvancedMetrics)}
            onClick={onToggleAdvancedMetrics}
            className="text-left rounded-2xl bg-[#10251F]/80 border border-white/10 p-4 min-h-[68px] flex items-center justify-between gap-4 hover:bg-[#26343A]/70 transition-colors"
          >
            <div>
              <p className="font-[Montserrat] text-base font-bold text-white">
                Métricas avanzadas (opcional)
              </p>
              <p className="text-sm text-[#C4CDD0]">
                Muestra volumen total en kg en sesiones e historial.
              </p>
            </div>
            <span
              className={`min-w-[54px] text-center px-3 py-1.5 rounded-full text-xs font-bold ${
                prefs.showAdvancedMetrics
                  ? 'bg-[#35C8C1] text-[#10251F]'
                  : 'bg-[#26343A] text-[#C4CDD0]'
              }`}
            >
              {prefs.showAdvancedMetrics ? 'Activo' : 'No'}
            </span>
          </button>
        </div>

        {/* Profile & Delete/Reset Personal Data Controls */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onEditPreferences}
            className="min-h-[48px] px-5 rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base inline-flex items-center gap-2 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Editar preferencias</span>
          </button>

          <button
            type="button"
            onClick={onBackToWelcome}
            className="min-h-[48px] px-5 rounded-full bg-[#26343A] hover:bg-[#31434a] border border-white/10 text-white font-medium text-base transition-colors"
          >
            Ver portada
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[48px] px-5 rounded-full bg-transparent hover:bg-[#26343A] border border-[#C4CDD0]/35 text-[#C4CDD0] hover:text-white font-medium text-base inline-flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Eliminar o reiniciar datos</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#10251F] border border-[#F4BA68]/50 p-2.5">
              <span className="text-sm text-[#F4BA68] px-2">
                ¿Borrar preferencias y registros locales?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAllData();
                  setConfirmReset(false);
                }}
                className="min-h-[42px] px-4 rounded-full bg-[#F4BA68] text-[#10251F] text-sm font-bold"
              >
                Sí, eliminar todo
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[42px] px-4 rounded-full bg-[#26343A] text-white text-sm font-medium"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
