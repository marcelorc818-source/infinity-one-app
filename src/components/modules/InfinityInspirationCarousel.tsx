import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { INSPIRATION_CARDS, resolveInspirationImage } from '../../data/inspirationCards';
import { AgeStage, InspirationCard, ModuleId } from '../../types/infinity';
import { ResilientImage } from '../ResilientImage';

interface InfinityInspirationCarouselProps {
  stage: AgeStage;
  onOpenModule: (moduleId: ModuleId) => void;
}

export function InfinityInspirationCarousel({
  stage,
  onOpenModule,
}: InfinityInspirationCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const feedbackTimeoutRef = useRef<number | null>(null);

  const total = INSPIRATION_CARDS.length;

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current) {
        window.clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  // Sync activeIndex accurately on native touch swipe or mouse wheel scroll (zero auto-advance)
  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollLeft = container.scrollLeft;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl) return;
      const dist = Math.abs(cardEl.offsetLeft - container.offsetLeft - scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const container = scrollRef.current;
      const clamped = Math.max(0, Math.min(total - 1, index));
      const targetCard = cardRefs.current[clamped];
      if (!container || !targetCard) return;

      const reducedMotion =
        document.documentElement.classList.contains('reduce-motion') ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      container.scrollTo({
        left: Math.max(0, targetCard.offsetLeft - container.offsetLeft),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [total]
  );

  const showNotice = (msg: string) => {
    setShareFeedback(msg);
    if (feedbackTimeoutRef.current) {
      window.clearTimeout(feedbackTimeoutRef.current);
    }
    feedbackTimeoutRef.current = window.setTimeout(() => {
      setShareFeedback(null);
    }, 2600);
  };

  const handleShare = async (card: InspirationCard) => {
    const shareText = `“${card.quote}” — ${card.divisionName} · INFINITY ONE (One body. One life.)`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'INFINITY ONE · Infinity Inspiration',
          text: shareText,
        });
        showNotice('Frase compartida');
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(shareText);
        showNotice('Frase copiada para compartir');
        return;
      }
    } catch {
      // Fallback below
    }

    try {
      const area = document.createElement('textarea');
      area.value = shareText;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.focus();
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      showNotice('Frase copiada para compartir');
    } catch {
      showNotice('Selecciona el texto para copiarlo');
    }
  };

  return (
    <section aria-label="Infinity Inspiration" className="space-y-3.5">
      {/* Header + Navigation Arrows */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#35C8C1]">Infinity Inspiration</p>
          <h2 className="font-[Montserrat] text-lg sm:text-xl font-bold text-white">
            Ideas que acompañan tu ritmo
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-sm font-medium text-[#C4CDD0] tabular-nums mr-1">
            {activeIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Tarjeta anterior de Infinity Inspiration"
            className="min-w-[48px] min-h-[48px] rounded-full surface-card hover:bg-[#26343A] disabled:opacity-35 disabled:hover:bg-[#162E27] text-white inline-flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === total - 1}
            aria-label="Siguiente tarjeta de Infinity Inspiration"
            className="min-w-[48px] min-h-[48px] rounded-full surface-card hover:bg-[#26343A] disabled:opacity-35 disabled:hover:bg-[#162E27] text-white inline-flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Multi-Card Swipeable Track (peeking next card, zero auto-advance) */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Frases editoriales de Infinity One"
        className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0"
      >
        {INSPIRATION_CARDS.map((card, idx) => {
          const imageSrc = resolveInspirationImage(card, stage);
          const isActive = idx === activeIndex;
          return (
            <article
              key={card.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`relative flex-none w-[86%] sm:w-[74%] lg:w-[58%] h-[272px] sm:h-[296px] snap-start rounded-3xl surface-card overflow-hidden flex flex-col justify-between transition-opacity duration-300 ${
                isActive ? 'opacity-100' : 'opacity-90 hover:opacity-100'
              }`}
            >
              {/* Full-bleed realistic background photograph */}
              <div className="absolute inset-0">
                <ResilientImage
                  src={imageSrc}
                  alt={card.imageAlt}
                  fallbackTitle={card.divisionName}
                  className="w-full h-full object-cover object-center"
                />
                {/* Protective dark overlay scrim for crisp white typography */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#10251F]/96 via-[#10251F]/70 to-[#10251F]/30"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#10251F]/80 via-[#10251F]/35 to-transparent"
                />
              </div>

              {/* Top row: quiet division link + share button */}
              <div className="relative z-10 px-5 sm:px-7 pt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModule(card.division)}
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold hover:underline underline-offset-4 transition-colors"
                  style={{ color: card.accent }}
                >
                  <span>{card.divisionName}</span>
                  <span aria-hidden="true" className="text-[#C4CDD0]/70">
                    ·
                  </span>
                  <span className="text-[#C4CDD0] font-normal">Editorial</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShare(card)}
                  aria-label={`Compartir frase: ${card.quote}`}
                  className="min-h-[48px] px-4 rounded-full bg-[#10251F]/82 hover:bg-[#162E27] border border-white/15 text-sm font-medium text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <Share2 className="w-4 h-4 text-[#C4CDD0]" aria-hidden="true" />
                  <span>Compartir</span>
                </button>
              </div>

              {/* Bottom row: crisp white motivational quote + brief editorial reflection */}
              <div className="relative z-10 px-5 sm:px-7 pb-6 pt-6 space-y-2 max-w-xl">
                <blockquote className="font-[Montserrat] text-xl sm:text-2xl font-bold text-white leading-snug tracking-[-0.01em] [text-wrap:balance]">
                  “{card.quote}”
                </blockquote>
                <p className="text-sm sm:text-base text-[#C4CDD0] leading-relaxed">
                  {card.reflection}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Page indicators + calm share confirmation */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label="Seleccionar tarjeta de inspiración"
        >
          {INSPIRATION_CARDS.map((card, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Ir a frase ${idx + 1} de ${total}`}
                onClick={() => scrollToIndex(idx)}
                className="min-h-[36px] py-3 px-0.5 flex items-center justify-center"
              >
                <span
                  className="block h-1.5 rounded-full transition-all duration-200"
                  style={{
                    width: active ? 24 : 8,
                    backgroundColor: active ? card.accent : 'rgba(196, 205, 208, 0.28)',
                  }}
                />
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="min-h-[24px] flex items-center">
          {shareFeedback ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B9F58F]">
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>{shareFeedback}</span>
            </span>
          ) : (
            <span className="text-sm text-[#C4CDD0]/85">Desliza para explorar las {total} frases</span>
          )}
        </div>
      </div>
    </section>
  );
}
