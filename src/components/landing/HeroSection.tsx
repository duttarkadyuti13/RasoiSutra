import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { useAuthStore } from '../../store/useAuthStore';
import { Button } from '../ui/primitives';
import { SafeImage } from '../ui/SafeImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const currentUser = useAuthStore((s) => s.currentUser);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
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
      className="relative overflow-hidden bg-[#2D5A4C] text-[#FAF8F4]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(224,122,63,0.18) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(242,183,73,0.1) 0%, transparent 42%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p
              data-hero-reveal
              className="text-sm font-medium text-[#F2B749] mb-4"
            >
              Personal Kitchen Intelligence Platform
            </p>

            <h1
              data-hero-reveal
              className="font-devanagari text-[clamp(2.15rem,4.1vw,3.45rem)] font-semibold leading-[1.22] tracking-[-0.01em] text-[#FAF8F4]"
              style={{ textWrap: 'balance' }}
            >
              आपकी रसोई आपकी सोच से भी ज़्यादा जानती है।
            </h1>

            <p
              data-hero-reveal
              className="mt-5 max-w-xl text-base sm:text-[1.08rem] leading-[1.68] text-[#E6E0D7]"
            >
              Discover what you can cook, personalise your recipes and make smarter use of every ingredient with RasoiSutra.
            </p>

            <div
              data-hero-reveal
              className="mt-8 flex flex-wrap items-center gap-3.5"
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

          <div data-hero-reveal className="lg:col-span-6 flex items-stretch">
            <div className="relative w-full overflow-hidden rounded-[20px] border border-[rgba(242,183,73,0.3)] shadow-2xl">
              <SafeImage
                src={ASSETS.heroKitchen}
                alt="Modern Indian kitchen counter with brass spice dabba, fresh tomatoes, coriander, basmati rice, potatoes, and deep green linen"
                className="h-full w-full min-h-[290px] sm:min-h-[380px] lg:min-h-[440px] object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#241E1C]/75 via-[#241E1C]/25 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 text-[#FAF8F4]">
                <p className="text-xs font-medium text-[#F2B749]">Taste-First Onboarding</p>
                <p className="font-display text-lg font-medium leading-snug">
                  Discover your food personality in under 2 minutes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
