import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { RecipeCard } from '../components/recipe/RecipeCard';
import { Button, Input, Select } from '../components/ui/primitives';
import { CUISINE_OPTIONS } from '../data/mockData';
import { evaluateRecipes } from '../lib/recommendation';
import { cn } from '../lib/utils';
import { useKitchenStore } from '../store/useKitchenStore';
import { CuisineType, SpiceLevel } from '../types';

export function DiscoverPage() {
  const pantry = useKitchenStore((s) => s.pantry);
  const recipes = useKitchenStore((s) => s.recipes);
  const preferences = useKitchenStore((s) => s.preferences);
  const savedRecipeIds = useKitchenStore((s) => s.savedRecipeIds);
  const openRecipeModal = useKitchenStore((s) => s.openRecipeModal);
  const toggleSaveRecipe = useKitchenStore((s) => s.toggleSaveRecipe);

  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState<'All' | CuisineType>('All');
  const [spice, setSpice] = useState<'All' | SpiceLevel>('All');
  const [maxMinutes, setMaxMinutes] = useState<number>(60);
  const [onlyReady, setOnlyReady] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);

  const recommendations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return evaluateRecipes(recipes, pantry, preferences).filter((rec) => {
      const r = rec.recipe;
      const total = r.prepMinutes + r.cookMinutes;
      const matchSearch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.name.toLowerCase().includes(q));
      const matchCuisine = cuisine === 'All' || r.cuisine === cuisine;
      const matchSpice = spice === 'All' || r.spiceLevel === spice;
      const matchTime = total <= maxMinutes;
      const matchReady = !onlyReady || rec.missingIngredients.length === 0;
      const matchSaved = !onlySaved || savedRecipeIds.includes(r.id);
      return (
        matchSearch &&
        matchCuisine &&
        matchSpice &&
        matchTime &&
        matchReady &&
        matchSaved
      );
    });
  }, [
    recipes,
    pantry,
    preferences,
    search,
    cuisine,
    spice,
    maxMinutes,
    onlyReady,
    onlySaved,
    savedRecipeIds,
  ]);

  const resetAll = () => {
    setSearch('');
    setCuisine('All');
    setSpice('All');
    setMaxMinutes(60);
    setOnlyReady(false);
    setOnlySaved(false);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12">
      <div className="pb-8 border-b border-[rgba(36,30,28,0.1)]">
        <p className="text-sm font-semibold text-[#2D5A4C] mb-1.5">
          Personalised Recipe Discovery
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
          Discover What You Can Cook
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5A524C]">
          Every recipe is scored transparently against your {pantry.length} stocked pantry ingredients, use-soon produce, and saved preferences.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mt-8 rs-card p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5A524C]"
              aria-hidden="true"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dish or ingredient (e.g., Potato, Spinach, Dal)"
              aria-label="Search recipes"
              className="pl-10"
            />
          </div>

          <div className="md:col-span-3">
            <Select
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value as 'All' | CuisineType)}
              aria-label="Cuisine filter"
            >
              <option value="All">All Cuisines</option>
              {CUISINE_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>

          <div className="md:col-span-2">
            <Select
              value={spice}
              onChange={(e) => setSpice(e.target.value as 'All' | SpiceLevel)}
              aria-label="Spice filter"
            >
              <option value="All">Any Spice</option>
              <option value="Mild">Mild</option>
              <option value="Medium">Medium</option>
              <option value="Spicy">Spicy</option>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Select
              value={maxMinutes}
              onChange={(e) => setMaxMinutes(Number(e.target.value))}
              aria-label="Max cooking time"
            >
              <option value={20}>Up to 20 min</option>
              <option value={25}>Up to 25 min</option>
              <option value={30}>Up to 30 min</option>
              <option value={45}>Up to 45 min</option>
              <option value={60}>Any duration</option>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[rgba(36,30,28,0.08)]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyReady((v) => !v)}
              className={cn(
                'px-3.5 py-1.5 text-xs font-semibold rounded-[8px] border transition-colors cursor-pointer',
                onlyReady
                  ? 'bg-[#2D5A4C] text-[#FAF8F4] border-[#2D5A4C]'
                  : 'bg-white text-[#241E1C] border-[rgba(36,30,28,0.16)] hover:border-[#C48B1F]'
              )}
            >
              Only Ready to Cook
            </button>
            <button
              type="button"
              onClick={() => setOnlySaved((v) => !v)}
              className={cn(
                'px-3.5 py-1.5 text-xs font-semibold rounded-[8px] border transition-colors cursor-pointer',
                onlySaved
                  ? 'bg-[#2D5A4C] text-[#FAF8F4] border-[#2D5A4C]'
                  : 'bg-white text-[#241E1C] border-[rgba(36,30,28,0.16)] hover:border-[#C48B1F]'
              )}
            >
              Saved ({savedRecipeIds.length})
            </button>
          </div>

          <p className="text-xs text-[#5A524C] tabular-nums">
            Showing <span className="font-semibold text-[#241E1C]">{recommendations.length}</span> recipe{recommendations.length === 1 ? '' : 's'}
          </p>
        </div>
      </div>

      {/* Results Grid */}
      {recommendations.length === 0 ? (
        <div className="mt-10 rs-card p-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#241E1C]">
            No matching recipes found
          </h2>
          <p className="mt-2 text-sm text-[#5A524C]">
            Try relaxing your time limit, cuisine filter, or ready-to-cook switch.
          </p>
          <div className="mt-5">
            <Button variant="goldOutline" onClick={resetAll}>
              Reset All Filters
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec) => (
            <RecipeCard
              key={rec.recipe.id}
              recommendation={rec}
              onSelect={openRecipeModal}
              isSaved={savedRecipeIds.includes(rec.recipe.id)}
              onToggleSave={toggleSaveRecipe}
            />
          ))}
        </div>
      )}
    </div>
  );
}
