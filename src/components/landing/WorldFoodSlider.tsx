import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { SafeImage } from '../ui/SafeImage';
import { cn } from '../../lib/utils';

interface WorldFoodSlide {
  id: string;
  dish: string;
  cuisine: string;
  region: string;
  ingredients: string;
  image: string;
  fallbackColor: string;
}

const WORLD_FOOD_SLIDES: WorldFoodSlide[] = [
  {
    id: 'india',
    dish: 'Hyderabadi Dum Biryani',
    cuisine: 'India',
    region: 'South Asia',
    ingredients: 'Saffron · Basmati · Fresh Mint',
    image: ASSETS.mealBiryani,
    fallbackColor: '#3A4F3D',
  },
  {
    id: 'japan',
    dish: 'Tonkotsu Ramen',
    cuisine: 'Japan',
    region: 'East Asia',
    ingredients: 'Rich Broth · Soft Egg · Nori',
    image: ASSETS.worldRamen,
    fallbackColor: '#3E332C',
  },
  {
    id: 'italy',
    dish: 'Tomato Basil Pasta',
    cuisine: 'Italy',
    region: 'Southern Europe',
    ingredients: 'Heirloom Tomato · Basil · Garlic',
    image: ASSETS.mealPasta,
    fallbackColor: '#5B3429',
  },
  {
    id: 'thailand',
    dish: 'Aromatic Green Curry',
    cuisine: 'Thailand',
    region: 'Southeast Asia',
    ingredients: 'Lemongrass · Coconut · Thai Basil',
    image: ASSETS.worldThaiCurry,
    fallbackColor: '#2E4C3E',
  },
  {
    id: 'mexico',
    dish: 'Street-Style Corn Tacos',
    cuisine: 'Mexico',
    region: 'Latin America',
    ingredients: 'Charred Salsa · Cilantro · Lime',
    image: ASSETS.mealTacos,
    fallbackColor: '#5A3A28',
  },
  {
    id: 'mediterranean',
    dish: 'Mezze & Hummus Platter',
    cuisine: 'Mediterranean',
    region: 'Levant & Aegean',
    ingredients: 'Tahini Hummus · Olives · Warm Pita',
    image: ASSETS.worldMezze,
    fallbackColor: '#4A4636',
  },
  {
    id: 'china',
    dish: 'Wok-Tossed Noodles',
    cuisine: 'China',
    region: 'East Asia',
    ingredients: 'Toasted Sesame · Scallions · Ginger',
    image: ASSETS.mealNoodles,
    fallbackColor: '#4C362A',
  },
];

const AUTO_ADVANCE_MS = 4500;
const SWIPE_THRESHOLD_PX = 48;

export function WorldFoodSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const dragStartXRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const total = WORLD_FOOD_SLIDES.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  const shouldAutoPlay = !isManualPaused && !isHovering && !isFocused && !prefersReduced;

  useEffect(() => {
    if (!shouldAutoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [shouldAutoPlay, total, activeIndex]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 6).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    setTilt({ rx: 0, ry: 0 });
    dragStartXRef.current = null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === ' ') {
      e.preventDefault();
      setIsManualPaused((p) => !p);
    }
  };

  const activeSlide = WORLD_FOOD_SLIDES[activeIndex];
  const slideLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <div
      className="w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="Dishes from around the world"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handlePointerLeave}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={{ perspective: '1200px' }}
    >
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartXRef.current = null;
        }}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-[rgba(242,183,73,0.34)] bg-[#1F3F35] shadow-[0_24px_64px_-20px_rgba(14,26,22,0.65)] select-none touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          transform: prefersReduced
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 120ms ease-out',
        }}
      >
        {WORLD_FOOD_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={cn(
                'absolute inset-0 transition-all ease-out',
                prefersReduced ? 'duration-0' : 'duration-700',
                isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.04] z-0 pointer-events-none'
              )}
            >
              <SafeImage
                src={slide.image}
                alt={`${slide.dish} from ${slide.cuisine}`}
                fallbackColor={slide.fallbackColor}
                fallbackTitle={slide.dish}
                className="h-full w-full object-cover pointer-events-none"
              />
            </div>
          );
        })}

        {/* Bottom scrim for calm editorial legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-3/5 bg-gradient-to-t from-[#161E1B]/92 via-[#161E1B]/42 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-[#161E1B]/45 to-transparent"
        />

        {/* Top bar: subtle numeric index + pause/play */}
        <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-4 sm:p-6">
          <span className="font-sans text-[12px] font-semibold tracking-[0.08em] text-[#FAF8F4]/92 tabular-nums">
            {slideLabel}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsManualPaused((prev) => !prev);
            }}
            aria-label={isManualPaused ? 'Resume slideshow' : 'Pause slideshow'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(250,248,244,0.28)] bg-[#241E1C]/50 text-[#FAF8F4] backdrop-blur-sm transition-all duration-150 hover:border-[#F2B749] hover:bg-[#F2B749] hover:text-[#241E1C] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B749]"
          >
            {isManualPaused ? (
              <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Left / Right chevron controls */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous dish"
          className="absolute left-3 sm:left-4 top-1/2 z-30 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(250,248,244,0.24)] bg-[#241E1C]/52 text-[#FAF8F4] backdrop-blur-sm transition-all duration-150 hover:border-[#F2B749] hover:bg-[#F2B749] hover:text-[#241E1C] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B749]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next dish"
          className="absolute right-3 sm:right-4 top-1/2 z-30 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(250,248,244,0.24)] bg-[#241E1C]/52 text-[#FAF8F4] backdrop-blur-sm transition-all duration-150 hover:border-[#F2B749] hover:bg-[#F2B749] hover:text-[#241E1C] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B749]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Bottom editorial caption */}
        <div
          key={activeSlide.id}
          aria-live="polite"
          className="absolute inset-x-0 bottom-0 z-30 p-6 sm:p-8"
          style={
            prefersReduced
              ? undefined
              : { animation: 'rs-caption-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both' }
          }
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F2B749]">
            {activeSlide.cuisine} · {activeSlide.region}
          </p>
          <h2 className="mt-1 font-display text-[clamp(1.375rem,2.4vw,1.875rem)] font-semibold leading-[1.2] text-[#FAF8F4]">
            {activeSlide.dish}
          </h2>
          <p className="mt-2 text-[14px] leading-[1.5] text-[#E6E0D7]">
            {activeSlide.ingredients}
          </p>
        </div>
      </div>

      {/* Pagination & cuisine quick-jump strip (8pt spacing) */}
      <div className="mt-4 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Select dish slide">
            {WORLD_FOOD_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${slide.dish} from ${slide.cuisine}`}
                  onClick={() => goTo(index)}
                  className={cn(
                    'relative h-2 rounded-full overflow-hidden transition-all duration-300 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B749]',
                    isActive ? 'w-10 bg-[#FAF8F4]/30' : 'w-2 bg-[#FAF8F4]/30 hover:bg-[#FAF8F4]/60'
                  )}
                >
                  {isActive && (
                    <span
                      key={`${slide.id}-${shouldAutoPlay ? 'play' : 'pause'}`}
                      className="block h-full rounded-full bg-[#F2B749] origin-left"
                      style={
                        shouldAutoPlay
                          ? {
                              animation: `rs-slide-progress ${AUTO_ADVANCE_MS}ms linear forwards`,
                            }
                          : { width: '100%' }
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-[12px] font-medium tracking-[0.02em] text-[#E6E0D7]/80 hidden sm:block">
            Global flavours, matched to your pantry
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {WORLD_FOOD_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(index)}
                className={cn(
                  'shrink-0 px-2 py-1 text-[13px] font-medium transition-all duration-150 border-b-2 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B749] rounded-t-sm',
                  isActive
                    ? 'border-[#F2B749] text-[#F2B749]'
                    : 'border-transparent text-[#E6E0D7]/75 hover:text-[#FAF8F4] hover:border-[#FAF8F4]/35'
                )}
              >
                {slide.cuisine}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
