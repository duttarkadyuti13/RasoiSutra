import React from 'react';
import { ROADMAP_ITEMS } from '../../data/mockData';
import { SectionHeading } from '../ui/primitives';

export function FeaturesRoadmapSection() {
  return (
    <section
      id="roadmap"
      className="py-20 sm:py-24 bg-[#FFFFFF] border-y border-[rgba(36,30,28,0.08)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          kicker="Transparent Product Scope"
          title="What works right now versus what comes next."
          description="We keep implemented prototype capabilities clearly separated from planned AI and backend features."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-[18px] bg-[#E9F0ED] border border-[rgba(45,90,76,0.2)] p-7 sm:p-8">
            <p className="text-xs font-semibold text-[#2D5A4C] mb-1">
              Available in this prototype
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#241E1C] pb-4 border-b border-[rgba(45,90,76,0.18)]">
              Implemented Now
            </h3>
            <ul className="mt-5 divide-y divide-[rgba(45,90,76,0.14)]">
              {ROADMAP_ITEMS.implemented.map((item) => (
                <li key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-semibold text-[#241E1C] text-sm">{item.title}</p>
                  <p className="mt-1 text-sm text-[#42524C] leading-relaxed">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[18px] bg-[#FAF8F4] border border-[rgba(36,30,28,0.14)] p-7 sm:p-8">
            <p className="text-xs font-semibold text-[#9E4D28] mb-1">
              Future backend & AI roadmap
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#241E1C] pb-4 border-b border-[rgba(36,30,28,0.12)]">
              Planned Capabilities
            </h3>
            <ul className="mt-5 divide-y divide-[rgba(36,30,28,0.1)]">
              {ROADMAP_ITEMS.planned.map((item) => (
                <li key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-semibold text-[#241E1C] text-sm">{item.title}</p>
                  <p className="mt-1 text-sm text-[#5A524C] leading-relaxed">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
