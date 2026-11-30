import {
  AlertTriangle,
  ArrowLeftRight,
  Flame,
  Heart,
  PlaySquare,
  Sparkles,
  X,
} from 'lucide-react';
import { EXERCISE_LIBRARY } from '../../data/exercises';
import { getExerciseImageForStage } from '../../data/stageMedia';
import { AgeStage, ExerciseItem } from '../../types/infinity';
import { ResilientImage } from '../ResilientImage';

interface ExerciseDetailModalProps {
  exercise: ExerciseItem;
  stage: AgeStage;
  isFavorite: boolean;
  onToggleFavorite: (exerciseId: string) => void;
  onSelectExercise: (exercise: ExerciseItem) => void;
  onClose: () => void;
}

export function ExerciseDetailModal({
  exercise,
  stage,
  isFavorite,
  onToggleFavorite,
  onSelectExercise,
  onClose,
}: ExerciseDetailModalProps) {
  const replacementItems = exercise.replacements
    .map((id) => EXERCISE_LIBRARY.find((e) => e.id === id))
    .filter((e): e is ExerciseItem => Boolean(e));

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exercise-detail-title"
    >
      <div className="w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#162E27] border border-white/10 shadow-2xl">
        {/* Top media header */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden">
          <ResilientImage
            src={getExerciseImageForStage(exercise, stage)}
            alt={exercise.name}
            fallbackTitle={exercise.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#162E27] via-[#162E27]/45 to-black/30" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onToggleFavorite(exercise.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar ejercicio en favoritos'}
              className={`min-h-[48px] px-4 rounded-full backdrop-blur-md border text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                isFavorite
                  ? 'bg-[#B9F58F] border-[#B9F58F] text-[#10251F]'
                  : 'bg-[#10251F]/75 border-white/15 text-white hover:bg-[#10251F]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'En favoritos' : 'Guardar'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle de ejercicio"
              className="min-w-[48px] min-h-[48px] rounded-full bg-[#10251F]/80 hover:bg-[#10251F] border border-white/15 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute bottom-4 left-6 right-6">
            <p className="text-sm font-semibold text-[#B9F58F]">
              {exercise.category} · {exercise.level} · {exercise.equipment}
            </p>
            <h2
              id="exercise-detail-title"
              className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white mt-0.5"
            >
              {exercise.name}
            </h2>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Target Muscles */}
          <div className="surface-card-slate rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#35C8C1]">
                Músculos trabajados
              </p>
              <p className="text-base font-semibold text-white mt-0.5">
                {exercise.primaryMuscleLabel}
              </p>
            </div>
            <p className="text-sm text-[#C4CDD0] tabular-nums">
              Referencia: {exercise.defaultSets} series · {exercise.defaultReps} rep · Descanso{' '}
              {exercise.defaultRestSec}s
            </p>
          </div>

          {/* Clearly Distinguished YouTube Video Placeholder */}
          <div className="rounded-2xl bg-[#10251F] border border-dashed border-[#35C8C1]/45 p-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#26343A] flex items-center justify-center text-[#35C8C1] shrink-0">
              <PlaySquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#35C8C1]">
                Vista previa · Espacio de video YouTube
              </p>
              <p className="font-[Montserrat] text-base font-bold text-white mt-0.5">
                {exercise.videoTitle}
              </p>
              <p className="text-sm text-[#C4CDD0] mt-1">
                Aquí se integrará la demostración guiada en video de YouTube en la siguiente fase
                del proyecto.
              </p>
            </div>
          </div>

          {/* Step-by-step instructions */}
          <section>
            <h3 className="font-[Montserrat] text-lg font-bold text-white mb-3">
              Instrucciones paso a paso
            </h3>
            <ol className="space-y-2.5 text-base text-[#F2F7F5]">
              {exercise.instructions.map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#26343A] text-[#B9F58F] text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Safety Precautions */}
          <section className="rounded-2xl bg-[#26343A] border border-[#F4BA68]/35 p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#F4BA68] font-[Montserrat] font-bold text-base">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3>Precauciones de seguridad</h3>
            </div>
            <ul className="space-y-1.5 text-base text-[#F2F7F5] list-disc list-inside">
              {exercise.safetyPrecautions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Warm-up & Recovery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="surface-card-slate rounded-2xl p-4 space-y-1">
              <p className="text-sm font-semibold text-[#B9F58F] inline-flex items-center gap-1.5">
                <Flame className="w-4 h-4" />
                <span>Calentamiento sugerido</span>
              </p>
              <p className="text-sm sm:text-base text-[#C4CDD0]">{exercise.warmupTip}</p>
            </div>
            <div className="surface-card-slate rounded-2xl p-4 space-y-1">
              <p className="text-sm font-semibold text-[#35C8C1] inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Recuperación</span>
              </p>
              <p className="text-sm sm:text-base text-[#C4CDD0]">{exercise.recoveryTip}</p>
            </div>
          </div>

          {/* Replacement Options */}
          {replacementItems.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <ArrowLeftRight className="w-4 h-4 text-[#35C8C1]" />
                <h3 className="font-[Montserrat] text-lg font-bold text-white">
                  Opciones de reemplazo
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {replacementItems.map((alt) => (
                  <button
                    key={alt.id}
                    type="button"
                    onClick={() => onSelectExercise(alt)}
                    className="text-left rounded-2xl bg-[#10251F] hover:bg-[#26343A] border border-white/10 p-4 min-h-[64px] transition-colors"
                  >
                    <p className="font-[Montserrat] text-base font-bold text-white">{alt.name}</p>
                    <p className="text-sm text-[#35C8C1] mt-0.5">{alt.equipment}</p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
