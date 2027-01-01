import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/mockData';
import { cn } from '../../lib/utils';
import { SectionHeading } from '../ui/primitives';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#F4EFE7] border-t border-[rgba(36,30,28,0.08)]">
      <div className="mx-auto max-w-[960px] px-4 sm:px-8">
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
                  className="group flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer transition-colors hover:text-[#2D5A4C] active:scale-[0.995]"
                >
                  <span className="font-display text-lg sm:text-xl font-semibold text-[#241E1C] group-hover:text-[#2D5A4C] transition-colors leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(36,30,28,0.16)] transition-all duration-200 group-hover:border-[#C48B1F] group-active:scale-90',
                      isOpen && 'bg-[#2D5A4C] border-[#2D5A4C] text-[#FAF8F4]'
                    )}
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        isOpen ? 'rotate-180 text-[#FAF8F4]' : 'text-[#2D5A4C]'
                      )}
                    />
                  </span>
                </button>
                <div className="rs-accordion-grid" data-open={isOpen}>
                  <div className="rs-accordion-inner">
                    <div className="pb-6 pr-8 text-[15px] leading-[1.7] text-[#5A524C]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
