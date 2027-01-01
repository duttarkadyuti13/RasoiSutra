import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import { SectionHeading } from '../ui/primitives';

const STEPS = [
  {
    step: 'Step 1',
    title: 'Create your account',
    description: 'Start with basic details so your pantry, tastes, and kitchen history stay saved.',
  },
  {
    step: 'Step 2',
    title: 'Discover your food personality',
    description: 'Take a short, visual taste quiz exploring flavours, spice comfort, and favourite meals.',
  },
  {
    step: 'Step 3',
    title: 'Set your cuisine preferences',
    description: 'Confirm RasoiSutra’s predicted cuisines or choose up to five favourites yourself.',
  },
  {
    step: 'Step 4',
    title: 'Open your kitchen dashboard',
    description: 'Track stocked ingredients, use-soon items, and meal ideas personalised to you.',
  },
  {
    step: 'Step 5',
    title: 'Discover recipes & cook',
    description: 'Follow clear steps, swap substitutions, and add missing ingredients to your shopping list.',
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <SectionHeading
          kicker="How It Works"
          title="From sign-up to personalised cooking in five clear steps."
          align="center"
        />

        <div className="relative mt-16">
          {/* Background track & scroll-drawn progress line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-10 right-10 top-6 h-[2px] bg-[rgba(36,30,28,0.12)]"
          />
          <div
            data-scroll-rail
            aria-hidden="true"
            className="hidden lg:block absolute left-10 right-10 top-6 h-[2px] origin-left bg-[#2D5A4C]"
          />

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {STEPS.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-pressed={isActive}
                  className="group relative flex flex-col text-left cursor-pointer rounded-[16px] p-4 -m-4 transition-colors duration-200 hover:bg-[#F4EFE7]/60 active:scale-[0.98]"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span
                      className={cn(
                        'relative z-10 flex h-12 w-12 items-center justify-center rounded-full font-mono-nums text-sm font-semibold shrink-0 transition-all duration-200 group-active:scale-90',
                        isActive
                          ? 'bg-[#2D5A4C] text-[#FAF8F4] ring-4 ring-[#F2B749]/40 scale-105'
                          : 'bg-[#F2B749] text-[#241E1C] group-hover:scale-105'
                      )}
                    >
                      {idx + 1}
                    </span>
                  </div>
                  <p className="text-[13px] font-semibold text-[#2D5A4C] mb-2">
                    {item.step}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#241E1C] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#5A524C]">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
