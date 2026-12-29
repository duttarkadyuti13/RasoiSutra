import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import { cn } from '../../lib/utils';

export function SafeImage({
  src,
  alt,
  className,
  fallbackColor = '#2D5A4C',
  fallbackAccent = '#F2B749',
  fallbackTitle,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackColor?: string;
  fallbackAccent?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative flex flex-col justify-between overflow-hidden p-5 select-none',
          className
        )}
        style={{
          background: `linear-gradient(145deg, ${fallbackColor} 0%, #241E1C 130%)`,
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute -right-6 -bottom-6 h-36 w-36 opacity-20"
          fill="none"
        >
          <circle cx="60" cy="60" r="46" stroke={fallbackAccent} strokeWidth="2" />
          <circle cx="60" cy="60" r="30" stroke={fallbackAccent} strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M25 60H95M60 25V95" stroke={fallbackAccent} strokeWidth="1.5" />
        </svg>
        <span
          className="inline-flex h-8 w-8 items-center justify-center rounded-full"
          style={{ backgroundColor: 'rgba(250,248,244,0.14)', color: fallbackAccent }}
        >
          <Utensils className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="relative z-10 font-display text-lg font-medium leading-snug text-[#FAF8F4]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('object-cover', className)}
    />
  );
}
