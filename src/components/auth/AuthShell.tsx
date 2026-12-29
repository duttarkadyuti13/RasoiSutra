import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../../data/assets';
import { BrandMark } from '../ui/BrandMark';
import { SafeImage } from '../ui/SafeImage';

export function AuthShell({
  title,
  subtitle,
  children,
  imageUrl = ASSETS.heroKitchen,
  imageAlt = 'Warm Indian kitchen counter with spices, rice, tomatoes, and fresh herbs',
  imageCaption = 'Your kitchen already knows more than you think.',
  imageSubcaption = 'Create a personal food profile grounded in the flavours, ingredients, and cooking time that fit your daily life.',
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageSubcaption?: string;
}) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F4] py-8 sm:py-12 px-5 sm:px-8 flex items-center">
      <div className="mx-auto w-full max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 rounded-[22px] overflow-hidden border border-[rgba(36,30,28,0.12)] bg-white shadow-[0_14px_40px_-20px_rgba(36,30,28,0.16)]">
        {/* Visual Editorial Panel */}
        <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-between overflow-hidden bg-[#2D5A4C] text-[#FAF8F4] p-9">
          <SafeImage
            src={imageUrl}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1E3B32] via-[#2D5A4C]/75 to-[#2D5A4C]/55"
          />

          <div className="relative z-10">
            <Link to="/" aria-label="Return to RasoiSutra home">
              <BrandMark inverted />
            </Link>
          </div>

          <div className="relative z-10 max-w-sm">
            <p className="font-display text-2xl sm:text-[1.75rem] font-semibold leading-[1.24] text-[#FAF8F4]">
              {imageCaption}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#E3DDD5]">
              {imageSubcaption}
            </p>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            <h1 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#241E1C] leading-tight">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#5A524C]">
              {subtitle}
            </p>
            <div className="mt-7">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
