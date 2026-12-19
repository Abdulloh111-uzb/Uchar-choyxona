import { useState } from 'react';
import { cn } from '../lib/utils';

interface Props {
  srcs: string[];
  alt: string;
  className?: string;
  emoji?: string;
  eager?: boolean;
}

/** Tries each source in order; falls back to a branded gradient tile if none load. */
export default function Img({ srcs, alt, className, emoji = '🍽️', eager }: Props) {
  const [i, setI] = useState(0);
  if (i >= srcs.length) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'grid place-items-center bg-gradient-to-br from-brand/90 via-brand/70 to-accent/80 text-5xl',
          className,
        )}
      >
        <span aria-hidden>{emoji}</span>
      </div>
    );
  }
  return (
    <img
      src={srcs[i]}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setI((n) => n + 1)}
      className={cn('object-cover', className)}
    />
  );
}
