import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  LEFT_LANE_CUISINES,
  RIGHT_LANE_CUISINES,
  type RegionalCuisineItem,
} from '../../data/indianCuisines';
import { SafeImage } from '../ui/SafeImage';
import { cn } from '../../lib/utils';

type LaneSide = 'left' | 'right';

interface ActivePopover {
  item: RegionalCuisineItem;
  lane: LaneSide;
  /** Unique key per rendered tile instance so duplicate tiles highlight correctly */
  instanceKey: string;
  /** Center position relative to the wrapper */
  left: number;
  top: number;
  pinned: boolean;
}

const POPOVER_EST_HEIGHT = 276;
const POPOVER_MARGIN = 8;

export function IndianCuisineMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<ActivePopover | null>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Dismiss pinned popover on outside click or Escape
  useEffect(() => {
    if (!active?.pinned) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setActive(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [active?.pinned]);

  const computePosition = useCallback((el: HTMLElement) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return { left: 16, top: 16 };

    const wRect = wrapper.getBoundingClientRect();
    const tRect = el.getBoundingClientRect();
    const cardWidth = Math.min(324, Math.max(240, wRect.width - POPOVER_MARGIN * 2));

    const rawLeft = tRect.left - wRect.left + tRect.width / 2 - cardWidth / 2;
    const rawTop = tRect.top - wRect.top + tRect.height / 2 - POPOVER_EST_HEIGHT / 2;

    const left = Math.max(
      POPOVER_MARGIN,
      Math.min(rawLeft, wRect.width - cardWidth - POPOVER_MARGIN)
    );
    const top = Math.max(
      POPOVER_MARGIN,
      Math.min(rawTop, wRect.height - POPOVER_EST_HEIGHT - POPOVER_MARGIN)
    );

    return { left, top };
  }, []);

  const openForElement = useCallback(
    (
      el: HTMLElement,
      item: RegionalCuisineItem,
      lane: LaneSide,
      instanceKey: string,
      pinned: boolean
    ) => {
      const { left, top } = computePosition(el);
      setActive({ item, lane, instanceKey, left, top, pinned });
    },
    [computePosition]
  );

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLButtonElement>,
    item: RegionalCuisineItem,
    lane: LaneSide,
    instanceKey: string
  ) => {
    if (active?.pinned) return;
    openForElement(e.currentTarget, item, lane, instanceKey, false);
  };

  const handleMouseLeave = () => {
    if (active?.pinned) return;
    setActive(null);
  };

  const handleFocus = (
    e: React.FocusEvent<HTMLButtonElement>,
    item: RegionalCuisineItem,
    lane: LaneSide,
    instanceKey: string
  ) => {
    openForElement(e.currentTarget, item, lane, instanceKey, false);
  };

  const handleBlur = () => {
    if (active?.pinned) return;
    setActive(null);
  };

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    item: RegionalCuisineItem,
    lane: LaneSide,
    instanceKey: string
  ) => {
    if (active?.pinned && active.instanceKey === instanceKey) {
      setActive(null);
      return;
    }
    openForElement(e.currentTarget, item, lane, instanceKey, true);
  };

  const renderTile = (
    item: RegionalCuisineItem,
    lane: LaneSide,
    copyIndex: number,
    isDuplicate: boolean
  ) => {
    const instanceKey = `${lane}-${copyIndex}-${item.id}`;
    const isActiveTile = active?.instanceKey === instanceKey;

    return (
      <div key={instanceKey} className="pb-4 sm:pb-5">
        <button
          type="button"
          tabIndex={isDuplicate ? -1 : 0}
          aria-hidden={isDuplicate || undefined}
          aria-label={`${item.cuisine}: ${item.dishes}`}
          onMouseEnter={(e) => handleMouseEnter(e, item, lane, instanceKey)}
          onMouseLeave={handleMouseLeave}
          onFocus={(e) => handleFocus(e, item, lane, instanceKey)}
          onBlur={handleBlur}
          onClick={(e) => handleClick(e, item, lane, instanceKey)}
          className={cn(
            'group relative block w-full aspect-[4/3] overflow-hidden rounded-[16px] border bg-[#EAE4DA] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48B1F]',
            isActiveTile
              ? 'border-[#F2B749] scale-[0.97] shadow-none'
              : 'border-[rgba(36,30,28,0.12)] shadow-[0_6px_18px_-10px_rgba(36,30,28,0.2)] hover:border-[rgba(196,139,31,0.5)]'
          )}
        >
          <SafeImage
            src={item.image}
            alt={`${item.cuisine} dish: ${item.dishes}`}
            fallbackColor={item.fallbackColor}
            fallbackTitle={item.cuisine}
            className={cn(
              'h-full w-full object-cover transition-transform duration-300 pointer-events-none',
              isActiveTile ? 'scale-[1.06]' : 'group-hover:scale-[1.04]'
            )}
          />
        </button>
      </div>
    );
  };

  const leftPaused = active?.lane === 'left';
  const rightPaused = active?.lane === 'right';

  return (
    <div
      ref={wrapperRef}
      className="relative w-full"
      aria-label="Rolling regional cuisines from across India"
    >
      {/* Dual-lane vertical marquee viewport */}
      <div
        className={cn(
          'relative grid grid-cols-2 gap-4 sm:gap-5 h-[500px] sm:h-[580px]',
          prefersReduced ? 'overflow-y-auto pr-1' : 'overflow-hidden'
        )}
        style={
          prefersReduced
            ? undefined
            : {
                maskImage:
                  'linear-gradient(to bottom, transparent 0%, black 9%, black 91%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, black 9%, black 91%, transparent 100%)',
              }
        }
      >
        {/* Left lane: rolls UP */}
        <div className="min-w-0">
          <div
            className={cn(
              'flex flex-col',
              !prefersReduced && 'rs-lane-track rs-lane-up',
              leftPaused && 'rs-lane-paused'
            )}
          >
            {LEFT_LANE_CUISINES.map((item) => renderTile(item, 'left', 0, false))}
            {!prefersReduced &&
              LEFT_LANE_CUISINES.map((item) => renderTile(item, 'left', 1, true))}
          </div>
        </div>

        {/* Right lane: rolls DOWN */}
        <div className="min-w-0">
          <div
            className={cn(
              'flex flex-col',
              !prefersReduced && 'rs-lane-track rs-lane-down',
              rightPaused && 'rs-lane-paused'
            )}
          >
            {RIGHT_LANE_CUISINES.map((item) => renderTile(item, 'right', 0, false))}
            {!prefersReduced &&
              RIGHT_LANE_CUISINES.map((item) => renderTile(item, 'right', 1, true))}
          </div>
        </div>
      </div>

      {/* Pop-out hover/tap detail card with semi-transparent food image background */}
      {active && (
        <div
          key={active.instanceKey}
          role="dialog"
          aria-label={`${active.item.cuisine} — ${active.item.dishes}`}
          className={cn(
            'absolute z-40 overflow-hidden rounded-[20px] border border-[rgba(242,183,73,0.52)] bg-[#1A1412] text-[#FAF8F4] shadow-[0_26px_64px_-16px_rgba(20,15,12,0.68)]',
            active.pinned ? 'pointer-events-auto' : 'pointer-events-none'
          )}
          style={{
            left: `${active.left}px`,
            top: `${active.top}px`,
            width: 'min(324px, calc(100% - 16px))',
            animation: prefersReduced
              ? undefined
              : 'rs-pop-card 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        >
          {/* Semi-transparent dish photograph background */}
          <img
            src={active.item.image}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(160deg, rgba(24,18,15,0.72) 0%, rgba(20,15,13,0.86) 52%, rgba(20,15,13,0.92) 100%)',
            }}
          />

          <div className="relative z-10 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#F2B749]">
                  {active.item.cuisine}
                </p>
                <h3 className="mt-1 font-display text-[20px] font-semibold leading-[1.2] text-[#FAF8F4]">
                  {active.item.dishes}
                </h3>
              </div>
              {active.pinned && (
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close dish details"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(250,248,244,0.28)] bg-[#241E1C]/60 text-[#FAF8F4] transition-colors hover:border-[#F2B749] hover:text-[#F2B749]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="mt-4 space-y-3 border-t border-[rgba(250,248,244,0.16)] pt-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#F2B749]/90">
                  Where Famous
                </p>
                <p className="mt-0.5 text-[13px] leading-[1.45] text-[#FAF8F4]/95">
                  {active.item.whereFamous}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#F2B749]/90">
                  Signature Notes
                </p>
                <p className="mt-0.5 text-[13px] leading-[1.45] text-[#E6E0D7]">
                  {active.item.signatureNotes}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#F2B749]/90">
                    {active.item.profileLabel}
                  </p>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${active.item.levelScore} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((step) => (
                      <span
                        key={step}
                        className={cn(
                          'h-1.5 w-4 rounded-full transition-colors',
                          step <= active.item.levelScore
                            ? active.item.levelTone === 'sweet'
                              ? 'bg-[#F2B749]'
                              : 'bg-[#E07A3F]'
                            : 'bg-[#FAF8F4]/20'
                        )}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-1 text-[13px] font-medium text-[#FAF8F4]">
                  {active.item.levelText}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
