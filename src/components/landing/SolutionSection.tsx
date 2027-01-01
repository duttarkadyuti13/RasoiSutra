import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button, SectionHeading } from '../ui/primitives';
import {
  AssistantPromptVisual,
  DigitalTwinVisual,
  MatchRankingVisual,
  RegionalIntelligenceVisual,
  SmartSwapsVisual,
  UseFirstVisual,
} from './FeatureBentoVisuals';

const cardBase =
  'group rounded-[20px] p-6 lg:p-8 border border-[rgba(36,30,28,0.06)] transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#2D5A4C]/55 active:scale-[0.99]';

export function SolutionSection() {
  return (
    <section
      id="features"
      className="py-16 sm:py-24 bg-[#F7F5EF] border-y border-[rgba(110,101,95,0.12)]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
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

        {/* Outer rounded white editorial frame matching reference structure */}
        <div className="rounded-[28px] bg-white p-4 sm:p-6 border border-[rgba(110,101,95,0.16)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:auto-rows-[minmax(256px,auto)]">
            {/* Card 1: Top-Left Tall (1 col, 2 rows) — Kitchen Digital Twin */}
            <article
              data-scroll-card
              className={`${cardBase} lg:col-span-1 lg:row-span-2 bg-[#E8EFE9] flex flex-col justify-between`}
            >
              <div>
                <h3 className="font-display text-[24px] lg:text-[26px] font-bold tracking-[-0.025em] leading-[1.15] text-[#241E1C]">
                  Kitchen Digital Twin
                </h3>
              </div>

              <DigitalTwinVisual />

              <p className="text-[14px] lg:text-[15px] leading-[1.6] text-[#6E655F]">
                Track what is actually in your kitchen. Add items manually or confirm AI photo detections with custom quantities and dates.
              </p>
            </article>

            {/* Card 2: Top-Right Wide (2 cols, 1 row) — Explainable Match Ranking */}
            <article
              data-scroll-card
              className={`${cardBase} md:col-span-2 lg:col-span-2 lg:row-span-1 bg-[#F6EAE6] grid grid-cols-1 sm:grid-cols-12 gap-6 items-center`}
            >
              <div className="sm:col-span-5 flex flex-col justify-center">
                <h3 className="font-display text-[22px] lg:text-[25px] font-bold tracking-[-0.025em] leading-[1.18] text-[#241E1C]">
                  Explainable Match Ranking
                </h3>
                <p className="mt-4 text-[14px] lg:text-[15px] leading-[1.6] text-[#6E655F]">
                  Recipes ranked by real ingredient availability, cooking time, and personal taste—with hard allergy and dietary gates enforced first.
                </p>
              </div>
              <div className="sm:col-span-7 flex items-center justify-center sm:justify-end">
                <MatchRankingVisual />
              </div>
            </article>

            {/* Card 3: Middle-Center Square (1 col, 1 row) — Use-First Priority */}
            <article
              data-scroll-card
              className={`${cardBase} lg:col-span-1 lg:row-span-1 bg-[#FBF3DF] flex flex-col`}
            >
              <h3 className="font-display text-[22px] lg:text-[24px] font-bold tracking-[-0.025em] leading-[1.18] text-[#241E1C]">
                Use-First Priority
              </h3>
              <p className="mt-2 text-[14px] lg:text-[15px] leading-[1.6] text-[#6E655F]">
                Surface recipes that use expiring produce first, with clear estimated freshness cues.
              </p>
              <UseFirstVisual />
            </article>

            {/* Card 4: Middle-Right Square (1 col, 1 row) — Regional Kitchen Intelligence */}
            <article
              data-scroll-card
              className={`${cardBase} lg:col-span-1 lg:row-span-1 bg-[#EDF2E8] flex flex-col justify-between`}
            >
              <RegionalIntelligenceVisual />
              <div>
                <h3 className="font-display text-[22px] lg:text-[24px] font-bold tracking-[-0.025em] leading-[1.18] text-[#241E1C]">
                  Regional Kitchen Intelligence
                </h3>
                <p className="mt-2 text-[14px] lg:text-[15px] leading-[1.6] text-[#6E655F]">
                  Understands Indian ingredient aliases, regional dishes, and personal spice tolerance.
                </p>
              </div>
            </article>

            {/* Card 5: Bottom-Left Wide (2 cols, 1 row) — Smart Swaps & Cook Mode */}
            <article
              data-scroll-card
              className={`${cardBase} md:col-span-2 lg:col-span-2 lg:row-span-1 bg-[#F7ECE3] grid grid-cols-1 sm:grid-cols-12 gap-6 items-center`}
            >
              <div className="sm:col-span-5 flex flex-col justify-center">
                <h3 className="font-display text-[22px] lg:text-[25px] font-bold tracking-[-0.025em] leading-[1.18] text-[#241E1C]">
                  Smart Swaps &amp; Cook Mode
                </h3>
                <p className="mt-4 text-[14px] lg:text-[15px] leading-[1.6] text-[#6E655F]">
                  Missing an ingredient? Get recipe-aware substitutions with clear flavour and texture notes, plus step-by-step cooking guidance.
                </p>
              </div>
              <div className="sm:col-span-7 flex items-center justify-center sm:justify-end">
                <SmartSwapsVisual />
              </div>
            </article>

            {/* Card 6: Bottom-Right Square (1 col, 1 row) — Ask, Plan & Shop */}
            <article
              data-scroll-card
              className={`${cardBase} lg:col-span-1 lg:row-span-1 bg-[#EFECE6] flex flex-col`}
            >
              <h3 className="font-display text-[22px] lg:text-[24px] font-bold tracking-[-0.025em] leading-[1.18] text-[#241E1C]">
                Ask, Plan &amp; Shop
              </h3>
              <p className="mt-2 text-[14px] lg:text-[15px] leading-[1.6] text-[#6E655F]">
                Query your pantry in plain language and auto-build shopping lists for missing items.
              </p>
              <AssistantPromptVisual />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

