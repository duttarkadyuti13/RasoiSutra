import React, { useMemo, useState } from 'react';
import { ASSETS } from '../../data/assets';
import { evaluateRecipes } from '../../lib/recommendation';
import { useKitchenStore } from '../../store/useKitchenStore';
import { CuisineType, SpiceLevel } from '../../types';
import { Button, SectionHeading } from '../ui/primitives';
import { SafeImage } from '../ui/SafeImage';

export function PersonalisationSection() {
  const pantry = useKitchenStore((s) => s.pantry);
  const recipes = useKitchenStore((s) => s.recipes);
  const openRecipeModal = useKitchenStore((s) => s.openRecipeModal);

  const [demoCuisine, setDemoCuisine] = useState<CuisineType>('Bengali');
  const [demoSpice, setDemoSpice] = useState<SpiceLevel>('Mild');
  const [demoFav, setDemoFav] = useState<'Potatoes' | 'Paneer' | 'Tomatoes'>('Potatoes');

  const topMatch = useMemo(() => {
    const ranked = evaluateRecipes(recipes, pantry, {
      name: 'Demo',
      householdType: 'Couple',
      preferredCuisines: [demoCuisine],
      maxCookMinutes: 35,
      spiceLevel: demoSpice,
      favouriteIngredients: [demoFav],
      dislikedIngredients: [],
      dietaryFocus: 'All Vegetarian',
    });
    return ranked[0];
  }, [recipes, pantry, demoCuisine, demoSpice, demoFav]);

  return (
    <section
      id="personalisation"
      className="py-20 sm:py-24 bg-[#FDF1E9] border-y border-[rgba(224,122,63,0.18)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="Personalisation & Taste Logic"
              title="See exactly why a recipe fits your kitchen."
              description="As you build your profile, RasoiSutra prioritises dishes that respect your regional comfort, spice tolerance, and favourite ingredients. In this prototype, matching runs on transparent rules — ready for adaptive learning once connected to a backend."
            />

            <div className="mt-8 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#241E1C] mb-2">
                  Try a cuisine preference
                </p>
                <div className="flex flex-wrap gap-2">
                  {(['Bengali', 'North Indian', 'Gujarati', 'South Indian'] as CuisineType[]).map(
                    (cuisine) => (
                      <button
                        key={cuisine}
                        type="button"
                        onClick={() => setDemoCuisine(cuisine)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-[9px] border transition-colors cursor-pointer whitespace-nowrap ${
                          demoCuisine === cuisine
                            ? 'bg-[#2D5A4C] text-[#FAF8F4] border-[#2D5A4C]'
                            : 'bg-white text-[#241E1C] border-[rgba(36,30,28,0.16)] hover:border-[#C48B1F]'
                        }`}
                      >
                        {cuisine}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs font-semibold text-[#241E1C] mb-2">
                    Spice comfort
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(['Mild', 'Medium'] as SpiceLevel[]).map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setDemoSpice(level)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-[9px] border transition-colors cursor-pointer ${
                          demoSpice === level
                            ? 'bg-[#2D5A4C] text-[#FAF8F4] border-[#2D5A4C]'
                            : 'bg-white text-[#241E1C] border-[rgba(36,30,28,0.16)] hover:border-[#C48B1F]'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#241E1C] mb-2">
                    Favourite ingredient
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(['Potatoes', 'Paneer', 'Tomatoes'] as const).map((fav) => (
                      <button
                        key={fav}
                        type="button"
                        onClick={() => setDemoFav(fav)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-[9px] border transition-colors cursor-pointer ${
                          demoFav === fav
                            ? 'bg-[#2D5A4C] text-[#FAF8F4] border-[#2D5A4C]'
                            : 'bg-white text-[#241E1C] border-[rgba(36,30,28,0.16)] hover:border-[#C48B1F]'
                        }`}
                      >
                        {fav}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs text-[#5A524C] leading-relaxed">
              Example: when someone favours Bengali flavours, mild seasoning, and potato-based dishes, Bengali Alu Posto rises to the top alongside clear reasons — never a black-box guess.
            </p>
          </div>

          <div className="lg:col-span-6">
            {topMatch && (
              <div className="rs-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <SafeImage
                    src={topMatch.recipe.imageUrl || ASSETS.recipeAluPosto}
                    alt={topMatch.recipe.title}
                    fallbackColor={topMatch.recipe.motifColor}
                    fallbackAccent={topMatch.recipe.motifAccent}
                    fallbackTitle={topMatch.recipe.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[#2D5A4C] tabular-nums">
                    Top Prototype Match · {topMatch.recipe.cuisine} · {topMatch.recipe.spiceLevel} · {topMatch.recipe.prepMinutes + topMatch.recipe.cookMinutes} min
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#241E1C]">
                    {topMatch.recipe.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5A524C] leading-relaxed">
                    {topMatch.recipe.subtitle}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[rgba(36,30,28,0.1)]">
                    <p className="text-xs font-semibold text-[#241E1C] mb-2">
                      Why this dish ranked first
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#2D5A4C]">
                      {topMatch.reasons.map((reason) => (
                        <li key={reason} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C48B1F] shrink-0" aria-hidden="true" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#5A524C] tabular-nums">
                      {topMatch.matchedIngredients.length} of{' '}
                      {topMatch.recipe.ingredients.filter((i) => !i.optional).length} required ingredients stocked
                    </span>
                    <Button
                      variant="gold"
                      size="sm"
                      onClick={() => openRecipeModal(topMatch.recipe.id)}
                    >
                      Inspect Recipe
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
