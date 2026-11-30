import { useEffect, useState } from 'react';
import { Check, Pause, Play, RotateCcw } from 'lucide-react';
import { MIND_HABITS } from '../../data/content';
import { VitaOrb } from '../VitaOrb';

interface MindModuleProps {
  completedHabitIds: string[];
  breathSessionsToday: number;
  onToggleHabit: (habitId: string) => void;
  onCompleteBreathCycle: () => void;
}

type BreathMode = 'calma' | 'descanso';

interface BreathPhase {
  label: string;
  hint: string;
  seconds: number;
  targetScale: number;
}

const BREATH_PATTERNS: Record<BreathMode, { name: string; subtitle: string; phases: BreathPhase[] }> = {
  calma: {
    name: 'Calma 4–4–6',
    subtitle: 'Equilibra el foco en medio del día',
    phases: [
      { label: 'Inhala suave', hint: 'Por la nariz, expande costillas', seconds: 4, targetScale: 1.22 },
      { label: 'Sostén', hint: 'Hombros sueltos y mandíbula relajada', seconds: 4, targetScale: 1.22 },
      { label: 'Exhala lento', hint: 'Deja salir el aire sin apuro', seconds: 6, targetScale: 0.84 },
    ],
  },
  descanso: {
    name: 'Descanso 4–7–8',
    subtitle: 'Prepara tu sistema nervioso para dormir',
    phases: [
      { label: 'Inhala suave', hint: 'Respiración nasal silenciosa', seconds: 4, targetScale: 1.24 },
      { label: 'Sostén', hint: 'Pausa serena en el pecho', seconds: 7, targetScale: 1.24 },
      { label: 'Exhala largo', hint: 'Exhalación continua y profunda', seconds: 8, targetScale: 0.82 },
    ],
  },
};

export function MindModule({
  completedHabitIds,
  breathSessionsToday,
  onToggleHabit,
  onCompleteBreathCycle,
}: MindModuleProps) {
  const [mode, setMode] = useState<BreathMode>('calma');
  const [isActive, setIsActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BREATH_PATTERNS.calma.phases[0].seconds);
  const [cyclesDone, setCyclesDone] = useState(0);
  const [cycleCelebration, setCycleCelebration] = useState(0);

  const pattern = BREATH_PATTERNS[mode];
  const currentPhase = pattern.phases[phaseIdx] ?? pattern.phases[0];

  useEffect(() => {
    setIsActive(false);
    setPhaseIdx(0);
    setSecondsLeft(BREATH_PATTERNS[mode].phases[0].seconds);
  }, [mode]);

  useEffect(() => {
    if (!isActive) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        const nextIdx = (phaseIdx + 1) % pattern.phases.length;
        if (nextIdx === 0) {
          setCyclesDone((c) => c + 1);
          setCycleCelebration((c) => c + 1);
          onCompleteBreathCycle();
        }
        setPhaseIdx(nextIdx);
        return pattern.phases[nextIdx].seconds;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isActive, phaseIdx, pattern, onCompleteBreathCycle]);

  const handleReset = () => {
    setIsActive(false);
    setPhaseIdx(0);
    setSecondsLeft(pattern.phases[0].seconds);
    setCyclesDone(0);
  };

  const orbScale = isActive ? currentPhase.targetScale : 1;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold text-[#B0A6F0] mb-1">Infinity Mind</p>
        <h1 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
          Calma activa con VITA
        </h1>
        <p className="text-base text-[#C4CDD0] mt-1">
          Regula tu respiración y consolida hábitos serenos que sostienen tu claridad diaria.
        </p>
      </div>

      {/* Interactive VITA 140px Breathing Experience */}
      <section
        aria-label="Respiración guiada con VITA"
        className="surface-card rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center"
      >
        {/* Mode selector */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
          {(Object.keys(BREATH_PATTERNS) as BreathMode[]).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`min-h-[48px] px-5 rounded-full text-base font-semibold transition-colors ${
                  active
                    ? 'bg-[#B0A6F0] text-[#10251F]'
                    : 'bg-[#26343A] text-[#C4CDD0] hover:text-white border border-white/8'
                }`}
              >
                {BREATH_PATTERNS[key].name}
              </button>
            );
          })}
        </div>

        <p className="text-base text-[#C4CDD0] mb-6">{pattern.subtitle}</p>

        {/* 140px VITA 3D Crystal Ring Expanding & Contracting */}
        <div className="relative w-[200px] h-[200px] flex items-center justify-center my-2">
          <VitaOrb
            size={140}
            module="mind"
            state={isActive ? 'calm' : 'idle'}
            scale={orbScale}
            isBreathingActive={isActive}
            celebrationTrigger={cycleCelebration}
            label="Anillo de respiración VITA"
          />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-[Montserrat] text-2xl font-bold text-white tabular-nums drop-shadow-[0_2px_8px_rgba(16,37,31,0.9)] mt-14">
              {secondsLeft}s
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-1">
          <h2 className="font-[Montserrat] text-2xl font-bold text-white">
            {isActive ? currentPhase.label : 'Listo cuando tú lo estés'}
          </h2>
          <p className="text-base text-[#C4CDD0]">
            {isActive ? currentPhase.hint : 'Sigue el ritmo luminoso de VITA durante 3 ciclos.'}
          </p>
        </div>

        {/* Breathing Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => setIsActive((v) => !v)}
            className="min-h-[52px] min-w-[168px] px-7 rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
          >
            {isActive ? (
              <>
                <Pause className="w-5 h-5" />
                <span>Pausar</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>{cyclesDone > 0 ? 'Continuar' : 'Empezar sesión'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reiniciar sesión de respiración"
            className="min-h-[48px] min-w-[48px] px-4 rounded-full bg-[#26343A] hover:bg-[#31434a] border border-white/10 text-[#C4CDD0] hover:text-white inline-flex items-center justify-center"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#C4CDD0] mt-5 tabular-nums">
          Ciclos en esta sesión: <strong className="text-white">{cyclesDone}</strong> · Ciclos hoy:{' '}
          <strong className="text-[#B0A6F0]">{breathSessionsToday}</strong>
        </p>
      </section>

      {/* Daily Mind Habits Checklist persisted to localStorage */}
      <section aria-label="Checklist de hábitos diarios" className="surface-card rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-[Montserrat] text-xl font-bold text-white">
              Checklist de hábitos diarios
            </h2>
            <p className="text-base text-[#C4CDD0]">
              Pequeñas pausas que elevan tu descanso y claridad mental.
            </p>
          </div>
          <span className="text-base font-bold text-[#B0A6F0] tabular-nums">
            {completedHabitIds.length}/{MIND_HABITS.length} hoy
          </span>
        </div>

        <div className="space-y-3">
          {MIND_HABITS.map((habit) => {
            const done = completedHabitIds.includes(habit.id);
            return (
              <button
                key={habit.id}
                type="button"
                aria-pressed={done}
                onClick={() => onToggleHabit(habit.id)}
                className={`w-full text-left rounded-2xl p-4 sm:p-5 min-h-[72px] flex items-center gap-4 transition-colors ${
                  done
                    ? 'bg-[#26343A] border border-[#B0A6F0]/55'
                    : 'bg-[#10251F]/65 border border-white/8 hover:bg-[#26343A]/65'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    done
                      ? 'bg-[#B0A6F0] text-[#10251F]'
                      : 'border border-white/25 text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`font-[Montserrat] text-base font-semibold ${
                        done ? 'text-[#B0A6F0] line-through opacity-85' : 'text-white'
                      }`}
                    >
                      {habit.title}
                    </p>
                    <span className="text-xs font-medium text-[#C4CDD0]/80">· {habit.moment}</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#C4CDD0] mt-0.5">{habit.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
