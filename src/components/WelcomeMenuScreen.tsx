import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { getAtmosphericImagesForStage } from '../data/stageMedia';
import { AgeStage, WelcomePillar } from '../types/infinity';
import { InfinityLogo3D } from './InfinityLogo3D';

interface WelcomeMenuScreenProps {
  stage: AgeStage;
  onStartOnboarding: () => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onExploreGuest: () => void;
}

const PILLAR_CONFIG: {
  id: WelcomePillar;
  label: string;
  color: string;
  microNote: string;
}[] = [
  {
    id: 'movimiento',
    label: 'Movimiento',
    color: '#B9F58F',
    microNote: 'Fuerza funcional y movilidad que protegen tu autonomía.',
  },
  {
    id: 'nutricion',
    label: 'Nutrición',
    color: '#F4BA68',
    microNote: 'Comida real de Latinoamérica y energía estable sin contar calorías.',
  },
  {
    id: 'longevidad',
    label: 'Longevidad',
    color: '#35C8C1',
    microNote: 'Descanso profundo, ciencia aplicable y calma con VITA.',
  },
];

const FULL_HEADLINE = 'Tu mejor etapa empieza ahora.';

export function WelcomeMenuScreen({
  stage,
  onStartOnboarding,
  onOpenRegister,
  onOpenLogin,
  onExploreGuest,
}: WelcomeMenuScreenProps) {
  const atmosphericPhotos = useMemo(() => getAtmosphericImagesForStage(stage), [stage]);
  const [activeBgIndex, setActiveBgIndex] = useState(0);
  const [activePillar, setActivePillar] = useState<WelcomePillar>('movimiento');
  const [typedLength, setTypedLength] = useState(0);

  // Reset rotation smoothly whenever the selected stage changes
  useEffect(() => {
    setActiveBgIndex(0);
  }, [stage]);

  // Smooth 5-second crossfade for atmospheric monochrome photos
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveBgIndex((prev) => (prev + 1) % atmosphericPhotos.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [atmosphericPhotos.length]);

  // Subtle typewriter headline effect
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedLength(FULL_HEADLINE.length);
      return;
    }

    if (typedLength >= FULL_HEADLINE.length) return;
    const timeout = window.setTimeout(() => {
      setTypedLength((prev) => prev + 1);
    }, 46);
    return () => window.clearTimeout(timeout);
  }, [typedLength]);

  const currentPillar =
    PILLAR_CONFIG.find((item) => item.id === activePillar) ?? PILLAR_CONFIG[0];

  const handleCyclePillar = () => {
    const currentIndex = PILLAR_CONFIG.findIndex((p) => p.id === activePillar);
    const next = PILLAR_CONFIG[(currentIndex + 1) % PILLAR_CONFIG.length];
    setActivePillar(next.id);
  };

  return (
    <main className="relative min-h-screen w-full bg-[#10251F] text-[#F2F7F5] overflow-hidden flex flex-col justify-between pt-safe pb-safe">
      {/* Live atmospheric crossfade background (B&W tinted to #10251F at 12% opacity + protective vignette) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        {atmosphericPhotos.map((photo, idx) => (
          <img
            key={`${stage ?? 'diverse'}-${photo.src}-${idx}`}
            src={photo.src}
            alt=""
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 transition-opacity duration-[1600ms] ease-in-out ${
              idx === activeBgIndex ? 'opacity-[0.12]' : 'opacity-0'
            }`}
          />
        ))}
        {/* Deep Forest tint layer */}
        <div className="absolute inset-0 bg-[#10251F]/45 mix-blend-color" />
        {/* Protective dark radial & vertical vignette for crisp WCAG contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 35%, rgba(16,37,31,0.28) 0%, rgba(16,37,31,0.82) 72%, rgba(16,37,31,0.97) 100%)',
          }}
        />
        {/* Subtle reactive ambient aura matching active pillar */}
        <div
          className="absolute top-12 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full blur-[120px] opacity-20 transition-colors duration-700"
          style={{ backgroundColor: currentPillar.color }}
        />
      </div>

      {/* Top subtle wordmark */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-6 sm:pt-8 flex items-center justify-center">
        <span className="font-[Montserrat] text-sm sm:text-base font-bold tracking-[0.26em] uppercase text-[#C4CDD0]">
          INFINITY ONE
        </span>
      </header>

      {/* Center hero composition */}
      <section className="relative z-10 w-full max-w-2xl mx-auto px-6 py-6 sm:py-8 flex flex-col items-center text-center">
        {/* Interactive 3D metallic/crystal Infinity symbol */}
        <InfinityLogo3D accentColor={currentPillar.color} onClick={handleCyclePillar} />

        {/* 3 Interactive Pillar Pills */}
        <div
          role="tablist"
          aria-label="Pilares de Infinity One"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-2 mb-4"
        >
          {PILLAR_CONFIG.map((pill) => {
            const isActive = pill.id === activePillar;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePillar(pill.id)}
                className="min-h-[48px] px-5 rounded-full text-base font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F58F]"
                style={{
                  backgroundColor: isActive ? `${pill.color}20` : 'rgba(22, 46, 39, 0.78)',
                  border: `1px solid ${isActive ? pill.color : 'rgba(255, 255, 255, 0.08)'}`,
                  color: isActive ? pill.color : '#C4CDD0',
                  boxShadow: isActive ? `0 0 22px ${pill.color}24` : 'none',
                }}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic concise descriptor for active pillar */}
        <p className="text-base text-[#C4CDD0] min-h-[26px] mb-6 transition-opacity duration-300 max-w-lg">
          {currentPillar.microNote}
        </p>

        {/* Typewriter Headline with thin vertical cursor in #B9F58F */}
        <h1 className="font-[Montserrat] text-[30px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.02em] leading-[1.15] text-white mb-4 max-w-xl [text-wrap:balance] min-h-[70px] sm:min-h-[96px] flex items-center justify-center">
          <span>
            {FULL_HEADLINE.slice(0, typedLength)}
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[0.95em] bg-[#B9F58F] ml-1 align-middle animate-cursor"
            />
          </span>
        </h1>

        {/* Exact Subtitle */}
        <p className="text-base sm:text-lg leading-relaxed text-[#C4CDD0] max-w-xl mb-9">
          No se trata de tener menos años, sino de tener más vida. Entrena mejor, come mejor y vive
          mejor.
        </p>

        {/* Enhanced Action Stack */}
        <div className="w-full max-w-sm flex flex-col items-center gap-4">
          {/* Primary CTA with subtle separated outer ring */}
          <button
            type="button"
            onClick={onStartOnboarding}
            className="w-full min-h-[54px] px-7 rounded-full bg-[#B9F58F] hover:bg-[#c8f9a6] text-[#10251F] font-[Montserrat] font-bold text-base flex items-center justify-center gap-2.5 ring-1 ring-[#B9F58F]/40 ring-offset-4 ring-offset-[#10251F] shadow-[0_10px_30px_rgba(185,245,143,0.22)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9F58F]"
          >
            <span>Empieza acá</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Secondary CTA: Metallic silver border #C4CDD0 at 40% */}
          <button
            type="button"
            onClick={onOpenRegister}
            className="w-full min-h-[50px] px-7 rounded-full bg-[#162E27]/75 hover:bg-[#26343A] border border-[#C4CDD0]/40 text-white font-[Montserrat] font-semibold text-base flex items-center justify-center transition-colors duration-150 active:scale-[0.98]"
          >
            Regístrate
          </button>

          {/* Subtle Turquoise pill CTA centered above Login link */}
          <button
            type="button"
            onClick={onExploreGuest}
            className="min-h-[48px] px-6 rounded-full bg-[#162E27]/65 hover:bg-[#162E27] border border-[#35C8C1]/45 text-[#35C8C1] font-medium text-base inline-flex items-center justify-center gap-2 transition-colors duration-150 active:scale-[0.98] mt-1"
          >
            <Compass className="w-5 h-5" aria-hidden="true" />
            <span>Explorar sin registro</span>
          </button>

          {/* Login link */}
          <button
            type="button"
            onClick={onOpenLogin}
            className="min-h-[48px] px-4 text-base text-[#C4CDD0] hover:text-white transition-colors"
          >
            ¿Ya tienes cuenta?{' '}
            <span className="text-white font-semibold underline decoration-[#35C8C1]/60 underline-offset-4">
              Inicia sesión
            </span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-6 pt-3 text-center">
        <p className="text-sm sm:text-base text-[#C4CDD0]/80 tracking-wide">
          One body. One life. · La edad no define tus límites.
        </p>
      </footer>
    </main>
  );
}
