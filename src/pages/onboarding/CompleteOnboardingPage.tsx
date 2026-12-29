import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/ui/primitives';
import { getWelcomeGreetingForCuisine } from '../../lib/cuisinePredictor';
import { useAuthStore } from '../../store/useAuthStore';
import { useKitchenStore } from '../../store/useKitchenStore';
import { SpiceLevel } from '../../types';

export function CompleteOnboardingPage() {
  const navigate = useNavigate();
  const currentUser = useAuthStore((s) => s.currentUser);
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);
  const updatePreferences = useKitchenStore((s) => s.updatePreferences);

  const primaryCuisine = currentUser?.confirmedCuisines[0];
  const greeting = getWelcomeGreetingForCuisine(
    primaryCuisine,
    currentUser?.firstName || 'Chef'
  );

  const handleEnterDashboard = () => {
    if (currentUser) {
      const spiceMap: Record<string, SpiceLevel> = {
        'very-mild': 'Mild',
        mild: 'Mild',
        medium: 'Medium',
        hot: 'Spicy',
        'extremely-spicy': 'Spicy',
      };
      updatePreferences({
        name: currentUser.firstName,
        preferredCuisines:
          currentUser.confirmedCuisines.length > 0
            ? currentUser.confirmedCuisines
            : ['Bengali', 'North Indian'],
        spiceLevel: spiceMap[currentUser.quizAnswers.spice || 'mild'] || 'Mild',
        maxCookMinutes: Number(currentUser.quizAnswers.cookTime) || 30,
        favouriteIngredients:
          currentUser.quizAnswers.ingredients.length > 0
            ? currentUser.quizAnswers.ingredients.slice(0, 6)
            : ['Potatoes', 'Fresh Coriander'],
      });
    }
    completeOnboarding();
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#2D5A4C] text-[#FAF8F4] flex items-center justify-center px-5 py-16">
      <div className="max-w-xl w-full rounded-[22px] bg-[#FAF8F4] text-[#241E1C] p-8 sm:p-11 border border-[rgba(242,183,73,0.4)] shadow-2xl text-center">
        <CheckCircle2 className="h-12 w-12 text-[#2D5A4C] mx-auto" aria-hidden="true" />
        <p className={`mt-4 text-xl font-semibold text-[#E07A3F] ${greeting.className || ''}`}>
          {greeting.text}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
          Your Kitchen Journey Starts Here!
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5A524C] leading-relaxed">
          Your RasoiSutra food profile is ready. Let&apos;s discover what you can cook.
        </p>

        {currentUser && (
          <div className="mt-7 rounded-[14px] bg-[#F4EFE7] border border-[rgba(36,30,28,0.1)] p-5 text-left space-y-2.5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-[#5A524C]">Confirmed Cuisines</span>
              <span className="font-semibold text-[#241E1C] text-right">
                {currentUser.confirmedCuisines.join(', ') || 'Not set'}
              </span>
            </div>
            {currentUser.location && currentUser.location.city !== 'Not specified' && (
              <div className="flex justify-between gap-4">
                <span className="text-[#5A524C]">Kitchen Location</span>
                <span className="font-semibold text-[#241E1C] text-right">
                  {currentUser.location.city}, {currentUser.location.state}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="mt-8">
          <Button variant="gold" size="lg" className="w-full sm:w-auto" onClick={handleEnterDashboard}>
            Enter My Dashboard
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
