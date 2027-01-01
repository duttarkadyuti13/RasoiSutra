import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Camera,
  Compass,
  MessageSquare,
  Plus,
  ShoppingBasket,
  Utensils,
} from 'lucide-react';
import { FinalCtaSection } from '../components/landing/FinalCtaSection';
import { EmptyPantryState } from '../components/pantry/EmptyPantryState';
import { RecipeCard } from '../components/recipe/RecipeCard';
import { Button, Input } from '../components/ui/primitives';
import { INGREDIENT_CATEGORIES } from '../data/mockData';
import { evaluateRecipes } from '../lib/recommendation';
import { formatTime, getGreeting } from '../lib/utils';
import { useAuthStore } from '../store/useAuthStore';
import { useKitchenStore } from '../store/useKitchenStore';
import { IngredientCategory } from '../types';

export function DashboardPage({ onOpenUpload }: { onOpenUpload: () => void }) {
  const navigate = useNavigate();
  const currentUser = useAuthStore((s) => s.currentUser);
  const pantry = useKitchenStore((s) => s.pantry);
  const recipes = useKitchenStore((s) => s.recipes);
  const preferences = useKitchenStore((s) => s.preferences);
  const mealPlan = useKitchenStore((s) => s.mealPlan);
  const shoppingList = useKitchenStore((s) => s.shoppingList);
  const savedRecipeIds = useKitchenStore((s) => s.savedRecipeIds);
  const addPantryItem = useKitchenStore((s) => s.addPantryItem);
  const sendAssistantPrompt = useKitchenStore((s) => s.sendAssistantPrompt);
  const openRecipeModal = useKitchenStore((s) => s.openRecipeModal);
  const toggleSaveRecipe = useKitchenStore((s) => s.toggleSaveRecipe);

  const [newName, setNewName] = useState('');
  const [newQty, setNewQty] = useState('');
  const [newCategory, setNewCategory] = useState<IngredientCategory>('Vegetables');
  const [timeLimit, setTimeLimit] = useState<number>(preferences.maxCookMinutes);
  const [cuisineFilter, setCuisineFilter] = useState<string>('All');
  const [addedBanner, setAddedBanner] = useState<string | null>(null);

  const displayName = currentUser?.firstName || preferences.name;
  const activeCuisines =
    currentUser?.confirmedCuisines && currentUser.confirmedCuisines.length > 0
      ? currentUser.confirmedCuisines
      : preferences.preferredCuisines;

  const useSoonItems = useMemo(
    () => pantry.filter((item) => item.freshness === 'Use Soon'),
    [pantry]
  );

  const ranked = useMemo(() => {
    return evaluateRecipes(recipes, pantry, {
      ...preferences,
      preferredCuisines: activeCuisines,
      maxCookMinutes: timeLimit,
    }).filter((rec) => {
      const withinTime = rec.recipe.prepMinutes + rec.recipe.cookMinutes <= timeLimit;
      const matchesCuisine =
        cuisineFilter === 'All' || rec.recipe.cuisine === cuisineFilter;
      return withinTime && matchesCuisine;
    });
  }, [recipes, pantry, preferences, activeCuisines, timeLimit, cuisineFilter]);

  const upcomingMeals = useMemo(() => {
    return mealPlan.slice(0, 3).map((entry) => ({
      ...entry,
      recipe: recipes.find((r) => r.id === entry.recipeId),
    }));
  }, [mealPlan, recipes]);

  const uncheckedShoppingCount = shoppingList.filter((i) => !i.checked).length;

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addPantryItem({
      name: newName.trim(),
      quantity: newQty.trim() || '1 unit',
      category: newCategory,
      freshness: 'Fresh',
      daysUntilUse: 5,
    });
    setAddedBanner(`Added ${newName.trim()} to your pantry.`);
    setNewName('');
    setNewQty('');
  };

  const handleAskQuick = (prompt: string) => {
    sendAssistantPrompt(prompt);
    navigate('/assistant');
  };

  return (
    <div className="flex flex-col">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12">
        {/* A. Personalised Welcome */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[rgba(36,30,28,0.1)]">
          <div>
            <p className="text-sm font-semibold text-[#2D5A4C] mb-1.5">
              Personal Kitchen Dashboard
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
              {getGreeting()}, {displayName}!
            </h1>
            <p className="mt-2 text-sm text-[#5A524C]">
              Ready to discover something delicious today?
              {currentUser?.location?.city &&
              currentUser.location.city !== 'Not specified'
                ? ` · Cooking from ${currentUser.location.city}, ${currentUser.location.state}`
                : ''}
            </p>
          </div>

          {/* C. Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Link to="/pantry">
              <Button variant="goldOutline" size="sm">
                <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
                Explore My Pantry
              </Button>
            </Link>
            <Link to="/discover">
              <Button variant="goldOutline" size="sm">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Discover Recipes
              </Button>
            </Link>
            <Button variant="goldOutline" size="sm" onClick={onOpenUpload}>
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              Upload Ingredients
            </Button>
            <Link to="/assistant">
              <Button variant="gold" size="sm">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                Ask Assistant
              </Button>
            </Link>
          </div>
        </div>

        {/* B. Cuisine Preference Overview */}
        <div className="mt-7 rounded-[16px] bg-[#FEF8E8] border border-[rgba(196,139,31,0.3)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#6B4E13] mb-1">
              Your Confirmed Top Cuisines
            </p>
            <p className="text-sm sm:text-base font-medium text-[#241E1C]">
              {activeCuisines.join(' · ')}
            </p>
          </div>
          <Link to="/preferences" className="shrink-0">
            <Button variant="goldOutline" size="sm">
              Edit Preferences
            </Button>
          </Link>
        </div>

        {/* Live Snapshot Numbers */}
        <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/pantry" className="rs-card rs-card-interactive p-5">
            <p className="text-xs font-medium text-[#5A524C]">Total Ingredients</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#241E1C] tabular-nums">
              {pantry.length}
            </p>
            <p className="mt-1 text-xs text-[#2D5A4C]">Recently updated →</p>
          </Link>

          <Link to="/pantry" className="rs-card-warm p-5 block hover:border-[#C48B1F] transition-colors">
            <p className="text-xs font-medium text-[#6B4E13]">Needs Attention</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#241E1C] tabular-nums">
              {useSoonItems.length}
            </p>
            <p className="mt-1 text-xs text-[#6B4E13]">Use first →</p>
          </Link>

          <Link to="/planner" className="rs-card rs-card-interactive p-5">
            <p className="text-xs font-medium text-[#5A524C]">Planned Meals</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#241E1C] tabular-nums">
              {mealPlan.length}
            </p>
            <p className="mt-1 text-xs text-[#2D5A4C] inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Meal Planner
            </p>
          </Link>

          <Link to="/planner" className="rs-card rs-card-interactive p-5">
            <p className="text-xs font-medium text-[#5A524C]">Shopping To Buy</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#241E1C] tabular-nums">
              {uncheckedShoppingCount}
            </p>
            <p className="mt-1 text-xs text-[#2D5A4C] inline-flex items-center gap-1">
              <ShoppingBasket className="h-3.5 w-3.5" aria-hidden="true" />
              Open list
            </p>
          </Link>
        </div>

        {/* E. Empty State vs. Quick Add & Use-First Suggestions */}
        {pantry.length === 0 ? (
          <div className="mt-8">
            <EmptyPantryState
              onAddFirstIngredient={() => navigate('/pantry#add-ingredient')}
              onOpenUpload={onOpenUpload}
            />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleQuickAdd}
              className="lg:col-span-7 rs-card p-6 flex flex-col justify-between"
            >
              <div>
                <h2 className="font-display text-xl font-semibold text-[#241E1C]">
                  Quick Add Ingredient
                </h2>
                <p className="mt-1 text-sm text-[#5A524C]">
                  Log fresh produce or staples — your recommendations update right away.
                </p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ingredient name"
                    aria-label="Ingredient name"
                  />
                  <Input
                    value={newQty}
                    onChange={(e) => setNewQty(e.target.value)}
                    placeholder="Quantity (e.g., 500 g)"
                    aria-label="Quantity"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as IngredientCategory)}
                    aria-label="Category"
                    className="w-full rounded-[10px] border border-[rgba(36,30,28,0.18)] bg-white px-3.5 py-2.5 text-sm text-[#241E1C] min-h-[42px]"
                  >
                    {INGREDIENT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#2D5A4C] font-medium">
                  {addedBanner || 'Saved locally in your browser'}
                </span>
                <Button type="submit" variant="gold" size="sm">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add to Pantry
                </Button>
              </div>
            </form>

            <div className="lg:col-span-5 rs-card-forest p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#F2B749] mb-1">
                  Use-First Suggestions
                </p>
                <h2 className="font-display text-xl font-semibold text-[#FAF8F4]">
                  Ingredients needing attention
                </h2>
                {useSoonItems.length === 0 ? (
                  <p className="mt-3 text-sm text-[#DED7CD]">
                    All recorded ingredients are Fresh or Staple right now.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-[rgba(250,248,244,0.14)]">
                    {useSoonItems.slice(0, 4).map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between py-2.5 text-sm"
                      >
                        <span className="font-medium text-[#FAF8F4]">{item.name}</span>
                        <span className="text-xs text-[#F2B749] tabular-nums">
                          {item.quantity}
                          {item.daysUntilUse !== undefined
                            ? ` · ~${item.daysUntilUse}d`
                            : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5">
                <Link to="/pantry">
                  <Button variant="goldOutlineLight" size="sm">
                    Review Pantry
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* D. Personalised Recipe Recommendations */}
        <div className="mt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241E1C]">
                Personalised Recipe Recommendations
              </h2>
              <p className="mt-1 text-sm text-[#5A524C]">
                {pantry.length === 0
                  ? 'Explore dishes matching your cuisines — add pantry ingredients to rank by what you have.'
                  : 'Matched to your confirmed cuisines, stocked pantry, and cooking time.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={cuisineFilter}
                onChange={(e) => setCuisineFilter(e.target.value)}
                aria-label="Filter by cuisine"
                className="rounded-[10px] border border-[rgba(36,30,28,0.16)] bg-white px-3.5 py-2 text-sm text-[#241E1C] min-h-[40px]"
              >
                <option value="All">All Cuisines</option>
                {activeCuisines.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1 rounded-[10px] border border-[rgba(36,30,28,0.14)] bg-white p-1">
                {[20, 25, 30, 45].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setTimeLimit(mins)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-[7px] tabular-nums transition-colors cursor-pointer ${
                      timeLimit === mins
                        ? 'bg-[#2D5A4C] text-[#FAF8F4]'
                        : 'text-[#5A524C] hover:text-[#241E1C]'
                    }`}
                  >
                    ≤ {mins}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          {ranked.length === 0 ? (
            <div className="rs-card p-10 text-center">
              <p className="font-display text-xl font-semibold text-[#241E1C]">
                No recipes match that filter yet
              </p>
              <p className="mt-2 text-sm text-[#5A524C]">
                Try widening your time limit or selecting All Cuisines.
              </p>
              <div className="mt-5">
                <Button
                  variant="goldOutline"
                  onClick={() => {
                    setTimeLimit(45);
                    setCuisineFilter('All');
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ranked.slice(0, 6).map((rec) => (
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

        {/* G. Meal Planning Preview & H. Quick Assistant Prompts */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rs-card p-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[rgba(36,30,28,0.1)]">
              <h2 className="font-display text-xl font-semibold text-[#241E1C]">
                Upcoming Planned Meals
              </h2>
              <Link
                to="/planner"
                className="text-xs font-semibold text-[#2D5A4C] border-b border-[#C48B1F] hover:text-[#241E1C]"
              >
                Open Meal Planner
              </Link>
            </div>
            {upcomingMeals.length === 0 ? (
              <p className="mt-4 text-sm text-[#5A524C]">
                No meals scheduled yet. Visit Meal Planner to map out your week.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[rgba(36,30,28,0.08)]">
                {upcomingMeals.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#241E1C]">
                        {entry.recipe?.title || 'Planned Dish'}
                      </p>
                      <p className="text-xs text-[#5A524C]">
                        {entry.day} · {entry.slot}
                      </p>
                    </div>
                    {entry.recipe && (
                      <span className="text-xs text-[#2D5A4C] tabular-nums">
                        {formatTime(entry.recipe.prepMinutes + entry.recipe.cookMinutes)}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-5 rs-card-terracotta-soft p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#9E4D28] mb-1">
                AI Kitchen Assistant (Prototype)
              </p>
              <h2 className="font-display text-xl font-semibold text-[#241E1C]">
                Ask about dinner tonight
              </h2>
              <div className="mt-4 space-y-2">
                {[
                  'What can I cook today?',
                  'Suggest something Bengali and mild.',
                  'What should I use first?',
                ].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleAskQuick(prompt)}
                    className="w-full text-left rounded-[10px] border border-[rgba(36,30,28,0.12)] bg-white px-3.5 py-2.5 text-xs font-medium text-[#241E1C] hover:border-[#C48B1F] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECOND-LAST SECTION OF DASHBOARD (directly before Footer): "Make Every Ingredient Count." */}
      <FinalCtaSection />
    </div>
  );
}
