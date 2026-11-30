interface InfinityLogo3DProps {
  accentColor: string;
  onClick?: () => void;
}

export function InfinityLogo3D({ accentColor, onClick }: InfinityLogo3DProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Símbolo Infinity One interactivo, cambia el enfoque"
      className="group relative flex items-center justify-center w-64 h-36 sm:w-72 sm:h-40 mx-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9F58F] rounded-3xl transition-transform duration-300 active:scale-[0.98]"
    >
      {/* Dynamic luminous aura responding to active pillar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-35 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`,
        }}
      />

      {/* Sculptural metallic + crystal infinity SVG */}
      <svg
        viewBox="0 0 280 130"
        className="relative w-full h-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          {/* Metallic brushed platinum / crystal gradient */}
          <linearGradient id="metalShell" x1="20" y1="15" x2="260" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4F8F9" stopOpacity="0.95" />
            <stop offset="32%" stopColor="#C4CDD0" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#26343A" stopOpacity="0.95" />
            <stop offset="78%" stopColor="#C4CDD0" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
          </linearGradient>

          {/* Dynamic luminous inner ribbon */}
          <linearGradient id="luminousRibbon" x1="35" y1="65" x2="245" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.92" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.92" />
          </linearGradient>

          {/* Glass specular top highlight */}
          <linearGradient id="glassSpecular" x1="140" y1="22" x2="140" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.45" />
          </linearGradient>

          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="45%" stopColor={accentColor} stopOpacity="0.85" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>

          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle dark bevel shadow path for 3D depth */}
        <path
          d="M84 31C61 31 44 46 44 65C44 84 61 99 84 99C113 99 128 65 140 65C152 65 167 31 196 31C219 31 236 46 236 65C236 84 219 99 196 99C167 99 152 65 140 65C128 65 113 31 84 31Z"
          stroke="#07120F"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(0, 4)"
          opacity="0.65"
        />

        {/* Sculptural metallic outer shell */}
        <path
          d="M84 31C61 31 44 46 44 65C44 84 61 99 84 99C113 99 128 65 140 65C152 65 167 31 196 31C219 31 236 46 236 65C236 84 219 99 196 99C167 99 152 65 140 65C128 65 113 31 84 31Z"
          stroke="url(#metalShell)"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Luminous dynamic energy channel inside crystal shell */}
        <path
          d="M84 31C61 31 44 46 44 65C44 84 61 99 84 99C113 99 128 65 140 65C152 65 167 31 196 31C219 31 236 46 236 65C236 84 219 99 196 99C167 99 152 65 140 65C128 65 113 31 84 31Z"
          stroke="url(#luminousRibbon)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#softGlow)"
          className="transition-all duration-700"
        />

        {/* Crisp glass specular ridge */}
        <path
          d="M84 27C60 27 42 42 41 62M196 27C218 27 235 41 238 60"
          stroke="url(#glassSpecular)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Radiant central nexus core */}
        <circle
          cx="140"
          cy="65"
          r="20"
          fill="url(#coreGlow)"
          className="transition-all duration-700"
        />
        <circle
          cx="140"
          cy="65"
          r="5.5"
          fill="#FFFFFF"
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </svg>
    </button>
  );
}
