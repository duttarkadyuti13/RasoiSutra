import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { Button } from '../ui/primitives';
import { WorldFoodSlider } from './WorldFoodSlider';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const currentUser = useAuthStore((s) => s.currentUser);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const primaryHref = isAuthenticated
    ? currentUser?.onboardingCompleted
      ? '/dashboard'
      : '/onboarding/quiz'
    : '/signup';

  return (
    <section
      ref={sectionRef}
      data-hero-section
      className="relative overflow-hidden bg-[#2D5A4C] text-[#FAF8F4]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(224,122,63,0.16) 0%, transparent 48%), radial-gradient(circle at 12% 84%, rgba(242,183,73,0.1) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div
            data-hero-parallax-text
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p
              data-hero-reveal
              className="text-[13px] font-semibold tracking-[0.04em] text-[#F2B749] mb-4"
            >
              Personal Kitchen Intelligence Platform
            </p>

            <h1
              data-hero-reveal
              className="font-devanagari text-[clamp(2.4rem,4.6vw,3.85rem)] font-semibold leading-[1.18] tracking-[-0.015em] text-[#FAF8F4]"
              style={{ textWrap: 'balance' }}
            >
              आपकी रसोई आपकी सोच से भी ज़्यादा जानती है।
            </h1>

            <p
              data-hero-reveal
              className="mt-6 max-w-xl text-base sm:text-[17px] leading-[1.7] text-[#E6E0D7]"
            >
              Discover what you can cook, personalise your recipes and make smarter use of every ingredient with RasoiSutra.
            </p>

            <div
              data-hero-reveal
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link to={primaryHref}>
                <Button variant="gold" size="lg">
                  {isAuthenticated ? 'Open My Dashboard' : 'Get Started'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <a href="#features">
                <Button variant="goldOutlineLight" size="lg">
                  Explore RasoiSutra
                </Button>
              </a>
            </div>
          </div>

          <div
            data-hero-reveal
            data-hero-parallax-stage
            className="lg:col-span-6 flex items-center"
          >
            <WorldFoodSlider />
          </div>
        </div>
      </div>
    </section>
  );
}
