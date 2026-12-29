import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  CalendarPlus,
  Check,
  ChefHat,
  Clock,
  Plus,
  ShoppingBasket,
  Users,
  X,
} from 'lucide-react';
import { DAYS_OF_WEEK } from '../../data/mockData';
import { evaluateRecipes } from '../../lib/recommendation';
import { cn, formatTime } from '../../lib/utils';
import { useKitchenStore } from '../../store/useKitchenStore';
import { DayOfWeek, MealSlot } from '../../types';
import { Button, Select } from '../ui/primitives';
import { SafeImage } from '../ui/SafeImage';

export function RecipeDetailModal() {
  const activeRecipeId = useKitchenStore((s) => s.activeRecipeId);
  const closeRecipeModal = useKitchenStore((s) => s.closeRecipeModal);
  const recipes = useKitchenStore((s) => s.recipes);
  const pantry = useKitchenStore((s) => s.pantry);
  const preferences = useKitchenStore((s) => s.preferences);
  const savedRecipeIds = useKitchenStore((s) => s.savedRecipeIds);
  const toggleSaveRecipe = useKitchenStore((s) => s.toggleSaveRecipe);
  const addShoppingItem = useKitchenStore((s) => s.addShoppingItem);
  const assignMeal = useKitchenStore((s) => s.assignMeal);

  const [cookingMode, setCookingMode] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Friday');
  const [selectedSlot, setSelectedSlot] = useState<MealSlot>('Dinner');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  useEffect(() => {
    setCookingMode(false);
    setCompletedSteps([]);
    setAddedNotice(null);
  }, [activeRecipeId]);

  useEffect(() => {
    if (!activeRecipeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRecipeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeRecipeId, closeRecipeModal]);

  if (!activeRecipeId) return null;

  const recipe = recipes.find((r) => r.id === activeRecipeId);
  if (!recipe) return null;

  const rec = evaluateRecipes([recipe], pantry, preferences)[0];
  const isSaved = savedRecipeIds.includes(recipe.id);
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleAddMissing = () => {
    rec.missingIngredients.forEach((name) => {
      const found = recipe.ingredients.find((i) => i.name === name);
      addShoppingItem(name, found?.amount || 'As needed', recipe.title);
    });
    setAddedNotice(
      `Added ${rec.missingIngredients.length} missing ingredient${
        rec.missingIngredients.length === 1 ? '' : 's'
      } to your shopping list.`
    );
  };

  const handlePlanMeal = () => {
    assignMeal(selectedDay, selectedSlot, recipe.id, recipe.servings);
    setAddedNotice(`Scheduled for ${selectedDay} ${selectedSlot}.`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241E1C]/60 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeRecipeModal();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[20px] bg-[#FAF8F4] border border-[rgba(36,30,28,0.14)] shadow-2xl">
        {/* Top Close Strip */}
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(36,30,28,0.1)] bg-white px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5A524C] tabular-nums min-w-0 truncate">
            <span>{recipe.cuisine}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.dietary}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.spiceLevel} Spice</span>
            <span aria-hidden="true">·</span>
            <span>{formatTime(totalMinutes)}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="goldOutline"
              size="sm"
              onClick={() => toggleSaveRecipe(recipe.id)}
            >
              <Bookmark className={cn('h-3.5 w-3.5', isSaved && 'fill-[#F2B749]')} />
              {isSaved ? 'Saved' : 'Save'}
            </Button>
            <button
              type="button"
              onClick={closeRecipeModal}
              aria-label="Close recipe dialog"
              className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-[rgba(36,30,28,0.14)] text-[#241E1C] hover:border-[#C48B1F] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 overflow-hidden rounded-[14px]">
              <SafeImage
                src={recipe.imageUrl}
                alt={recipe.title}
                fallbackColor={recipe.motifColor}
                fallbackAccent={recipe.motifAccent}
                fallbackTitle={recipe.title}
                className="h-full min-h-[220px] w-full aspect-[4/3]"
              />
            </div>

            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <h2
                  id="recipe-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#241E1C] leading-tight"
                >
                  {recipe.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A524C]">
                  {recipe.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#241E1C] tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#2D5A4C]" aria-hidden="true" />
                    Prep {recipe.prepMinutes} min · Cook {recipe.cookMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#2D5A4C]" aria-hidden="true" />
                    Serves {recipe.servings}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ChefHat className="h-3.5 w-3.5 text-[#2D5A4C]" aria-hidden="true" />
                    {recipe.difficulty}
                  </span>
                </div>

                {rec.reasons.length > 0 && (
                  <div className="mt-4 rounded-[12px] bg-[#E9F0ED] px-4 py-3 text-xs text-[#204237]">
                    <p className="font-semibold mb-1">Why RasoiSutra recommended this</p>
                    <p>{rec.reasons.join(' · ')}</p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button
                  variant="gold"
                  onClick={() => setCookingMode((prev) => !prev)}
                >
                  <ChefHat className="h-4 w-4" aria-hidden="true" />
                  {cookingMode ? 'Exit Cooking Mode' : 'Start Cooking'}
                </Button>
                {rec.missingIngredients.length > 0 && (
                  <Button variant="goldOutline" onClick={handleAddMissing}>
                    <ShoppingBasket className="h-4 w-4" aria-hidden="true" />
                    Add Missing ({rec.missingIngredients.length})
                  </Button>
                )}
              </div>
            </div>
          </div>

          {addedNotice && (
            <div className="mt-5 rounded-[10px] border border-[#C48B1F]/40 bg-[#FEF8E8] px-4 py-2.5 text-sm text-[#241E1C] flex items-center justify-between gap-3">
              <span>{addedNotice}</span>
              <button
                type="button"
                onClick={() => setAddedNotice(null)}
                className="text-xs font-semibold underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Plan this meal inline strip */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-end gap-3 rounded-[12px] bg-white border border-[rgba(36,30,28,0.1)] p-4">
            <div className="flex-1 min-w-[140px]">
              <label className="block text-xs font-medium text-[#5A524C] mb-1">
                Schedule Day
              </label>
              <Select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value as DayOfWeek)}
              >
                {DAYS_OF_WEEK.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex-1 min-w-[130px]">
              <label className="block text-xs font-medium text-[#5A524C] mb-1">
                Meal Slot
              </label>
              <Select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value as MealSlot)}
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </Select>
            </div>
            <Button variant="goldOutline" onClick={handlePlanMeal}>
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              Add to Meal Plan
            </Button>
          </div>

          {/* Ingredients & Instructions */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <h3 className="font-display text-xl font-semibold text-[#241E1C] pb-3 border-b border-[rgba(36,30,28,0.1)]">
                Ingredients
              </h3>
              <ul className="mt-4 divide-y divide-[rgba(36,30,28,0.08)]">
                {recipe.ingredients.map((ing) => {
                  const isMissing = rec.missingIngredients.includes(ing.name);
                  return (
                    <li
                      key={ing.name}
                      className="flex items-start justify-between gap-3 py-2.5 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#241E1C]">
                          {ing.name}
                          {ing.optional && (
                            <span className="ml-1.5 text-xs font-normal text-[#5A524C]">
                              (optional)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#5A524C]">{ing.amount}</p>
                      </div>
                      {isMissing ? (
                        <button
                          type="button"
                          onClick={() =>
                            addShoppingItem(ing.name, ing.amount, recipe.title)
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E4D28] border-b border-[#E07A3F] hover:text-[#241E1C] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          Missing
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-[#2D5A4C] whitespace-nowrap shrink-0">
                          {ing.optional ? 'Optional' : 'In pantry'}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              {recipe.substitutions.length > 0 && (
                <div className="mt-6 rounded-[12px] bg-[#FEF8E8] border border-[rgba(196,139,31,0.28)] p-4">
                  <p className="text-xs font-semibold text-[#241E1C] mb-2">
                    Thoughtful Substitutions
                  </p>
                  <ul className="space-y-2 text-xs leading-relaxed text-[#5A524C]">
                    {recipe.substitutions.map((sub) => (
                      <li key={sub.ingredient}>
                        <span className="font-medium text-[#241E1C]">{sub.ingredient}:</span>{' '}
                        {sub.alternative}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center justify-between pb-3 border-b border-[rgba(36,30,28,0.1)]">
                <h3 className="font-display text-xl font-semibold text-[#241E1C]">
                  {cookingMode ? 'Step-by-Step Cooking' : 'Preparation Method'}
                </h3>
                <span className="text-xs text-[#5A524C] tabular-nums">
                  {completedSteps.length}/{recipe.steps.length} done
                </span>
              </div>

              <ol className="mt-4 space-y-3">
                {recipe.steps.map((step, index) => {
                  const done = completedSteps.includes(index);
                  return (
                    <li key={index}>
                      <button
                        type="button"
                        onClick={() => toggleStep(index)}
                        className={cn(
                          'w-full flex items-start gap-3.5 rounded-[12px] border p-4 text-left transition-colors cursor-pointer',
                          done
                            ? 'bg-[#E9F0ED] border-[#2D5A4C]/30'
                            : 'bg-white border-[rgba(36,30,28,0.1)] hover:border-[#C48B1F]/60'
                        )}
                      >
                        <span
                          className={cn(
                            'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums border transition-colors',
                            done
                              ? 'bg-[#2D5A4C] border-[#2D5A4C] text-[#FAF8F4]'
                              : 'bg-[#FEF8E8] border-[#C48B1F] text-[#241E1C]'
                          )}
                        >
                          {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
                        </span>
                        <span
                          className={cn(
                            'text-sm leading-relaxed',
                            done ? 'text-[#2D5A4C] line-through' : 'text-[#241E1C]'
                          )}
                        >
                          {step}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
