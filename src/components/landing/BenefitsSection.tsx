import React from 'react';
import { SectionHeading } from '../ui/primitives';

const BENEFITS = [
  {
    audience: 'For Students & Solo Cooks',
    title: 'Cook confidently with a small pantry',
    detail:
      'Turn everyday staples like potatoes, rice, dal, and basic spices into comforting meals without buying specialty ingredients for a single recipe.',
  },
  {
    audience: 'For Working Professionals',
    title: 'Decide dinner in minutes',
    detail:
      'Filter by realistic weeknight durations so you can step into the kitchen knowing you have both the time and the ingredients ready.',
  },
  {
    audience: 'For Couples & Families',
    title: 'Reduce forgotten produce',
    detail:
      'Keep shared awareness of vegetables and herbs that need to be used soon, plan meals across the week, and add only what is genuinely missing.',
  },
];

export function BenefitsSection() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <SectionHeading
          kicker="Built Around Real Households"
          title="Practical benefits without invented numbers or hype."
          description="Testimonials, usage metrics, and pricing will be published only once verified with real households. Here is the everyday value RasoiSutra is designed to deliver."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {BENEFITS.map((item) => (
            <div
              key={item.title}
              data-scroll-card
              className="rs-card rs-card-interactive p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-[13px] font-semibold tracking-[0.02em] text-[#E07A3F] mb-2">
                  {item.audience}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#241E1C] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#5A524C]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
