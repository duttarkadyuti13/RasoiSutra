import React from 'react';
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
  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          kicker="How It Works"
          title="From sign-up to personalised cooking in five clear steps."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {STEPS.map((item, idx) => (
            <div key={item.step} className="relative flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2B749] font-mono-nums text-sm font-semibold text-[#241E1C] shrink-0">
                  {idx + 1}
                </span>
                {idx < STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block h-[1px] flex-1 bg-[rgba(36,30,28,0.16)]"
                  />
                )}
              </div>
              <p className="text-xs font-semibold text-[#2D5A4C] mb-1">
                {item.step}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#241E1C] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A524C]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
