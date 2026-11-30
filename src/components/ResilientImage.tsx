import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState(src);
  const [isFading, setIsFading] = useState(false);

  // Smooth fade transition whenever stage-personalized src changes dynamically
  useEffect(() => {
    setHasError(false);
    if (src === loadedSrc) return;

    setIsFading(true);
    const timeout = window.setTimeout(() => {
      setLoadedSrc(src);
      setIsFading(false);
    }, 180);

    return () => window.clearTimeout(timeout);
  }, [src, loadedSrc]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#162E27] via-[#26343A] to-[#10251F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-8 h-8 text-[#35C8C1] mb-2" aria-hidden="true" />
        {fallbackTitle && (
          <p className="font-[Montserrat] text-base font-bold text-white">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={loadedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`transition-opacity duration-500 ease-out ${
        isFading ? 'opacity-25' : 'opacity-100'
      } ${className}`}
    />
  );
}
