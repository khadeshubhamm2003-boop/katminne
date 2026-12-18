import { Cpu } from 'lucide-react';
import { useState } from 'react';

interface EngineeringImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
}

export function EngineeringImage({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  priority = false,
  className = '',
  fallbackLabel,
}: EngineeringImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} w-full bg-[var(--km-bg-alt)] border border-[var(--km-border)] flex flex-col items-center justify-center gap-2 p-4 text-center ${className}`}
      >
        <Cpu className="w-6 h-6 text-[var(--km-accent)]" aria-hidden="true" />
        <span className="km-mono text-xs text-[var(--km-text-muted)]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[var(--km-bg-alt)] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300"
      />
    </div>
  );
}
