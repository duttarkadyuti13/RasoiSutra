import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button } from '../../components/ui/primitives';
import { SafeImage } from '../../components/ui/SafeImage';
import { QUIZ_QUESTIONS } from '../../data/onboardingData';
import { cn } from '../../lib/utils';
import { useAuthStore } from '../../store/useAuthStore';

export function QuizPage() {
  const navigate = useNavigate();
  const currentUser = useAuthStore((s) => s.currentUser);
  const updateQuizAnswers = useAuthStore((s) => s.updateQuizAnswers);
  const generatePredictions = useAuthStore((s) => s.generatePredictions);

  const [currentIndex, setCurrentIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const question = QUIZ_QUESTIONS[currentIndex];
  const answers = currentUser?.quizAnswers || { ingredients: [] };
  const progress = Math.round(((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [currentIndex]);

  const handleSingleSelect = (optionId: string) => {
    updateQuizAnswers({ [question.id]: optionId });
  };

  const handleMultiToggle = (optionId: string) => {
    const existing = answers.ingredients || [];
    const next = existing.includes(optionId)
      ? existing.filter((x) => x !== optionId)
      : [...existing, optionId];
    updateQuizAnswers({ ingredients: next });
  };

  const isSelected = (optionId: string) => {
    if (question.multi) return (answers.ingredients || []).includes(optionId);
    return answers[question.id] === optionId;
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      generatePredictions();
      navigate('/onboarding/preferences');
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F4] py-10 sm:py-14 px-5 sm:px-8">
      <div className="mx-auto max-w-[920px]">
        {/* Header & Progress */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-[#2D5A4C] mb-2">
            Step 1 of 3 · Food Personality Quiz
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
            Let&apos;s Discover Your Food Personality!
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#5A524C] leading-relaxed">
            Your taste is unique. Answer a few fun questions and let RasoiSutra discover the cuisines that match your preferences.
          </p>
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between text-xs font-medium text-[#5A524C] mb-2 tabular-nums">
            <span>
              Question {question.number} of {QUIZ_QUESTIONS.length}
            </span>
            <span>{progress}% complete</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[rgba(36,30,28,0.1)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2D5A4C] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div ref={cardRef} className="mt-7 rs-card p-6 sm:p-9">
          <h2 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#241E1C] leading-snug">
            {question.prompt}
          </h2>
          <p className="mt-1.5 text-sm text-[#5A524C]">{question.helper}</p>

          {question.isVisualGrid ? (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {question.options.map((opt) => {
                const selected = isSelected(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSingleSelect(opt.id)}
                    className={cn(
                      'group relative flex flex-col overflow-hidden rounded-[14px] border-2 text-left transition-all cursor-pointer',
                      selected
                        ? 'border-[#C48B1F] bg-[#FEF8E8] shadow-md'
                        : 'border-[rgba(36,30,28,0.12)] bg-white hover:border-[#2D5A4C]/50'
                    )}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <SafeImage
                        src={opt.imageUrl}
                        alt={opt.label}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      {selected && (
                        <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#F2B749] text-[#241E1C] shadow">
                          <Check className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                    <div className="p-3.5">
                      <p className="text-sm font-semibold text-[#241E1C]">
                        {opt.label}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : question.multi ? (
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {question.options.map((opt) => {
                const selected = isSelected(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleMultiToggle(opt.id)}
                    className={cn(
                      'flex flex-col items-center justify-center gap-1.5 rounded-[12px] border-2 px-3 py-4 text-center text-sm font-semibold transition-all cursor-pointer min-h-[76px]',
                      selected
                        ? 'border-[#2D5A4C] bg-[#E9F0ED] text-[#204237]'
                        : 'border-[rgba(36,30,28,0.12)] bg-white text-[#241E1C] hover:border-[#C48B1F]'
                    )}
                  >
                    <span>{opt.label}</span>
                    {selected && <Check className="h-4 w-4 text-[#2D5A4C]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {question.options.map((opt) => {
                const selected = isSelected(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSingleSelect(opt.id)}
                    className={cn(
                      'flex items-start justify-between gap-3 rounded-[13px] border-2 p-4 text-left transition-all cursor-pointer',
                      selected
                        ? 'border-[#C48B1F] bg-[#FEF8E8]'
                        : 'border-[rgba(36,30,28,0.12)] bg-white hover:border-[#2D5A4C]/45'
                    )}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#241E1C]">{opt.label}</p>
                      {opt.description && (
                        <p className="mt-1 text-xs leading-relaxed text-[#5A524C]">
                          {opt.description}
                        </p>
                      )}
                    </div>
                    <span
                      className={cn(
                        'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                        selected
                          ? 'bg-[#F2B749] border-[#C48B1F] text-[#241E1C]'
                          : 'border-[rgba(36,30,28,0.22)]'
                      )}
                    >
                      {selected && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Controls */}
          <div className="mt-8 pt-6 border-t border-[rgba(36,30,28,0.1)] flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="goldOutline"
              onClick={handleBack}
              disabled={currentIndex === 0}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </Button>

            <div className="flex items-center gap-3">
              {currentIndex < QUIZ_QUESTIONS.length - 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="text-xs font-semibold text-[#5A524C] hover:text-[#241E1C] px-2 cursor-pointer"
                >
                  Skip for now
                </button>
              )}
              <Button variant="gold" onClick={handleNext}>
                {currentIndex === QUIZ_QUESTIONS.length - 1
                  ? 'Discover My Cuisines'
                  : 'Next Question'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
