import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button, SectionHeading } from '../ui/primitives';

const CAPABILITIES = [
  {
    index: '01',
    title: 'Smart Ingredient Management',
    summary: 'Track fresh vegetables, spices, pulses, and pantry staples with clear quantities and freshness status.',
    span: 'lg:col-span-2',
    tone: 'bg-[#FFFFFF] border-[rgba(36,30,28,0.11)]',
  },
  {
    index: '02',
    title: 'Personalised Recipe Discovery',
    summary: 'Match dishes against what you actually own, including everyday Indian and English ingredient synonyms.',
    span: 'lg:col-span-1',
    tone: 'bg-[#FEF8E8] border-[rgba(196,139,31,0.32)]',
  },
  {
    index: '03',
    title: 'Cuisine & Taste Intelligence',
    summary: 'Filter and rank meals by Bengali, North Indian, South Indian, Gujarati, spice comfort, and ingredients you avoid.',
    span: 'lg:col-span-1',
    tone: 'bg-[#FDF1E9] border-[rgba(224,122,63,0.28)]',
  },
  {
    index: '04',
    title: 'Cooking-Time Recommendations',
    summary: 'Set a realistic time window and surface practical meals that respect busy weekdays and tight schedules.',
    span: 'lg:col-span-1',
    tone: 'bg-[#FFFFFF] border-[rgba(36,30,28,0.11)]',
  },
  {
    index: '05',
    title: 'Use-First Suggestions',
    summary: 'Flag delicate produce like spinach, paneer, or tomatoes so recipes actively help you cook them sooner.',
    span: 'lg:col-span-1',
    tone: 'bg-[#E9F0ED] border-[rgba(45,90,76,0.24)]',
  },
  {
    index: '06',
    title: 'AI Kitchen Assistance',
    summary: 'Ask contextual questions about quick dinners, substitutions, and pantry pairings right beside your recipes.',
    span: 'lg:col-span-2',
    tone: 'bg-[#FFFFFF] border-[rgba(36,30,28,0.11)]',
  },
];

export function SolutionSection() {
  return (
    <section id="features" className="py-20 sm:py-24 bg-[#F4EFE7] border-y border-[rgba(36,30,28,0.08)]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            kicker="One Connected Kitchen System"
            title="Every capability works from the same pantry context."
            description="Instead of switching between notes, bookmarks, and random recipe blogs, RasoiSutra ties ingredients, tastes, time, and planning into one cohesive workspace."
          />
          <Link to="/dashboard" className="shrink-0">
            <Button variant="goldOutline">
              Open Kitchen Dashboard
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className={`rounded-[16px] border p-6 flex flex-col justify-between min-h-[190px] ${cap.span} ${cap.tone}`}
            >
              <span className="font-mono-nums text-xs font-medium text-[#2D5A4C]">
                {cap.index}
              </span>
              <div className="mt-8">
                <h3 className="font-display text-xl font-semibold text-[#241E1C] leading-snug">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A524C]">
                  {cap.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
