import { useState } from 'react';
import { MUSCLE_GROUP_META } from '../../data/exercises';
import { MuscleGroupId } from '../../types/infinity';

interface InfinityBodyMapProps {
  muscleCounts: Record<MuscleGroupId, number>;
}

const ALL_MUSCLES: MuscleGroupId[] = [
  'pecho',
  'espalda',
  'hombros',
  'brazos',
  'core',
  'gluteos',
  'piernas',
  'gemelos',
];

function getMuscleFill(count: number): string {
  if (count >= 2) return '#B9F58F';
  if (count === 1) return '#35C8C1';
  return '#26343A';
}

function getMuscleOpacity(count: number): number {
  if (count >= 2) return 0.92;
  if (count === 1) return 0.78;
  return 0.65;
}

export function InfinityBodyMap({ muscleCounts }: InfinityBodyMapProps) {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroupId>('piernas');

  const selectedMeta = MUSCLE_GROUP_META[selectedMuscle];
  const selectedCount = muscleCounts[selectedMuscle] ?? 0;

  return (
    <section
      aria-label="Infinity Body Map: mapa anatómico de actividad muscular"
      className="surface-card rounded-3xl p-6 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#35C8C1] mb-1">Infinity Body Map</p>
          <h2 className="font-[Montserrat] text-xl sm:text-2xl font-bold text-white">
            Mapa anatómico de actividad (últimos 7 días)
          </h2>
          <p className="text-base text-[#C4CDD0] mt-1">
            Toca cualquier zona del cuerpo o etiqueta para consultar las sesiones registradas.
          </p>
        </div>

        {/* Clear Legend */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-[#C4CDD0]">
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-[#26343A] border border-white/15" />
            Sin registro
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-[#35C8C1]" />
            1 sesión
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-[#B9F58F]" />
            2+ sesiones
          </span>
        </div>
      </div>

      {/* Original Front & Back Anatomical SVG Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 grid grid-cols-2 gap-4 bg-[#10251F] border border-white/8 rounded-2xl p-5">
          {/* FRONT VIEW */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C4CDD0] mb-2">
              Vista frontal
            </span>
            <svg
              viewBox="0 0 180 340"
              className="w-full max-w-[170px] h-auto"
              role="img"
              aria-label="Silueta anatómica frontal con actividad muscular"
            >
              {/* Head & Neck silhouette */}
              <circle cx="90" cy="30" r="17" fill="#162E27" stroke="#C4CDD0" strokeOpacity="0.35" strokeWidth="1.5" />
              <rect x="83" y="47" width="14" height="12" rx="5" fill="#162E27" />

              {/* Hombros (Front Deltoids) */}
              <g
                onClick={() => setSelectedMuscle('hombros')}
                className="cursor-pointer transition-opacity hover:opacity-100"
              >
                <ellipse
                  cx="54"
                  cy="74"
                  rx="13"
                  ry="15"
                  fill={getMuscleFill(muscleCounts.hombros)}
                  fillOpacity={getMuscleOpacity(muscleCounts.hombros)}
                  stroke={selectedMuscle === 'hombros' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <ellipse
                  cx="126"
                  cy="74"
                  rx="13"
                  ry="15"
                  fill={getMuscleFill(muscleCounts.hombros)}
                  fillOpacity={getMuscleOpacity(muscleCounts.hombros)}
                  stroke={selectedMuscle === 'hombros' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>

              {/* Pecho (Pectorals) */}
              <g onClick={() => setSelectedMuscle('pecho')} className="cursor-pointer">
                <path
                  d="M64 64 C74 60, 88 62, 89 72 L89 96 C78 98, 66 93, 63 82 Z"
                  fill={getMuscleFill(muscleCounts.pecho)}
                  fillOpacity={getMuscleOpacity(muscleCounts.pecho)}
                  stroke={selectedMuscle === 'pecho' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <path
                  d="M116 64 C106 60, 92 62, 91 72 L91 96 C102 98, 114 93, 117 82 Z"
                  fill={getMuscleFill(muscleCounts.pecho)}
                  fillOpacity={getMuscleOpacity(muscleCounts.pecho)}
                  stroke={selectedMuscle === 'pecho' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>

              {/* Brazos (Front Arms) */}
              <g onClick={() => setSelectedMuscle('brazos')} className="cursor-pointer">
                <rect
                  x="38"
                  y="90"
                  width="16"
                  height="64"
                  rx="8"
                  fill={getMuscleFill(muscleCounts.brazos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.brazos)}
                  stroke={selectedMuscle === 'brazos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <rect
                  x="126"
                  y="90"
                  width="16"
                  height="64"
                  rx="8"
                  fill={getMuscleFill(muscleCounts.brazos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.brazos)}
                  stroke={selectedMuscle === 'brazos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>

              {/* Core / Abdomen */}
              <g onClick={() => setSelectedMuscle('core')} className="cursor-pointer">
                <rect
                  x="67"
                  y="101"
                  width="46"
                  height="62"
                  rx="14"
                  fill={getMuscleFill(muscleCounts.core)}
                  fillOpacity={getMuscleOpacity(muscleCounts.core)}
                  stroke={selectedMuscle === 'core' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <line x1="90" y1="106" x2="90" y2="158" stroke="#10251F" strokeWidth="1.5" opacity="0.5" />
              </g>

              {/* Piernas (Quads) */}
              <g onClick={() => setSelectedMuscle('piernas')} className="cursor-pointer">
                <path
                  d="M64 170 L87 170 L84 252 C74 254, 65 248, 63 236 Z"
                  fill={getMuscleFill(muscleCounts.piernas)}
                  fillOpacity={getMuscleOpacity(muscleCounts.piernas)}
                  stroke={selectedMuscle === 'piernas' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <path
                  d="M93 170 L116 170 L117 236 C115 248, 106 254, 96 252 Z"
                  fill={getMuscleFill(muscleCounts.piernas)}
                  fillOpacity={getMuscleOpacity(muscleCounts.piernas)}
                  stroke={selectedMuscle === 'piernas' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>

              {/* Lower shins / Gemelos front frame */}
              <g onClick={() => setSelectedMuscle('gemelos')} className="cursor-pointer">
                <rect
                  x="66"
                  y="258"
                  width="16"
                  height="62"
                  rx="7"
                  fill={getMuscleFill(muscleCounts.gemelos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.gemelos) * 0.85}
                  stroke={selectedMuscle === 'gemelos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <rect
                  x="98"
                  y="258"
                  width="16"
                  height="62"
                  rx="7"
                  fill={getMuscleFill(muscleCounts.gemelos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.gemelos) * 0.85}
                  stroke={selectedMuscle === 'gemelos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>
            </svg>
          </div>

          {/* BACK VIEW */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C4CDD0] mb-2">
              Vista posterior
            </span>
            <svg
              viewBox="0 0 180 340"
              className="w-full max-w-[170px] h-auto"
              role="img"
              aria-label="Silueta anatómica posterior con actividad muscular"
            >
              {/* Head & Neck */}
              <circle cx="90" cy="30" r="17" fill="#162E27" stroke="#C4CDD0" strokeOpacity="0.35" strokeWidth="1.5" />
              <rect x="83" y="47" width="14" height="12" rx="5" fill="#162E27" />

              {/* Hombros posteriores */}
              <g onClick={() => setSelectedMuscle('hombros')} className="cursor-pointer">
                <ellipse
                  cx="54"
                  cy="74"
                  rx="13"
                  ry="15"
                  fill={getMuscleFill(muscleCounts.hombros)}
                  fillOpacity={getMuscleOpacity(muscleCounts.hombros)}
                  stroke={selectedMuscle === 'hombros' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <ellipse
                  cx="126"
                  cy="74"
                  rx="13"
                  ry="15"
                  fill={getMuscleFill(muscleCounts.hombros)}
                  fillOpacity={getMuscleOpacity(muscleCounts.hombros)}
                  stroke={selectedMuscle === 'hombros' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>

              {/* Espalda (Trapecio y Dorsales) */}
              <g onClick={() => setSelectedMuscle('espalda')} className="cursor-pointer">
                <path
                  d="M63 62 L90 56 L117 62 L113 134 C101 142, 79 142, 67 134 Z"
                  fill={getMuscleFill(muscleCounts.espalda)}
                  fillOpacity={getMuscleOpacity(muscleCounts.espalda)}
                  stroke={selectedMuscle === 'espalda' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <line x1="90" y1="60" x2="90" y2="136" stroke="#10251F" strokeWidth="1.5" opacity="0.5" />
              </g>

              {/* Brazos posteriores (Tríceps) */}
              <g onClick={() => setSelectedMuscle('brazos')} className="cursor-pointer">
                <rect
                  x="38"
                  y="90"
                  width="16"
                  height="64"
                  rx="8"
                  fill={getMuscleFill(muscleCounts.brazos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.brazos)}
                  stroke={selectedMuscle === 'brazos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <rect
                  x="126"
                  y="90"
                  width="16"
                  height="64"
                  rx="8"
                  fill={getMuscleFill(muscleCounts.brazos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.brazos)}
                  stroke={selectedMuscle === 'brazos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>

              {/* Glúteos */}
              <g onClick={() => setSelectedMuscle('gluteos')} className="cursor-pointer">
                <path
                  d="M64 144 L89 144 L89 182 C75 184, 63 176, 62 162 Z"
                  fill={getMuscleFill(muscleCounts.gluteos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.gluteos)}
                  stroke={selectedMuscle === 'gluteos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <path
                  d="M91 144 L116 144 L118 162 C117 176, 105 184, 91 182 Z"
                  fill={getMuscleFill(muscleCounts.gluteos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.gluteos)}
                  stroke={selectedMuscle === 'gluteos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>

              {/* Piernas posteriores (Isquiotibiales) */}
              <g onClick={() => setSelectedMuscle('piernas')} className="cursor-pointer">
                <path
                  d="M64 186 L87 186 L84 252 C74 254, 66 248, 64 236 Z"
                  fill={getMuscleFill(muscleCounts.piernas)}
                  fillOpacity={getMuscleOpacity(muscleCounts.piernas)}
                  stroke={selectedMuscle === 'piernas' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <path
                  d="M93 186 L116 186 L116 236 C114 248, 106 254, 96 252 Z"
                  fill={getMuscleFill(muscleCounts.piernas)}
                  fillOpacity={getMuscleOpacity(muscleCounts.piernas)}
                  stroke={selectedMuscle === 'piernas' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>

              {/* Gemelos */}
              <g onClick={() => setSelectedMuscle('gemelos')} className="cursor-pointer">
                <ellipse
                  cx="74"
                  cy="284"
                  rx="10"
                  ry="26"
                  fill={getMuscleFill(muscleCounts.gemelos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.gemelos)}
                  stroke={selectedMuscle === 'gemelos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
                <ellipse
                  cx="106"
                  cy="284"
                  rx="10"
                  ry="26"
                  fill={getMuscleFill(muscleCounts.gemelos)}
                  fillOpacity={getMuscleOpacity(muscleCounts.gemelos)}
                  stroke={selectedMuscle === 'gemelos' ? '#FFFFFF' : '#10251F'}
                  strokeWidth="2"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Accessible Muscle Selector Labels + Selected Detail */}
        <div className="lg:col-span-5 space-y-4">
          <div className="surface-card-slate rounded-2xl p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#35C8C1]">
              Zona seleccionada · {selectedMeta.region}
            </p>
            <div className="flex items-baseline justify-between gap-3 mt-1">
              <h3 className="font-[Montserrat] text-2xl font-bold text-white">
                {selectedMeta.label}
              </h3>
              <span className="text-base font-bold text-[#B9F58F] tabular-nums">
                {selectedCount} {selectedCount === 1 ? 'sesión' : 'sesiones'}
              </span>
            </div>
            <p className="text-sm text-[#C4CDD0] mt-2">
              {selectedCount === 0
                ? 'Aún sin actividad registrada esta semana para esta zona.'
                : selectedCount === 1
                  ? 'Registraste actividad reciente en esta zona durante los últimos 7 días.'
                  : 'Zona trabajada de forma constante esta semana.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Lista accesible de zonas musculares">
            {ALL_MUSCLES.map((id) => {
              const count = muscleCounts[id] ?? 0;
              const isSelected = selectedMuscle === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedMuscle(id)}
                  aria-pressed={isSelected}
                  className={`min-h-[48px] px-3.5 rounded-xl text-left flex items-center justify-between gap-2 transition-colors ${
                    isSelected
                      ? 'bg-[#26343A] border border-[#B9F58F]'
                      : 'bg-[#10251F]/75 border border-white/8 hover:bg-[#26343A]/70'
                  }`}
                >
                  <span className="text-sm font-medium text-white">{MUSCLE_GROUP_META[id].label}</span>
                  <span
                    className="text-xs font-bold tabular-nums"
                    style={{ color: count >= 2 ? '#B9F58F' : count === 1 ? '#35C8C1' : '#C4CDD0' }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Transparent Non-Medical Disclaimer */}
      <p className="text-sm text-[#C4CDD0]/85 border-t border-white/8 pt-4">
        Visualización orientativa basada únicamente en los entrenamientos que registras en Infinity
        Move. No constituye información médica ni mide niveles clínicos de recuperación muscular.
      </p>
    </section>
  );
}
