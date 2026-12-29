import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BenefitsSection } from '../components/landing/BenefitsSection';
import { FaqSection } from '../components/landing/FaqSection';
import { FeaturesRoadmapSection } from '../components/landing/FeaturesRoadmapSection';
import { HeroSection } from '../components/landing/HeroSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { PersonalisationSection } from '../components/landing/PersonalisationSection';
import { ProblemSection } from '../components/landing/ProblemSection';
import { QuizIntroSection } from '../components/landing/QuizIntroSection';
import { SolutionSection } from '../components/landing/SolutionSection';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('[data-reveal-section]');
      blocks.forEach((block) => {
        gsap.from(block, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <HeroSection />
      <div data-reveal-section>
        <QuizIntroSection />
      </div>
      <div data-reveal-section>
        <ProblemSection />
      </div>
      <div data-reveal-section>
        <SolutionSection />
      </div>
      <div data-reveal-section>
        <HowItWorksSection />
      </div>
      <div data-reveal-section>
        <PersonalisationSection />
      </div>
      <div data-reveal-section>
        <FeaturesRoadmapSection />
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
