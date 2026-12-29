import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/primitives';
import { SafeImage } from '../../components/ui/SafeImage';
import { TOP_20_CUISINES } from '../../data/onboardingData';
import { cn } from '../../lib/utils';
import { useAuthStore } from '../../store/useAuthStore';
import { CuisineType } from '../../types';

const ANALYSIS_MESSAGES = [
  'Reading your flavour comfort and spice balance...',
  'Mapping favourite ingredients and meal styles...',
  'Ranking cuisines purely from your taste answers...',
];

export function PreferencesOnboardingPage() {
  const navigate = useNavigate();
  const currentUser = useAuthStore((s) => s.currentUser);
  const generatePredictions = useAuthStore((s) => s.generatePredictions);
  const confirmPredictedCuisines = useAuthStore((s) => s.confirmPredictedCuisines);
  const saveManualCuisines = useAuthStore((s) => s.saveManualCuisines);

  const [mode, setMode] = useState<'analyzing' | 'prediction' | 'manual'>('analyzing');
  const [msgIndex, setMsgIndex] = useState(0);
  const [selectedManual, setSelectedManual] = useState<CuisineType[]>(
    currentUser?.confirmedCuisines || []
  );

  useEffect(() => {
    if (!currentUser) return;
    if (!currentUser.predictedCuisines || currentUser.predictedCuisines.length === 0) {
      generatePredictions();
    }
    const msgTimer = window.setInterval(() => {
      setMsgIndex((i) => (i + 1) % ANALYSIS_MESSAGES.length);
    }, 600);
    const doneTimer = window.setTimeout(() => {
      setMode('prediction');
    }, 1850);
    return () => {
      window.clearInterval(msgTimer);
      window.clearTimeout(doneTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const predictions = currentUser?.predictedCuisines || [];
  const topPrediction = predictions[0];

  const handleAcceptAi = () => {
    confirmPredictedCuisines();
    navigate('/onboarding/location');
  };

  const toggleManualCuisine = (cuisine: CuisineType) => {
    setSelectedManual((prev) => {
      if (prev.includes(cuisine)) return prev.filter((c) => c !== cuisine);
      if (prev.length >= 5) return prev;
      return [...prev, cuisine];
    });
  };

  const handleSaveManual = () => {
    if (selectedManual.length === 0) return;
    saveManualCuisines(selectedManual);
    navigate('/onboarding/location');
  };

  if (mode === 'analyzing') {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#2D5A4C] text-[#FAF8F4] flex items-center justify-center px-5 py-16">
        <div className="max-w-lg text-center">
          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#F2B749]/50 bg-[#F2B749]/15">
            <Loader2 className="h-7 w-7 animate-spin text-[#F2B749]" aria-hidden="true" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F4]">
            Analysing Your Taste Preferences...
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#E3DDD5] leading-relaxed">
            RasoiSutra is connecting your flavour preferences, favourite ingredients and cooking habits to discover your food personality.
          </p>
          <p className="mt-6 text-xs font-medium text-[#F2B749] min-h-[20px]">
            {ANALYSIS_MESSAGES[msgIndex]}
          </p>
          <p className="mt-8 text-[11px] text-[#DED7CD]/75">
            Prototype note: illustrative preference matching runs locally from your quiz answers.
          </p>
        </div>
      </div>
    );
  }

  if (mode === 'manual') {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F4] py-10 sm:py-14 px-5 sm:px-8">
        <div className="mx-auto max-w-[1040px]">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold text-[#2D5A4C] mb-2">
              Step 2 of 3 · Manual Cuisine Selection
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
              Choose Your Top 5 Favourite Cuisines.
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#5A524C] leading-relaxed">
              You&apos;re the expert on your own taste. Select the five cuisines you would love to explore most — picking fewer than five is completely fine too.
            </p>
            <p className="mt-4 inline-block text-sm font-semibold text-[#2D5A4C] tabular-nums">
              {selectedManual.length} / 5 cuisines selected
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {TOP_20_CUISINES.map((cuisine) => {
              const active = selectedManual.includes(cuisine.name);
              const disabled = !active && selectedManual.length >= 5;
              return (
                <button
                  key={cuisine.name}
                  type="button"
                  disabled={disabled}
                  onClick={() => toggleManualCuisine(cuisine.name)}
                  className={cn(
                    'relative flex flex-col justify-between rounded-[14px] border-2 p-4 text-left transition-all min-h-[104px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed',
                    active
                      ? 'border-[#C48B1F] bg-[#FEF8E8] shadow-sm'
                      : 'border-[rgba(36,30,28,0.12)] bg-white hover:border-[#2D5A4C]/50'
                  )}
                >
                  <div className="flex items-start justify-between gap-2 w-full">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0 mt-1"
                      style={{ backgroundColor: cuisine.color }}
                      aria-hidden="true"
                    />
                    {active && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F2B749] text-[#241E1C]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-[#241E1C] leading-snug">
                      {cuisine.name}
                    </p>
                    <p className="text-[11px] text-[#5A524C] mt-0.5">
                      {cuisine.region}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(36,30,28,0.1)] pt-6">
            <Button variant="goldOutline" onClick={() => setMode('prediction')}>
              Back to Suggestions
            </Button>
            <Button
              variant="gold"
              size="lg"
              disabled={selectedManual.length === 0}
              onClick={handleSaveManual}
            >
              Confirm {selectedManual.length} Cuisine{selectedManual.length === 1 ? '' : 's'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F4] py-10 sm:py-14 px-5 sm:px-8">
      <div className="mx-auto max-w-[1040px]">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-[#2D5A4C] mb-2">
            Step 2 of 3 · Cuisine Personality Match
          </p>
          {topPrediction && (
            <p
              className={cn(
                'text-2xl sm:text-3xl font-semibold text-[#E07A3F] mb-2',
                topPrediction.greetingScriptClass
              )}
            >
              {topPrediction.greetingPrefix}
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
            We&apos;ve discovered your food personality!
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#5A524C] leading-relaxed">
            Based strictly on your quiz answers — never your name or location. Match percentages below are illustrative preference scores, not scientific probabilities.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {predictions.map((pred, idx) => (
            <article
              key={pred.cuisine}
              className={cn(
                'rs-card overflow-hidden flex flex-col',
                idx === 0 && 'md:col-span-2 lg:col-span-1 border-[#C48B1F]/60'
              )}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={pred.imageUrl}
                  alt={`${pred.cuisine} cuisine`}
                  fallbackColor={pred.motifColor}
                  fallbackAccent="#F2B749"
                  fallbackTitle={pred.cuisine}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#2D5A4C] tabular-nums">
                    {idx === 0 ? 'Top Match' : `Match #${idx + 1}`} · {pred.matchPercent}% illustrative match
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[#241E1C]">
                    {pred.cuisine}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5A524C] leading-relaxed">
                    {pred.tagline}
                  </p>
                  <p className="mt-3 text-xs text-[#2D5A4C]">
                    {pred.reason}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[rgba(36,30,28,0.08)]">
                  <div className="h-1.5 w-full rounded-full bg-[rgba(36,30,28,0.08)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#F2B749]"
                      style={{ width: `${pred.matchPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Confirmation Gate: "Did we get your taste right?" */}
        <div className="mt-10 rounded-[20px] bg-[#FEF8E8] border border-[rgba(196,139,31,0.38)] p-7 sm:p-9 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241E1C]">
            Did we get your taste right?
          </h2>
          <p className="mt-2 text-sm text-[#5A524C]">
            Confirm these cuisines to move ahead, or pick your own top five favourites instead.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button variant="gold" size="lg" onClick={handleAcceptAi}>
              Yes! That&apos;s my taste.
            </Button>
            <Button variant="goldOutline" size="lg" onClick={() => setMode('manual')}>
              Not quite. Let me choose.
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
