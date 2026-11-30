import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  EQUIPMENT_OPTIONS,
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
  PLACE_OPTIONS,
  STAGE_OPTIONS,
  TIME_OPTIONS,
} from '../data/content';
import { STAGE_MEDIA_MAP } from '../data/stageMedia';
import { AgeStage, ExperienceLevel, TrainingPlace, UserPreferences } from '../types/infinity';
import { ResilientImage } from './ResilientImage';

interface StageOnboardingProps {
  selectedStage: AgeStage;
  onSelectStage: (stage: AgeStage) => void;
  onBack: () => void;
  onSkip: () => void;
  onContinue: () => void;
}

export function StageOnboardingScreen({
  selectedStage,
  onSelectStage,
  onBack,
  onSkip,
  onContinue,
}: StageOnboardingProps) {
  return (
    <main className="min-h-screen w-full bg-[#10251F] text-[#F2F7F5] pt-safe pb-safe flex flex-col">
      <div className="mx-auto w-full max-w-2xl px-5 sm:px-8 py-6 flex-1 flex flex-col">
        {/* Header with Back & Omitir */}
        <header className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[48px] min-w-[48px] px-3 -ml-3 rounded-full inline-flex items-center gap-2 text-base text-[#C4CDD0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Volver</span>
          </button>

          <span className="text-sm font-medium text-[#C4CDD0] tabular-nums">Paso 1 de 2</span>

          <button
            type="button"
            onClick={onSkip}
            className="min-h-[48px] px-4 rounded-full text-base font-medium text-[#35C8C1] hover:bg-[#162E27] transition-colors"
          >
            Omitir
          </button>
        </header>

        {/* Step Indicator */}
        <div className="grid grid-cols-2 gap-2.5 mb-8" aria-hidden="true">
          <div className="h-1.5 rounded-full bg-[#B9F58F]" />
          <div className="h-1.5 rounded-full bg-[#26343A]" />
        </div>

        <h1 className="font-[Montserrat] text-3xl sm:text-4xl font-bold text-white mb-2 [text-wrap:balance]">
          Encuentra tu etapa
        </h1>
        <p className="text-base text-[#C4CDD0] mb-7">
          Adaptamos la fotografía, el volumen, la recuperación y los enfoques de movilidad al
          momento de vida en que estás hoy.
        </p>

        {/* 5 Spacious Vertical Stage Cards with subtle editorial stage thumbnails */}
        <div className="space-y-3.5 flex-1">
          {STAGE_OPTIONS.map((stage) => {
            const isSelected = selectedStage === stage.id;
            const previewSrc = STAGE_MEDIA_MAP[stage.id].covers.homeFuerza;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectStage(stage.id)}
                className={`w-full text-left rounded-2xl p-4 sm:p-5 min-h-[88px] flex items-center justify-between gap-4 transition-all duration-150 ${
                  isSelected
                    ? 'bg-[#26343A] border border-[#B9F58F] shadow-[0_8px_24px_rgba(185,245,143,0.12)]'
                    : 'surface-card hover:bg-[#1b362e]'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 hidden sm:block">
                    <ResilientImage
                      src={previewSrc}
                      alt={STAGE_MEDIA_MAP[stage.id].stageLabel}
                      fallbackTitle={stage.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-[Montserrat] text-xl font-bold text-white">
                        {stage.label}
                      </span>
                      <span aria-hidden="true" className="text-[#C4CDD0]/50">
                        ·
                      </span>
                      <span className="text-sm font-medium text-[#35C8C1]">{stage.focus}</span>
                    </div>
                    <p className="text-base text-[#C4CDD0] mt-1">{stage.subtitle}</p>
                  </div>
                </div>

                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#B9F58F] text-[#10251F]'
                      : 'border border-white/20 text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-7">
          <button
            type="button"
            onClick={onContinue}
            className="w-full min-h-[54px] rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.98]"
          >
            <span>Continuar</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </main>
  );
}

interface PersonalizeOnboardingProps {
  initialPrefs: UserPreferences;
  onBack: () => void;
  onSaveComplete: (updated: Partial<UserPreferences>) => void;
}

export function PersonalizeOnboardingScreen({
  initialPrefs,
  onBack,
  onSaveComplete,
}: PersonalizeOnboardingProps) {
  const [goal, setGoal] = useState(initialPrefs.goal);
  const [level, setLevel] = useState<ExperienceLevel>(initialPrefs.level);
  const [durationMin, setDurationMin] = useState<number>(initialPrefs.durationMin);
  const [place, setPlace] = useState<TrainingPlace>(initialPrefs.place);
  const [equipment, setEquipment] = useState<string[]>(
    initialPrefs.equipment.length > 0 ? initialPrefs.equipment : ['Sin equipo']
  );

  const toggleEquipment = (item: string) => {
    setEquipment((prev) => {
      if (prev.includes(item)) {
        return prev.length > 1 ? prev.filter((x) => x !== item) : prev;
      }
      return [...prev, item];
    });
  };

  const handleFinish = () => {
    onSaveComplete({
      goal,
      level,
      durationMin,
      place,
      equipment,
      onboarded: true,
    });
  };

  return (
    <main className="min-h-screen w-full bg-[#10251F] text-[#F2F7F5] pt-safe pb-safe flex flex-col">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8 py-6 flex-1 flex flex-col">
        <header className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[48px] min-w-[48px] px-3 -ml-3 rounded-full inline-flex items-center gap-2 text-base text-[#C4CDD0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Etapa</span>
          </button>

          <span className="text-sm font-medium text-[#B9F58F] tabular-nums">Paso 2 de 2</span>
        </header>

        <div className="grid grid-cols-2 gap-2.5 mb-8" aria-hidden="true">
          <div className="h-1.5 rounded-full bg-[#B9F58F]" />
          <div className="h-1.5 rounded-full bg-[#B9F58F]" />
        </div>

        <h1 className="font-[Montserrat] text-3xl sm:text-4xl font-bold text-white mb-2 [text-wrap:balance]">
          Personaliza tu experiencia
        </h1>
        <p className="text-base text-[#C4CDD0] mb-8">
          Elige cómo prefieres moverte hoy. Podrás cambiar cualquiera de estas opciones en un toque.
        </p>

        <div className="space-y-8 flex-1">
          {/* Objetivo */}
          <section>
            <h2 className="font-[Montserrat] text-lg font-bold text-white mb-3">
              Objetivo principal
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {GOAL_OPTIONS.map((item) => {
                const active = goal === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGoal(item)}
                    className={`min-h-[48px] px-5 rounded-full text-base font-medium transition-all ${
                      active
                        ? 'bg-[#B9F58F] text-[#10251F] font-semibold'
                        : 'surface-card text-[#F2F7F5] hover:bg-[#26343A]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Nivel */}
          <section>
            <h2 className="font-[Montserrat] text-lg font-bold text-white mb-3">Nivel actual</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {LEVEL_OPTIONS.map((item) => {
                const active = level === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLevel(item)}
                    className={`min-h-[52px] px-5 rounded-2xl text-base font-semibold transition-all ${
                      active
                        ? 'bg-[#26343A] border border-[#35C8C1] text-[#35C8C1]'
                        : 'surface-card text-[#C4CDD0] hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tiempo disponible (10-60 min) */}
          <section>
            <h2 className="font-[Montserrat] text-lg font-bold text-white mb-3">
              Tiempo disponible por sesión
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {TIME_OPTIONS.map((mins) => {
                const active = durationMin === mins;
                return (
                  <button
                    key={mins}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDurationMin(mins)}
                    className={`min-h-[48px] min-w-[84px] px-5 rounded-full text-base font-semibold tabular-nums transition-all ${
                      active
                        ? 'bg-[#B9F58F] text-[#10251F]'
                        : 'surface-card text-[#F2F7F5] hover:bg-[#26343A]'
                    }`}
                  >
                    {mins} min
                  </button>
                );
              })}
            </div>
          </section>

          {/* Lugar */}
          <section>
            <h2 className="font-[Montserrat] text-lg font-bold text-white mb-3">
              ¿Dónde entrenas con más frecuencia?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PLACE_OPTIONS.map((item) => {
                const active = place === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPlace(item)}
                    className={`min-h-[54px] px-5 rounded-2xl text-base font-semibold transition-all ${
                      active
                        ? 'bg-[#26343A] border border-[#B9F58F] text-[#B9F58F]'
                        : 'surface-card text-[#C4CDD0] hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Equipo */}
          <section>
            <h2 className="font-[Montserrat] text-lg font-bold text-white mb-3">
              Equipo disponible
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {EQUIPMENT_OPTIONS.map((item) => {
                const active = equipment.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleEquipment(item)}
                    className={`min-h-[48px] px-5 rounded-full text-base font-medium inline-flex items-center gap-2 transition-all ${
                      active
                        ? 'bg-[#26343A] border border-[#F4BA68] text-[#F4BA68]'
                        : 'surface-card text-[#C4CDD0] hover:text-white'
                    }`}
                  >
                    {active && <Check className="w-4 h-4" />}
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="pt-8">
          <button
            type="button"
            onClick={handleFinish}
            className="w-full min-h-[54px] rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.98]"
          >
            <span>Guardar y entrar a mi inicio</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </main>
  );
}
