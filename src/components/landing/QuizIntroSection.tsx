import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { Button, SectionHeading } from '../ui/primitives';
import { SafeImage } from '../ui/SafeImage';

const PREVIEW_MEALS = [
  { label: 'Bengali', image: ASSETS.mealFishRice },
  { label: 'North Indian', image: ASSETS.recipePalakPaneer },
  { label: 'Chinese', image: ASSETS.mealNoodles },
  { label: 'Italian', image: ASSETS.mealPasta },
];

export function QuizIntroSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F4] border-b border-[rgba(36,30,28,0.08)]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="Interactive Onboarding"
              title="Discover Your Food Personality."
              description="Take a quick taste quiz and let RasoiSutra discover the cuisines that match your preferences. You stay in complete control — confirm our suggestions or pick your own top five cuisines."
            />
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/signup">
                <Button variant="gold" size="lg">
                  Discover My Food Personality
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-[#5A524C]">
              Grounded only in your flavour, ingredient, and cooking choices — never your name or location.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
            {PREVIEW_MEALS.map((meal, idx) => (
              <Link
                key={meal.label}
                to="/signup"
                data-parallax-col={idx % 2 === 0 ? 'odd' : 'even'}
                className="group relative overflow-hidden rounded-[16px] border border-[rgba(36,30,28,0.12)] aspect-[4/3] bg-white transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#C48B1F] active:scale-[0.97]"
              >
                <SafeImage
                  src={meal.image}
                  alt={`${meal.label} dish preview`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#241E1C]/85 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                  <p className="font-display text-lg font-semibold text-[#FAF8F4]">
                    {meal.label}
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2B749] text-[#241E1C] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
