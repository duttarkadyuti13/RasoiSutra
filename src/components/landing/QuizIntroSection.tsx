import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button, SectionHeading } from '../ui/primitives';
import { IndianCuisineMarquee } from './IndianCuisineMarquee';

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

          <div className="lg:col-span-7">
            <IndianCuisineMarquee />
          </div>
        </div>
      </div>
    </section>
  );
}
