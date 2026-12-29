import React from 'react';
import { cn } from '../../lib/utils';

export function BrandMark({
  className,
  showIcon = true,
  inverted = false,
}: {
  className?: string;
  showIcon?: boolean;
  inverted?: boolean;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none',
        className
      )}
    >
      {showIcon && (
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle
            cx="14"
            cy="14"
            r="13"
            fill={inverted ? '#F2B749' : '#2D5A4C'}
          />
          <path
            d="M8.5 14.5C8.5 17.8137 10.9624 20.5 14 20.5C17.0376 20.5 19.5 17.8137 19.5 14.5H8.5Z"
            fill={inverted ? '#241E1C' : '#F2B749'}
          />
          <path
            d="M11.5 11.5C11.5 10 12.6 9.5 12.6 8.2M14.8 11.5C14.8 10 15.9 9.5 15.9 8.2"
            stroke={inverted ? '#241E1C' : '#FAF8F4'}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M7.5 14.5H20.5"
            stroke={inverted ? '#241E1C' : '#F2B749'}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span
        className={cn(
          'font-display text-[1.2rem] font-semibold tracking-[-0.02em] leading-none',
          inverted ? 'text-[#FAF8F4]' : 'text-[#241E1C]'
        )}
      >
        RasoiSutra
      </span>
    </span>
  );
}
