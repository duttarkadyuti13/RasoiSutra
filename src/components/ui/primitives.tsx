import React, { useState } from 'react';
import { cn } from '../../lib/utils';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'goldOutline' | 'goldOutlineLight' | 'forest' | 'text';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'gold', size = 'md', type = 'button', onClick, children, ...props }, ref) => {
    const [ripples, setRipples] = useState<Ripple[]>([]);

    const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
      gold: 'rs-cta-gold',
      goldOutline: 'rs-cta-gold-outline',
      goldOutlineLight: 'rs-cta-gold-outline-light',
      forest:
        'bg-[#2D5A4C] text-[#FAF8F4] border border-[#244A3E] font-semibold hover:bg-[#244A3E] active:scale-[0.96] transition-all duration-150',
      text: 'bg-transparent text-[#241E1C] font-medium hover:text-[#2D5A4C] active:scale-[0.97] underline-offset-4 hover:underline px-0 py-0 transition-transform',
    };

    const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
      sm: 'px-4 py-2 text-[13px] rounded-[8px] min-h-[40px]',
      md: 'px-6 py-2 text-sm rounded-[8px] min-h-[44px]',
      lg: 'px-8 py-4 text-[15px] rounded-[10px] min-h-[52px]',
    };

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (variant !== 'text') {
        const rect = e.currentTarget.getBoundingClientRect();
        const sizePx = Math.max(rect.width, rect.height);
        const id = Date.now() + Math.random();
        const x = e.clientX === 0 && e.clientY === 0 ? rect.width / 2 - sizePx / 2 : e.clientX - rect.left - sizePx / 2;
        const y = e.clientX === 0 && e.clientY === 0 ? rect.height / 2 - sizePx / 2 : e.clientY - rect.top - sizePx / 2;
        setRipples((prev) => [...prev.slice(-2), { id, x, y, size: sizePx }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 560);
      }
      onClick?.(e);
    };

    const rippleColor =
      variant === 'gold' || variant === 'goldOutline'
        ? 'rgba(36, 30, 28, 0.22)'
        : 'rgba(250, 248, 244, 0.36)';

    return (
      <button
        ref={ref}
        type={type}
        onClick={handleClick}
        className={cn(
          'relative overflow-hidden inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
          variants[variant],
          variant !== 'text' && sizes[size],
          className
        )}
        {...props}
      >
        {children}
        {ripples.map((r) => (
          <span
            key={r.id}
            aria-hidden="true"
            className="rs-ripple"
            style={{
              left: r.x,
              top: r.y,
              width: r.size,
              height: r.size,
              backgroundColor: rippleColor,
            }}
          />
        ))}
      </button>
    );
  }
);
Button.displayName = 'Button';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'w-full rounded-[8px] border border-[rgba(36,30,28,0.18)] bg-white px-4 py-2 text-sm text-[#241E1C] placeholder:text-[#6E655F] transition-colors hover:border-[rgba(36,30,28,0.32)] focus:border-[#C48B1F] focus:outline-none min-h-[44px]',
      className
    )}
    {...props}
  />
));
Input.displayName = 'Input';

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      'w-full rounded-[8px] border border-[rgba(36,30,28,0.18)] bg-white px-4 py-2 text-sm text-[#241E1C] transition-colors hover:border-[rgba(36,30,28,0.32)] focus:border-[#C48B1F] focus:outline-none min-h-[44px]',
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = 'Select';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'w-full rounded-[8px] border border-[rgba(36,30,28,0.18)] bg-white px-4 py-2 text-sm text-[#241E1C] placeholder:text-[#6E655F] transition-colors hover:border-[rgba(36,30,28,0.32)] focus:border-[#C48B1F] focus:outline-none',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  dark = false,
}: {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center'
      )}
    >
      {kicker && (
        <p
          className={cn(
            'text-[13px] font-semibold tracking-[0.04em] mb-4',
            dark ? 'text-[#F2B749]' : 'text-[#2D5A4C]'
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold tracking-[-0.025em] leading-[1.14]',
          dark ? 'text-[#FAF8F4]' : 'text-[#241E1C]'
        )}
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base sm:text-[17px] leading-[1.7] max-w-[62ch]',
            align === 'center' && 'mx-auto',
            dark ? 'text-[#E3DDD5]' : 'text-[#5A524C]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
