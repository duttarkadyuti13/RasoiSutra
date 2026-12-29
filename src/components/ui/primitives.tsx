import React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'goldOutline' | 'goldOutlineLight' | 'forest' | 'text';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'gold', size = 'md', type = 'button', ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
      gold: 'rs-cta-gold',
      goldOutline: 'rs-cta-gold-outline',
      goldOutlineLight: 'rs-cta-gold-outline-light',
      forest:
        'bg-[#2D5A4C] text-[#FAF8F4] border border-[#244A3E] font-semibold hover:bg-[#244A3E] transition-colors',
      text: 'bg-transparent text-[#241E1C] font-medium hover:text-[#2D5A4C] underline-offset-4 hover:underline px-0 py-0',
    };

    const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
      sm: 'px-3.5 py-2 text-xs rounded-[9px] min-h-[36px]',
      md: 'px-5 py-2.5 text-sm rounded-[10px] min-h-[42px]',
      lg: 'px-7 py-3.5 text-sm rounded-[11px] min-h-[48px]',
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
          variants[variant],
          variant !== 'text' && sizes[size],
          className
        )}
        {...props}
      />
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
      'w-full rounded-[10px] border border-[rgba(36,30,28,0.18)] bg-white px-3.5 py-2.5 text-sm text-[#241E1C] placeholder:text-[#786E68] transition-colors hover:border-[rgba(36,30,28,0.3)] focus:border-[#C48B1F] focus:outline-none min-h-[42px]',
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
      'w-full rounded-[10px] border border-[rgba(36,30,28,0.18)] bg-white px-3.5 py-2.5 text-sm text-[#241E1C] transition-colors hover:border-[rgba(36,30,28,0.3)] focus:border-[#C48B1F] focus:outline-none min-h-[42px]',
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
      'w-full rounded-[10px] border border-[rgba(36,30,28,0.18)] bg-white px-3.5 py-2.5 text-sm text-[#241E1C] placeholder:text-[#786E68] transition-colors hover:border-[rgba(36,30,28,0.3)] focus:border-[#C48B1F] focus:outline-none',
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
            'text-sm font-semibold tracking-wide mb-3',
            dark ? 'text-[#F2B749]' : 'text-[#2D5A4C]'
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.15]',
          dark ? 'text-[#FAF8F4]' : 'text-[#241E1C]'
        )}
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-[1.65]',
            dark ? 'text-[#E3DDD5]' : 'text-[#5A524C]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
