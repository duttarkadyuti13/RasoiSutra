import React, { useMemo, useState } from 'react';
import { Check, Plus, ShoppingBasket, Trash2, X } from 'lucide-react';
import { Button, Input, Select } from '../components/ui/primitives';
import { DAYS_OF_WEEK } from '../data/mockData';
import { evaluateRecipes } from '../lib/recommendation';
import { cn, formatTime } from '../lib/utils';
import { useKitchenStore } from '../store/useKitchenStore';
import { DayOfWeek, MealSlot } from '../types';

const SLOTS: MealSlot[] = ['Breakfast', 'Lunch', 'Dinner'];

export function MealPlannerPage() {
  const recipes = useKitchenStore((s) => s.recipes);
  const pantry = useKitchenStore((s) => s.pantry);
  const preferences = useKitchenStore((s) => s.preferences);
  const mealPlan = useKitchenStore((s) => s.mealPlan);
  const shoppingList = useKitchenStore((s) => s.shoppingList);
  const assignMeal = useKitchenStore((s) => s.assignMeal);
  const removeMeal = useKitchenStore((s) => s.removeMeal);
  const openRecipeModal = useKitchenStore((s) => s.openRecipeModal);
  const addShoppingItem = useKitchenStore((s) => s.addShoppingItem);
  const toggleShoppingItem = useKitchenStore((s) => s.toggleShoppingItem);
  const removeShoppingItem = useKitchenStore((s) => s.removeShoppingItem);
  const clearCheckedShopping = useKitchenStore((s) => s.clearCheckedShopping);

  const [pickingSlot, setPickingSlot] = useState<{ day: DayOfWeek; slot: MealSlot } | null>(null);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(recipes[0]?.id ?? '');
  const [manualItem, setManualItem] = useState('');
  const [manualQty, setManualQty] = useState('');
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const recipeMap = useMemo(() => {
    const map = new Map<string, (typeof recipes)[number]>();
    recipes.forEach((r) => map.set(r.id, r));
    return map;
  }, [recipes]);

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickingSlot || !selectedRecipeId) return;
    assignMeal(pickingSlot.day, pickingSlot.slot, selectedRecipeId, 2);
    setPickingSlot(null);
  };

  const handleSyncMissing = () => {
    let added = 0;
    const plannedRecipes = mealPlan
      .map((entry) => recipeMap.get(entry.recipeId))
      .filter((r): r is NonNullable<typeof r> => Boolean(r));
    const evals = evaluateRecipes(plannedRecipes, pantry, preferences);
    evals.forEach((rec) => {
      rec.missingIngredients.forEach((name) => {
        const ing = rec.recipe.ingredients.find((i) => i.name === name);
        const already = shoppingList.some(
          (item) => item.name.toLowerCase() === name.toLowerCase()
        );
        if (!already) {
          addShoppingItem(name, ing?.amount || 'As needed', rec.recipe.title);
          added += 1;
        }
      });
    });
    setSyncNotice(
      added > 0
        ? `Added ${added} missing ingredient${added === 1 ? '' : 's'} from your planned week.`
        : 'All required ingredients for your planned meals are already stocked or on your list.'
    );
  };

  const handleAddManualShopping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualItem.trim()) return;
    addShoppingItem(manualItem.trim(), manualQty.trim() || '1 unit', 'Manual entry');
    setManualItem('');
    setManualQty('');
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(36,30,28,0.1)]">
        <div>
          <p className="text-sm font-semibold text-[#2D5A4C] mb-1.5">
            Weekly Planning & Shopping
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
            Meal Planner & Shopping List
          </h1>
          <p className="mt-2 text-sm text-[#5A524C] tabular-nums">
            {mealPlan.length} meals scheduled this week · {shoppingList.filter((i) => !i.checked).length} items left to buy
          </p>
        </div>

        <Button variant="gold" onClick={handleSyncMissing}>
          <ShoppingBasket className="h-4 w-4" aria-hidden="true" />
          Generate Missing Items
        </Button>
      </div>

      {syncNotice && (
        <div className="mt-5 rounded-[12px] border border-[#C48B1F]/40 bg-[#FEF8E8] px-4 py-3 text-sm text-[#241E1C] flex items-center justify-between gap-3">
          <span>{syncNotice}</span>
          <button
            type="button"
            onClick={() => setSyncNotice(null)}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Weekly Schedule */}
        <div className="xl:col-span-8 space-y-3">
          {DAYS_OF_WEEK.map((day) => {
            const entries = mealPlan.filter((m) => m.day === day);
            return (
              <div key={day} className="rs-card p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display text-lg font-semibold text-[#241E1C]">
                    {day}
                  </h2>
                  <span className="text-xs text-[#5A524C] tabular-nums">
                    {entries.length} planned
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SLOTS.map((slot) => {
                    const entry = entries.find((e) => e.slot === slot);
                    const recipe = entry ? recipeMap.get(entry.recipeId) : undefined;
                    return (
                      <div
                        key={slot}
                        className={cn(
                          'rounded-[11px] border p-3.5 min-h-[96px] flex flex-col justify-between',
                          recipe
                            ? 'bg-[#E9F0ED]/70 border-[rgba(45,90,76,0.22)]'
                            : 'bg-[#FAF8F4] border-dashed border-[rgba(36,30,28,0.18)]'
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#5A524C]">
                            {slot}
                          </span>
                          {entry && (
                            <button
                              type="button"
                              onClick={() => removeMeal(entry.id)}
                              aria-label={`Remove ${day} ${slot}`}
                              className="text-[#5A524C] hover:text-[#9E4D28] cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        {recipe ? (
                          <div className="mt-2">
                            <button
                              type="button"
                              onClick={() => openRecipeModal(recipe.id)}
                              className="text-left text-sm font-semibold text-[#241E1C] hover:text-[#2D5A4C] transition-colors cursor-pointer line-clamp-2"
                            >
                              {recipe.title}
                            </button>
                            <p className="mt-0.5 text-xs text-[#5A524C] tabular-nums">
                              {formatTime(recipe.prepMinutes + recipe.cookMinutes)} · {recipe.spiceLevel}
                            </p>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setPickingSlot({ day, slot });
                              setSelectedRecipeId(recipes[0]?.id ?? '');
                            }}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#241E1C] hover:text-[#2D5A4C] transition-colors cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5 text-[#C48B1F]" aria-hidden="true" />
                            Assign meal
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Smart Shopping List */}
        <aside className="xl:col-span-4 rs-card p-6 xl:sticky xl:top-24">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[rgba(36,30,28,0.1)]">
            <h2 className="font-display text-2xl font-semibold text-[#241E1C]">
              Shopping List
            </h2>
            {shoppingList.some((i) => i.checked) && (
              <button
                type="button"
                onClick={clearCheckedShopping}
                className="text-xs font-semibold text-[#2D5A4C] underline cursor-pointer"
              >
                Clear done
              </button>
            )}
          </div>

          <form onSubmit={handleAddManualShopping} className="mt-4 space-y-2.5">
            <Input
              value={manualItem}
              onChange={(e) => setManualItem(e.target.value)}
              placeholder="Add grocery item..."
              aria-label="Grocery item name"
            />
            <div className="flex gap-2">
              <Input
                value={manualQty}
                onChange={(e) => setManualQty(e.target.value)}
                placeholder="Qty (optional)"
                aria-label="Grocery quantity"
              />
              <Button type="submit" variant="gold" size="sm">
                Add
              </Button>
            </div>
          </form>

          {shoppingList.length === 0 ? (
            <p className="mt-6 text-sm text-[#5A524C] text-center py-6">
              Your shopping list is empty. Add items above or click &ldquo;Generate Missing Items&rdquo;.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-[rgba(36,30,28,0.08)] max-h-[420px] overflow-y-auto">
              {shoppingList.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <button
                    type="button"
                    onClick={() => toggleShoppingItem(item.id)}
                    className="flex items-start gap-3 text-left flex-1 cursor-pointer"
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors',
                        item.checked
                          ? 'bg-[#2D5A4C] border-[#2D5A4C] text-white'
                          : 'border-[rgba(36,30,28,0.28)] bg-white'
                      )}
                    >
                      {item.checked && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          'text-sm font-medium',
                          item.checked ? 'text-[#786E68] line-through' : 'text-[#241E1C]'
                        )}
                      >
                        {item.name}
                      </p>
                      <p className="text-xs text-[#5A524C]">
                        {item.quantity}
                        {item.sourceRecipe ? ` · ${item.sourceRecipe}` : ''}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeShoppingItem(item.id)}
                    aria-label={`Remove ${item.name} from shopping list`}
                    className="p-1 text-[#5A524C] hover:text-[#9E4D28] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      {/* Assign Meal Dialog */}
      {pickingSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="assign-meal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickingSlot(null);
          }}
        >
          <form
            onSubmit={handleAssignSubmit}
            className="w-full max-w-md rounded-[18px] bg-[#FAF8F4] p-6 border border-[rgba(36,30,28,0.14)] shadow-2xl space-y-4"
          >
            <h3 id="assign-meal-title" className="font-display text-2xl font-semibold text-[#241E1C]">
              Schedule {pickingSlot.day} {pickingSlot.slot}
            </h3>
            <div>
              <label className="block text-xs font-medium text-[#5A524C] mb-1.5">
                Choose a recipe
              </label>
              <Select
                value={selectedRecipeId}
                onChange={(e) => setSelectedRecipeId(e.target.value)}
              >
                {recipes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title} ({r.cuisine} · {formatTime(r.prepMinutes + r.cookMinutes)})
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <Button variant="goldOutline" size="sm" onClick={() => setPickingSlot(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="gold" size="sm">
                Schedule Meal
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
