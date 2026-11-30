import { useEffect, useId, useState } from 'react';
import { ModuleId, VitaState } from '../types/infinity';

export const VITA_MODULE_COLORS: Record<ModuleId, string> = {
  move: '#B9F58F',
  fuel: '#F4BA68',
  life: '#35C8C1',
  mind: '#B0A6F0',
  lab: '#C4CDD0',
};

interface VitaOrbProps {
  size?: 32 | 48 | 64 | 140;
  module?: ModuleId;
  color?: string;
  state?: VitaState;
  scale?: number;
  isBreathingActive?: boolean;
  celebrationTrigger?: number;
  label?: string;
}

export function VitaOrb({
  size = 32,
  module,
  color,
  state,
  scale = 1,
  isBreathingActive = false,
  celebrationTrigger = 0,
  label,
}: VitaOrbProps) {
  const uid = useId().replace(/:/g, '');
  const [isCelebrating, setIsCelebrating] = useState(false);

  const coreColor = color ?? (module ? VITA_MODULE_COLORS[module] : '#B9F58F');
  const isLarge = size >= 100;
  const isMedium = size >= 48 && size < 100;

  // Trigger calm celebratory luminous halo expansion and smooth return to stillness
  useEffect(() => {
    if (!celebrationTrigger) return;
    setIsCelebrating(true);
    const timeout = window.setTimeout(() => {
      setIsCelebrating(false);
    }, 2600);
    return () => window.clearTimeout(timeout);
  }, [celebrationTrigger]);

  const resolvedState: VitaState =
    state ?? (isCelebrating ? 'celebration' : isBreathingActive ? 'calm' : 'idle');

  const showCelebrationHalo = isCelebrating || resolvedState === 'celebration';
  const showIdleFloat = resolvedState === 'idle' && !isBreathingActive && !showCelebrationHalo;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${
        showIdleFloat ? 'animate-vita-float' : ''
      }`}
      style={{ width: size, height: size }}
      aria-label={label ?? 'VITA'}
      role="img"
    >
      {/* Celebratory expanding luminous halos (only mounted while celebrating) */}
      {showCelebrationHalo && (
        <>
          <span
            aria-hidden="true"
            key={`halo-a-${celebrationTrigger}`}
            className="pointer-events-none absolute inset-0 rounded-full animate-vita-celebrate-halo"
            style={{
              border: `${isLarge ? 2.5 : 1.5}px solid ${coreColor}`,
              boxShadow: `0 0 ${isLarge ? 32 : 16}px ${coreColor}88`,
              background: `radial-gradient(circle, ${coreColor}33 0%, transparent 68%)`,
            }}
          />
          <span
            aria-hidden="true"
            key={`halo-b-${celebrationTrigger}`}
            className="pointer-events-none absolute inset-0 rounded-full animate-vita-celebrate-halo-delayed opacity-0"
            style={{
              border: `1.5px solid #C4CDD0`,
              boxShadow: `0 0 ${isLarge ? 24 : 12}px ${coreColor}55`,
            }}
          />
        </>
      )}

      {/* Ambient luminous aura behind satin crystal body */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full transition-all duration-700 ease-in-out ${
          showIdleFloat ? 'animate-vita-idle' : ''
        }`}
        style={{
          transform: `scale(${scale * (isLarge ? 1.24 : 1.28)})`,
          background: `radial-gradient(circle, ${coreColor}4D 0%, ${coreColor}16 52%, transparent 74%)`,
          filter: isLarge ? 'blur(16px)' : isMedium ? 'blur(8px)' : 'blur(5px)',
        }}
      />

      {/* Sculptural 3D satin crystal + metallic silver (#C4CDD0) + internal ∞ luminous core */}
      <div
        className={`relative w-full h-full transition-transform duration-1000 ease-in-out ${
          showCelebrationHalo ? 'animate-vita-celebrate-core' : ''
        }`}
        style={{
          transform: `scale(${scale})`,
        }}
      >
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full overflow-visible drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            {/* Satin frosted crystal sphere fill */}
            <radialGradient id={`crystalBody-${uid}`} cx="36%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="28%" stopColor="#C4CDD0" stopOpacity="0.20" />
              <stop offset="65%" stopColor="#162E27" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#091612" stopOpacity="0.96" />
            </radialGradient>

            {/* Metallic silver (#C4CDD0) sculpted outer bezel */}
            <linearGradient id={`metalRim-${uid}`} x1="16" y1="12" x2="104" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="26%" stopColor="#C4CDD0" stopOpacity="0.88" />
              <stop offset="52%" stopColor="#26343A" stopOpacity="0.92" />
              <stop offset="78%" stopColor="#C4CDD0" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.92" />
            </linearGradient>

            {/* Inner satin refraction crescent */}
            <linearGradient id={`satinHighlight-${uid}`} x1="28" y1="18" x2="88" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="45%" stopColor="#C4CDD0" stopOpacity="0.14" />
              <stop offset="100%" stopColor={coreColor} stopOpacity="0.38" />
            </linearGradient>

            {/* Internal luminous ∞ infinity flow gradient */}
            <linearGradient id={`infFlow-${uid}`} x1="24" y1="60" x2="96" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={coreColor} stopOpacity="0.95" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="100%" stopColor={coreColor} stopOpacity="0.95" />
            </linearGradient>

            {/* Internal ambient core glow */}
            <radialGradient id={`coreBloom-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="38%" stopColor={coreColor} stopOpacity="0.62" />
              <stop offset="100%" stopColor={coreColor} stopOpacity="0" />
            </radialGradient>

            <filter id={`vitaGlow-${uid}`} x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation={isLarge ? '2.8' : '2.2'} result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer crystal sphere base */}
          <circle cx="60" cy="60" r="54" fill={`url(#crystalBody-${uid})`} />

          {/* Internal soft ambient energy field */}
          <circle
            cx="60"
            cy="60"
            r="38"
            fill={`url(#coreBloom-${uid})`}
            opacity={isCelebrating ? 0.95 : 0.72}
            className="transition-opacity duration-500"
          />

          {/* Subtle frosted inner orbit ring */}
          <circle
            cx="60"
            cy="60"
            r="44"
            stroke="#C4CDD0"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />

          {/* Metallic/crystal infinity flow casing (coherent with 3D logo) */}
          <path
            d="M42 46C33.5 46 27 52.2 27 60C27 67.8 33.5 74 42 74C52.5 74 56.5 60 60 60C63.5 60 67.5 46 78 46C86.5 46 93 52.2 93 60C93 67.8 86.5 74 78 74C67.5 74 63.5 60 60 60C56.5 60 52.5 46 42 46Z"
            stroke="#C4CDD0"
            strokeOpacity="0.55"
            strokeWidth={isLarge ? '7.5' : '9'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Dynamic luminous ∞ energy ribbon */}
          <path
            d="M42 46C33.5 46 27 52.2 27 60C27 67.8 33.5 74 42 74C52.5 74 56.5 60 60 60C63.5 60 67.5 46 78 46C86.5 46 93 52.2 93 60C93 67.8 86.5 74 78 74C67.5 74 63.5 60 60 60C56.5 60 52.5 46 42 46Z"
            stroke={`url(#infFlow-${uid})`}
            strokeWidth={isLarge ? '3.6' : '4.5'}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#vitaGlow-${uid})`}
          />

          {/* Luminous center nexus */}
          <circle cx="60" cy="60" r={isLarge ? '3.8' : '4.5'} fill="#FFFFFF" />

          {/* Satin glass top-left specular crescent */}
          <path
            d="M27 36C35 23 50 16 66 17.5"
            stroke={`url(#satinHighlight-${uid})`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Bottom-right subtle metallic reflection */}
          <path
            d="M92 84C84 95 70 102 55 101"
            stroke={coreColor}
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Precision metallic silver (#C4CDD0) outer rim */}
          <circle
            cx="60"
            cy="60"
            r="54"
            stroke={`url(#metalRim-${uid})`}
            strokeWidth={isLarge ? '2.6' : '3.6'}
          />
        </svg>
      </div>
    </div>
  );
}
