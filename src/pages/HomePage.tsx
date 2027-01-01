import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BenefitsSection } from '../components/landing/BenefitsSection';
import { FaqSection } from '../components/landing/FaqSection';
import { HeroSection } from '../components/landing/HeroSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { QuizIntroSection } from '../components/landing/QuizIntroSection';
import { SolutionSection } from '../components/landing/SolutionSection';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Continuous page reading progress rail (top edge)
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
            },
          }
        );
      }

      // 2. Hero continuous parallax separation as user scrolls down
      const heroSection = containerRef.current?.querySelector('[data-hero-section]');
      if (heroSection) {
        gsap.to('[data-hero-parallax-text]', {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
        gsap.to('[data-hero-parallax-stage]', {
          y: -80,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }

      // 3. QuizIntro opposing column parallax on scroll
      const oddCols = gsap.utils.toArray<HTMLElement>('[data-parallax-col="odd"]');
      const evenCols = gsap.utils.toArray<HTMLElement>('[data-parallax-col="even"]');
      oddCols.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'bottom 10%',
              scrub: 0.6,
            },
          }
        );
      });
      evenCols.forEach((el) => {
        gsap.fromTo(
          el,
          { y: -16 },
          {
            y: 28,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'bottom 10%',
              scrub: 0.6,
            },
          }
        );
      });

      // 4. HowItWorks progressive horizontal rail line draw on scroll
      const rail = containerRef.current?.querySelector('[data-scroll-rail]');
      if (rail) {
        gsap.fromTo(
          rail,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rail,
              start: 'top 85%',
              end: 'top 40%',
              scrub: 0.55,
            },
          }
        );
      }

      // 5. Continuous staggered vertical drift for scroll cards across sections
      const scrollCards = gsap.utils.toArray<HTMLElement>('[data-scroll-card]');
      scrollCards.forEach((card, idx) => {
        const offset = 20 + (idx % 3) * 14;
        gsap.fromTo(
          card,
          { y: offset },
          {
            y: -offset * 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              end: 'bottom 8%',
              scrub: 0.65,
            },
          }
        );
      });

      // 6. Clean section entrance lift
      const blocks = gsap.utils.toArray<HTMLElement>('[data-reveal-section]');
      blocks.forEach((block) => {
        gsap.from(block, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Subtle 2px continuous scroll progress bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#F2B749]"
        style={{ transform: 'scaleX(0)' }}
      />

      <HeroSection />
      <div data-reveal-section>
        <QuizIntroSection />
      </div>
      <div data-reveal-section>
        <SolutionSection />
      </div>
      <div data-reveal-section>
        <HowItWorksSection />
      </div>
      <div data-reveal-section>
        <BenefitsSection />
      </div>
      <div data-reveal-section>
        <FaqSection />
      </div>
    </div>
  );
}
