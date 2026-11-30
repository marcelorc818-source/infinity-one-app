import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Dumbbell,
  FlaskConical,
  Play,
  Utensils,
} from 'lucide-react';
import {
  MODULE_CARDS,
  MIND_HABITS,
  WORKOUT_ROUTINES,
  getCurrentWeekDays,
  getTodayKey,
} from '../../data/content';
import {
  ModuleId,
  ProgressStore,
  UserPreferences,
  WorkoutRoutine,
} from '../../types/infinity';
import { getRoutineImageForStage } from '../../data/stageMedia';
import { VitaOrb } from '../VitaOrb';
import { ResilientImage } from '../ResilientImage';
import { InfinityInspirationCarousel } from './InfinityInspirationCarousel';

interface HomeDashboardProps {
  prefs: UserPreferences;
  progress: ProgressStore;
  activePlace: 'Casa' | 'Gimnasio';
  activeModule: ModuleId;
  celebrationTrigger: number;
  onTogglePlace: () => void;
  onStartRoutine: (routine: WorkoutRoutine) => void;
  onOpenModule: (moduleId: ModuleId) => void;
  onOpenProgress: () => void;
}

const MODULE_ICONS: Record<ModuleId, typeof Dumbbell> = {
  move: Dumbbell,
  fuel: Utensils,
  life: BookOpen,
  mind: Brain,
  lab: FlaskConical,
};

export function HomeDashboard({
  prefs,
  progress,
  activePlace,
  activeModule,
  celebrationTrigger,
  onTogglePlace,
  onStartRoutine,
  onOpenModule,
  onOpenProgress,
}: HomeDashboardProps) {
  const weekDays = getCurrentWeekDays();
  const todayKey = getTodayKey();

  // Select suggested routine matching activePlace and closest to user's preferred duration
  const suggestedRoutine =
    WORKOUT_ROUTINES.filter((r) => r.place === activePlace).sort(
      (a, b) =>
        Math.abs(a.durationMin - prefs.durationMin) - Math.abs(b.durationMin - prefs.durationMin)
    )[0] ?? WORKOUT_ROUTINES[0];

  const todayRecord = progress.byDay[todayKey] ?? {
    workoutsCompleted: [],
    mindHabitsCompleted: [],
    waterGlasses: 0,
    breathSessions: 0,
  };

  const activeDaysCount = weekDays.filter((day) => {
    const rec = progress.byDay[day.key];
    if (!rec) return false;
    return (
      rec.workoutsCompleted.length > 0 ||
      rec.mindHabitsCompleted.length > 0 ||
      rec.waterGlasses >= 4 ||
      rec.breathSessions > 0
    );
  }).length;

  return (
    <div className="space-y-7">
      {/* Block 2: Daily Greeting + VITA (32px, Moment 1 of 4) */}
      <section className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <VitaOrb
              size={32}
              module={activeModule}
              celebrationTrigger={celebrationTrigger}
              label="VITA acompañante diario"
            />
            <span className="text-sm font-semibold tracking-wide text-[#35C8C1]">
              {prefs.name ? `Hola, ${prefs.name}` : 'VITA · Tu pulso diario'}
              {prefs.stage ? ` · Etapa ${prefs.stage}` : ''}
            </span>
          </div>
          <h1 className="font-[Montserrat] text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
            Hoy es un buen día para vivir mejor.
          </h1>
        </div>
      </section>

      {/* Block 3: Infinity Inspiration Editorial Carousel */}
      <InfinityInspirationCarousel stage={prefs.stage} onOpenModule={onOpenModule} />

      {/* Block 4: Single Protagonist Card — Suggested Routine of the Day */}
      <section aria-label="Tu rutina sugerida hoy">
        <div className="relative overflow-hidden rounded-3xl surface-card shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="relative lg:col-span-5 min-h-[220px] lg:min-h-[300px] overflow-hidden">
              <ResilientImage
                src={getRoutineImageForStage(suggestedRoutine, prefs.stage)}
                alt={suggestedRoutine.title}
                fallbackTitle={suggestedRoutine.title}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#162E27] via-[#162E27]/45 to-transparent"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#B9F58F] mb-2">
                  <span>Tu rutina sugerida hoy</span>
                  <span aria-hidden="true">·</span>
                  <span>{suggestedRoutine.place === 'Casa' ? 'En casa' : 'En gimnasio'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{suggestedRoutine.durationMin} min</span>
                </div>

                <h2 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white mb-2.5 [text-wrap:balance]">
                  {suggestedRoutine.title}
                </h2>
                <p className="text-base text-[#C4CDD0] leading-relaxed">
                  {suggestedRoutine.summary}
                </p>

                <p className="text-sm text-[#C4CDD0]/85 mt-3">
                  {suggestedRoutine.category} · {suggestedRoutine.level} · {suggestedRoutine.equipment}
                </p>
              </div>

              {/* Actions: Start Routine + Quick Switch En casa / En gimnasio */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartRoutine(suggestedRoutine)}
                  className="min-h-[52px] px-7 rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base inline-flex items-center justify-center gap-2.5 shadow-[0_8px_24px_rgba(185,245,143,0.2)] transition-transform active:scale-[0.98]"
                >
                  <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                  <span>Empezar rutina</span>
                </button>

                <button
                  type="button"
                  onClick={onTogglePlace}
                  className="min-h-[50px] px-5 rounded-full bg-[#26343A] hover:bg-[#2f4047] border border-white/10 text-white font-medium text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <ArrowLeftRight className="w-4 h-4 text-[#35C8C1]" aria-hidden="true" />
                  <span>{activePlace === 'Casa' ? 'En gimnasio' : 'En casa'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Block 5: Horizontal Carousel of the 5 Divisions (Move, Fuel, Life, Mind, Lab) */}
      <section aria-label="Las cinco divisiones de Infinity One">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="font-[Montserrat] text-xl font-bold text-white">Tus 5 divisiones</h2>
          <span className="text-sm text-[#C4CDD0]">Desliza o toca para abrir</span>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5">
          {MODULE_CARDS.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onOpenModule(mod.id)}
                className="min-w-[215px] lg:min-w-0 text-left surface-card hover:bg-[#26343A] rounded-2xl p-5 flex flex-col justify-between gap-5 transition-all duration-150 active:scale-[0.98]"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `${mod.accent}1A`,
                    border: `1px solid ${mod.accent}40`,
                    color: mod.accent,
                  }}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-[Montserrat] text-lg font-bold text-white">{mod.name}</h3>
                  <p className="text-sm text-[#C4CDD0] mt-1 leading-snug">{mod.tagline}</p>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: mod.accent }}
                >
                  <span>Abrir</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Block 6: Calm Weekly 7-Day Consistency Summary + Direct Link to Progreso */}
      <section aria-label="Constancia semanal" className="surface-card rounded-3xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-[Montserrat] text-lg font-bold text-white">
              Constancia semanal
            </h2>
            <p className="text-base text-[#C4CDD0]">
              Cada día activo construye tu ritmo, sin presiones ni rachas rotas.
            </p>
          </div>
          <span className="text-base font-semibold text-[#B9F58F] tabular-nums whitespace-nowrap">
            {activeDaysCount} de 7 días con acción
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 sm:gap-3">
          {weekDays.map((day) => {
            const rec = progress.byDay[day.key];
            const hasWorkout = (rec?.workoutsCompleted.length ?? 0) > 0;
            const hasActivity =
              hasWorkout ||
              (rec?.mindHabitsCompleted.length ?? 0) > 0 ||
              (rec?.waterGlasses ?? 0) >= 4 ||
              (rec?.breathSessions ?? 0) > 0;

            return (
              <div
                key={day.key}
                className={`rounded-2xl py-3 px-1 flex flex-col items-center justify-center gap-1.5 transition-colors ${
                  day.isToday
                    ? 'bg-[#26343A] border border-[#35C8C1]/60'
                    : 'bg-[#10251F]/65 border border-white/5'
                }`}
              >
                <span className="text-xs font-semibold text-[#C4CDD0]">{day.short}</span>
                <span
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold tabular-nums ${
                    hasWorkout
                      ? 'bg-[#B9F58F] text-[#10251F]'
                      : hasActivity
                        ? 'bg-[#35C8C1]/25 text-[#35C8C1] border border-[#35C8C1]/50'
                        : 'bg-[#26343A]/70 text-[#C4CDD0]'
                  }`}
                >
                  {hasWorkout ? <Check className="w-4 h-4 stroke-[3]" /> : day.dayNum}
                </span>
                <span className="text-[11px] font-medium text-[#C4CDD0]/80">
                  {day.isToday ? 'Hoy' : hasActivity ? 'Activo' : 'Libre'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Today's gentle pulse summary + Direct Link to Progreso */}
        <div className="mt-5 pt-4 border-t border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#C4CDD0] tabular-nums">
            <span>
              Rutinas hoy:{' '}
              <strong className="text-white">{todayRecord.workoutsCompleted.length}</strong>
            </span>
            <span>
              Hábitos Mind:{' '}
              <strong className="text-white">
                {todayRecord.mindHabitsCompleted.length}/{MIND_HABITS.length}
              </strong>
            </span>
            <span>
              Hidratación:{' '}
              <strong className="text-[#35C8C1]">{todayRecord.waterGlasses}/8 vasos</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenProgress}
            className="min-h-[48px] px-5 rounded-full bg-[#26343A] hover:bg-[#31434a] border border-white/10 text-[#B9F58F] font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Ver mi progreso</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
