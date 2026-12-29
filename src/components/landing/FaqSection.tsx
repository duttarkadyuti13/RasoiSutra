import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/mockData';
import { cn } from '../../lib/utils';
import { SectionHeading } from '../ui/primitives';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#F4EFE7] border-t border-[rgba(36,30,28,0.08)]">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <SectionHeading
          kicker="Frequently Asked Questions"
          title="Everything to know about RasoiSutra."
          align="center"
        />

        <div className="mt-12 divide-y divide-[rgba(36,30,28,0.14)] border-y border-[rgba(36,30,28,0.14)]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-lg font-semibold text-[#241E1C] leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-[#2D5A4C] transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 pr-8 text-sm leading-relaxed text-[#5A524C]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
