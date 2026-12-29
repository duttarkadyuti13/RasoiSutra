import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/primitives';

export function FinalCtaSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#2D5A4C] text-[#FAF8F4] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 30%, rgba(242,183,73,0.14) 0%, transparent 45%), radial-gradient(circle at 86% 78%, rgba(224,122,63,0.16) 0%, transparent 45%)',
        }}
      />
      <div className="relative mx-auto max-w-[820px] px-5 sm:px-8 text-center">
        <h2
          className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.12] text-[#FAF8F4]"
          style={{ textWrap: 'balance' }}
        >
          Make Every Ingredient Count.
        </h2>
        <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-[#E3DDD5]">
          Bring your ingredients, preferences and cooking ideas together with RasoiSutra.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link to="/discover">
            <Button variant="gold" size="lg">
              Start Exploring
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
          <Link to="/pantry">
            <Button variant="goldOutlineLight" size="lg">
              Explore My Pantry
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
