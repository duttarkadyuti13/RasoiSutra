import React, { useState } from 'react';
import { Plus, RotateCcw, X } from 'lucide-react';
import { Button, Input, Select } from '../components/ui/primitives';
import { TOP_20_CUISINES } from '../data/onboardingData';
import { cn } from '../lib/utils';
import { useAuthStore } from '../store/useAuthStore';
import { useKitchenStore } from '../store/useKitchenStore';
import { CuisineType, SpiceLevel, UserPreferences } from '../types';

export function PreferencesPage() {
  const preferences = useKitchenStore((s) => s.preferences);
  const updatePreferences = useKitchenStore((s) => s.updatePreferences);
  const resetToDemoData = useKitchenStore((s) => s.resetToDemoData);
  const currentUser = useAuthStore((s) => s.currentUser);
  const updateConfirmedCuisinesDirect = useAuthStore((s) => s.updateConfirmedCuisinesDirect);

  const [favInput, setFavInput] = useState('');
  const [dislikeInput, setDislikeInput] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const activeCuisines =
    currentUser?.confirmedCuisines && currentUser.confirmedCuisines.length > 0
      ? currentUser.confirmedCuisines
      : preferences.preferredCuisines;

  const toggleCuisine = (cuisine: CuisineType) => {
    const exists = activeCuisines.includes(cuisine);
    if (!exists && activeCuisines.length >= 5) {
      setNotice('You can select up to 5 top cuisines. Deselect one to swap.');
      return;
    }
    const next = exists
      ? activeCuisines.filter((c) => c !== cuisine)
      : [...activeCuisines, cuisine];
    if (next.length === 0) return;
    updatePreferences({ preferredCuisines: next });
    updateConfirmedCuisinesDirect(next);
    setNotice('Cuisine preferences saved.');
  };

  const addFavourite = (e: React.FormEvent) => {
    e.preventDefault();
    const val = favInput.trim();
    if (!val || preferences.favouriteIngredients.includes(val)) return;
    updatePreferences({
      favouriteIngredients: [...preferences.favouriteIngredients, val],
    });
    setFavInput('');
    setNotice(`Added "${val}" to favourite ingredients.`);
  };

  const removeFavourite = (val: string) => {
    updatePreferences({
      favouriteIngredients: preferences.favouriteIngredients.filter((i) => i !== val),
    });
  };

  const addDisliked = (e: React.FormEvent) => {
    e.preventDefault();
    const val = dislikeInput.trim();
    if (!val || preferences.dislikedIngredients.includes(val)) return;
    updatePreferences({
      dislikedIngredients: [...preferences.dislikedIngredients, val],
    });
    setDislikeInput('');
    setNotice(`Added "${val}" to disliked ingredients.`);
  };

  const removeDisliked = (val: string) => {
    updatePreferences({
      dislikedIngredients: preferences.dislikedIngredients.filter((i) => i !== val),
    });
  };

  const handleReset = () => {
    resetToDemoData();
    setNotice('Restored initial demo pantry, meal plan, and preferences.');
  };

  return (
    <div className="mx-auto max-w-[960px] px-5 py-10 sm:px-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[rgba(36,30,28,0.1)]">
        <div>
          <p className="text-sm font-semibold text-[#2D5A4C] mb-1.5">
            Profile & Taste Configuration
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
            Kitchen Preferences
          </h1>
          <p className="mt-2 text-sm text-[#5A524C]">
            Every change immediately re-ranks your recipes across the Dashboard and Discover views.
          </p>
        </div>

        <Button variant="goldOutline" size="sm" onClick={handleReset}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Demo Data
        </Button>
      </div>

      {notice && (
        <div className="mt-5 rounded-[10px] border border-[#2D5A4C]/25 bg-[#E9F0ED] px-4 py-2.5 text-sm text-[#204237] flex items-center justify-between">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="mt-8 space-y-6">
        {/* Profile basics */}
        <section className="rs-card p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#241E1C]">
            Household Basics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#5A524C] mb-1">
                First name
              </label>
              <Input
                value={preferences.name}
                onChange={(e) => updatePreferences({ name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5A524C] mb-1">
                Household type
              </label>
              <Select
                value={preferences.householdType}
                onChange={(e) =>
                  updatePreferences({
                    householdType: e.target.value as UserPreferences['householdType'],
                  })
                }
              >
                <option value="Solo / Student">Solo / Student</option>
                <option value="Working Professional">Working Professional</option>
                <option value="Couple">Couple</option>
                <option value="Family">Family</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5A524C] mb-1">
                Dietary focus
              </label>
              <Select
                value={preferences.dietaryFocus}
                onChange={(e) =>
                  updatePreferences({
                    dietaryFocus: e.target.value as UserPreferences['dietaryFocus'],
                  })
                }
              >
                <option value="All Vegetarian">All Vegetarian</option>
                <option value="Vegan Friendly">Vegan Friendly</option>
                <option value="Open to All">Open to All</option>
              </Select>
            </div>
          </div>
        </section>

        {/* Preferred Cuisines */}
        <section className="rs-card p-6">
          <h2 className="font-display text-xl font-semibold text-[#241E1C]">
            Preferred Cuisines
          </h2>
          <p className="mt-1 text-sm text-[#5A524C] tabular-nums">
            Select up to 5 cuisines you reach for most often ({activeCuisines.length} / 5 selected).
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {TOP_20_CUISINES.map((cuisine) => {
              const active = activeCuisines.includes(cuisine.name);
              return (
                <button
                  key={cuisine.name}
                  type="button"
                  onClick={() => toggleCuisine(cuisine.name)}
                  className={cn(
                    'px-4 py-2 text-sm font-semibold rounded-[10px] border transition-colors cursor-pointer',
                    active
                      ? 'bg-[#2D5A4C] text-[#FAF8F4] border-[#2D5A4C]'
                      : 'bg-white text-[#241E1C] border-[rgba(36,30,28,0.16)] hover:border-[#C48B1F]'
                  )}
                >
                  {cuisine.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* Spice & Cooking Time */}
        <section className="rs-card p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#241E1C]">
              Spice Preference
            </h2>
            <p className="mt-1 text-sm text-[#5A524C]">
              Guides default seasoning comfort in recommendations.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(['Mild', 'Medium', 'Spicy'] as SpiceLevel[]).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => {
                    updatePreferences({ spiceLevel: level });
                    setNotice(`Spice preference set to ${level}.`);
                  }}
                  className={cn(
                    'px-4 py-2 text-sm font-semibold rounded-[10px] border transition-colors cursor-pointer',
                    preferences.spiceLevel === level
                      ? 'bg-[#F2B749] text-[#241E1C] border-[#D99E26]'
                      : 'bg-white text-[#241E1C] border-[rgba(36,30,28,0.16)] hover:border-[#C48B1F]'
                  )}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-[#241E1C]">
              Default Cooking Time Limit
            </h2>
            <p className="mt-1 text-sm text-[#5A524C] tabular-nums">
              Current target: up to {preferences.maxCookMinutes} minutes
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[20, 25, 30, 45, 60].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => {
                    updatePreferences({ maxCookMinutes: mins });
                    setNotice(`Default cooking time set to ${mins} minutes.`);
                  }}
                  className={cn(
                    'px-3.5 py-2 text-sm font-semibold rounded-[10px] border tabular-nums transition-colors cursor-pointer',
                    preferences.maxCookMinutes === mins
                      ? 'bg-[#2D5A4C] text-[#FAF8F4] border-[#2D5A4C]'
                      : 'bg-white text-[#241E1C] border-[rgba(36,30,28,0.16)] hover:border-[#C48B1F]'
                  )}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Favourites & Dislikes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <section className="rs-card p-6">
            <h2 className="font-display text-xl font-semibold text-[#241E1C]">
              Favourite Ingredients
            </h2>
            <form onSubmit={addFavourite} className="mt-3 flex gap-2">
              <Input
                value={favInput}
                onChange={(e) => setFavInput(e.target.value)}
                placeholder="e.g., Potatoes, Paneer"
              />
              <Button type="submit" variant="gold" size="sm">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
            <ul className="mt-4 divide-y divide-[rgba(36,30,28,0.08)]">
              {preferences.favouriteIngredients.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-2 text-sm text-[#241E1C]"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => removeFavourite(item)}
                    aria-label={`Remove ${item} from favourites`}
                    className="text-[#5A524C] hover:text-[#9E4D28] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="rs-card p-6">
            <h2 className="font-display text-xl font-semibold text-[#241E1C]">
              Disliked Ingredients
            </h2>
            <form onSubmit={addDisliked} className="mt-3 flex gap-2">
              <Input
                value={dislikeInput}
                onChange={(e) => setDislikeInput(e.target.value)}
                placeholder="e.g., Mushrooms, Bitter Gourd"
              />
              <Button type="submit" variant="goldOutline" size="sm">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
            <ul className="mt-4 divide-y divide-[rgba(36,30,28,0.08)]">
              {preferences.dislikedIngredients.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-2 text-sm text-[#241E1C]"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => removeDisliked(item)}
                    aria-label={`Remove ${item} from disliked ingredients`}
                    className="text-[#5A524C] hover:text-[#2D5A4C] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
