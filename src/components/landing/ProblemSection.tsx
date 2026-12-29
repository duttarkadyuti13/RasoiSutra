import React from 'react';
import { SectionHeading } from '../ui/primitives';

const PROBLEMS = [
  {
    index: '01',
    title: 'Not knowing what to cook today',
    detail: 'Opening the fridge and pantry only to stare at familiar vegetables without a clear meal idea.',
  },
  {
    index: '02',
    title: 'Too much time searching recipes',
    detail: 'Scrolling past long blogs and missing ingredients when dinner needs to be on the table quickly.',
  },
  {
    index: '03',
    title: 'Recipes that miss your taste',
    detail: 'Finding dishes that ignore your regional cuisine roots, spice comfort, or disliked ingredients.',
  },
  {
    index: '04',
    title: 'Limited time on busy days',
    detail: 'Needing genuinely practical 20-to-30-minute meals for worknights, lectures, or family evenings.',
  },
  {
    index: '05',
    title: 'Forgetting what is already stocked',
    detail: 'Buying duplicate lentils, tomatoes, or spices simply because there is no clear pantry view.',
  },
  {
    index: '06',
    title: 'Letting good produce go unused',
    detail: 'Spinach, coriander, paneer, and ripe tomatoes quietly losing freshness before they get cooked.',
  },
];

export function ProblemSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          kicker="Everyday Kitchen Friction"
          title="Cooking gets tiring before the stove is even lit."
          description="RasoiSutra starts with the real decisions home cooks, students, and busy families face every single evening."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 border-t border-[rgba(36,30,28,0.12)] pt-10">
          {PROBLEMS.map((item) => (
            <div key={item.index} className="group">
              <p className="font-mono-nums text-xs font-medium text-[#E07A3F] mb-2.5">
                {item.index}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#241E1C] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A524C]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
