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
    <section className="py-20 sm:py-24 bg-[#FEF8E8] border-b border-[rgba(196,139,31,0.22)]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="Interactive Onboarding"
              title="Discover Your Food Personality."
              description="Take a quick taste quiz and let RasoiSutra discover the cuisines that match your preferences. You stay in complete control — confirm our suggestions or pick your own top five cuisines."
            />
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link to="/signup">
                <Button variant="gold" size="lg">
                  Discover My Food Personality
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-xs text-[#6B4E13]">
              Grounded only in your flavour, ingredient, and cooking choices — never your name or location.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {PREVIEW_MEALS.map((meal) => (
              <div
                key={meal.label}
                className="relative overflow-hidden rounded-[16px] border border-[rgba(36,30,28,0.12)] aspect-[4/3] bg-white shadow-sm"
              >
                <SafeImage
                  src={meal.image}
                  alt={`${meal.label} dish preview`}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#241E1C]/80 to-transparent"
                />
                <p className="absolute bottom-3 left-3.5 font-display text-lg font-medium text-[#FAF8F4]">
                  {meal.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
