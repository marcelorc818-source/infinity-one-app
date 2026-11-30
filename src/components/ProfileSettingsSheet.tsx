import { useState } from 'react';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { STAGE_OPTIONS } from '../data/content';
import { getStageMedia } from '../data/stageMedia';
import { AgeStage, UserPreferences } from '../types/infinity';
import { ResilientImage } from './ResilientImage';

interface ProfileSettingsSheetProps {
  prefs: UserPreferences;
  onChangeStage: (stage: Exclude<AgeStage, null>) => void;
  onToggleReducedMotion: () => void;
  onEditPreferences: () => void;
  onBackToWelcome: () => void;
  onResetAllData: () => void;
  onClose: () => void;
}

export function ProfileSettingsSheet({
  prefs,
  onChangeStage,
  onToggleReducedMotion,
  onEditPreferences,
  onBackToWelcome,
  onResetAllData,
  onClose,
}: ProfileSettingsSheetProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const stageMedia = getStageMedia(prefs.stage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-settings-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#081310]/80 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl surface-card p-6 sm:p-7 space-y-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#35C8C1]">Perfil y ajustes</p>
            <h2
              id="profile-settings-title"
              className="font-[Montserrat] text-2xl font-bold text-white mt-0.5"
            >
              {prefs.name ? prefs.name : 'Tu espacio Infinity One'}
            </h2>
            <p className="text-sm text-[#C4CDD0] mt-1">
              {prefs.goal} · {prefs.place} · {prefs.durationMin} min
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar perfil y ajustes"
            className="min-w-[48px] min-h-[48px] rounded-full bg-[#26343A] hover:bg-[#31434a] text-[#C4CDD0] hover:text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Real-time Stage Selector with Smooth Visual Preview */}
        <div className="rounded-2xl bg-[#10251F]/80 border border-white/10 p-4 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-[Montserrat] text-base font-bold text-white">Etapa de edad</p>
              <p className="text-sm text-[#C4CDD0]">
                Actualiza al instante la fotografía de Inicio, Move, Life y Bienvenida.
              </p>
            </div>
            <div className="w-24 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0">
              <ResilientImage
                src={stageMedia.covers.homeFuerza}
                alt={stageMedia.stageLabel}
                fallbackTitle={stageMedia.stageLabel}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Elegir etapa de edad">
            {STAGE_OPTIONS.map((opt) => {
              const active = prefs.stage === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeStage(opt.id)}
                  className={`min-h-[48px] px-4 rounded-full text-sm font-semibold transition-colors ${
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

        {/* Reduced Motion Toggle */}
        <button
          type="button"
          role="switch"
          aria-checked={Boolean(prefs.reducedMotion)}
          onClick={onToggleReducedMotion}
          className="w-full text-left rounded-2xl bg-[#10251F]/80 border border-white/10 p-4 min-h-[68px] flex items-center justify-between gap-4 hover:bg-[#26343A]/70 transition-colors"
        >
          <div>
            <p className="font-[Montserrat] text-base font-bold text-white">Movimiento reducido</p>
            <p className="text-sm text-[#C4CDD0]">
              Suaviza animaciones de VITA y transiciones visuales.
            </p>
          </div>
          <span
            className={`min-w-[56px] text-center px-3 py-1.5 rounded-full text-xs font-bold ${
              prefs.reducedMotion
                ? 'bg-[#B9F58F] text-[#10251F]'
                : 'bg-[#26343A] text-[#C4CDD0]'
            }`}
          >
            {prefs.reducedMotion ? 'Activo' : 'No'}
          </span>
        </button>

        {/* Actions: Edit Preferences, Welcome Screen, Reset Local Data */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEditPreferences();
              }}
              className="flex-1 min-h-[48px] px-5 rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Editar mi plan</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBackToWelcome();
              }}
              className="min-h-[48px] px-5 rounded-full bg-[#26343A] hover:bg-[#31434a] border border-white/10 text-white font-medium text-base transition-colors"
            >
              Ver portada
            </button>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full min-h-[48px] px-5 rounded-full bg-transparent hover:bg-[#26343A] border border-[#C4CDD0]/30 text-[#C4CDD0] hover:text-white font-medium text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reiniciar datos locales</span>
            </button>
          ) : (
            <div className="rounded-2xl bg-[#10251F] border border-[#F4BA68]/50 p-4 space-y-3">
              <p className="text-sm text-[#F4BA68]">
                Se borrarán tu etapa, preferencias y registros guardados en este dispositivo.
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetAllData();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="flex-1 min-h-[44px] px-4 rounded-full bg-[#F4BA68] text-[#10251F] text-sm font-bold"
                >
                  Sí, reiniciar todo
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[44px] px-4 rounded-full bg-[#26343A] text-white text-sm font-medium"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
