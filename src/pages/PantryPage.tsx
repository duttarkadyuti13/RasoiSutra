import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Camera, Plus, Search, Trash2 } from 'lucide-react';
import { EmptyPantryState } from '../components/pantry/EmptyPantryState';
import { Button, Input, Select } from '../components/ui/primitives';
import { INGREDIENT_CATEGORIES } from '../data/mockData';
import { cn } from '../lib/utils';
import { useKitchenStore } from '../store/useKitchenStore';
import { FreshnessStatus, IngredientCategory } from '../types';

export function PantryPage({ onOpenUpload }: { onOpenUpload: () => void }) {
  const location = useLocation();
  const addFormRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const pantry = useKitchenStore((s) => s.pantry);
  const addPantryItem = useKitchenStore((s) => s.addPantryItem);
  const removePantryItem = useKitchenStore((s) => s.removePantryItem);
  const toggleUseSoon = useKitchenStore((s) => s.toggleUseSoon);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | IngredientCategory>('All');
  const [freshnessFilter, setFreshnessFilter] = useState<'All' | FreshnessStatus>('All');

  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState<IngredientCategory>('Vegetables');
  const [freshness, setFreshness] = useState<FreshnessStatus>('Fresh');
  const [daysUntilUse, setDaysUntilUse] = useState('4');
  const [notes, setNotes] = useState('');

  const focusAddIngredient = () => {
    addFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 250);
  };

  useEffect(() => {
    if (location.hash === '#add-ingredient') {
      focusAddIngredient();
    }
  }, [location.hash]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pantry.filter((item) => {
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.notes?.toLowerCase().includes(q);
      const matchCat = categoryFilter === 'All' || item.category === categoryFilter;
      const matchFresh = freshnessFilter === 'All' || item.freshness === freshnessFilter;
      return matchSearch && matchCat && matchFresh;
    });
  }, [pantry, search, categoryFilter, freshnessFilter]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addPantryItem({
      name: name.trim(),
      quantity: quantity.trim() || '1 unit',
      category,
      freshness,
      daysUntilUse: freshness === 'Staple' ? undefined : Number(daysUntilUse) || 4,
      notes: notes.trim() || undefined,
    });
    setName('');
    setQuantity('');
    setNotes('');
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(36,30,28,0.1)]">
        <div>
          <p className="text-sm font-semibold text-[#2D5A4C] mb-1.5">
            Digital Pantry
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
            My Kitchen Pantry
          </h1>
          <p className="mt-2 text-sm text-[#5A524C] tabular-nums">
            {pantry.length} ingredients tracked · {pantry.filter((p) => p.freshness === 'Use Soon').length} flagged Use Soon
          </p>
        </div>

        <Button variant="gold" onClick={onOpenUpload}>
          <Camera className="h-4 w-4" aria-hidden="true" />
          Upload Ingredients Photo
        </Button>
      </div>

      {/* Add Ingredient Form */}
      <form
        id="add-ingredient"
        ref={addFormRef}
        onSubmit={handleAdd}
        className="mt-8 rs-card p-6 scroll-mt-24"
      >
        <h2 className="font-display text-xl font-semibold text-[#241E1C] mb-4">
          Add Ingredient Manually
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-[#5A524C] mb-1">
              Ingredient name
            </label>
            <Input
              ref={nameInputRef}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Cauliflower, Besan, Ridge Gourd"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5A524C] mb-1">
              Quantity
            </label>
            <Input
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g., 500 g"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5A524C] mb-1">
              Category
            </label>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value as IngredientCategory)}
            >
              {INGREDIENT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5A524C] mb-1">
              Freshness
            </label>
            <Select
              value={freshness}
              onChange={(e) => setFreshness(e.target.value as FreshnessStatus)}
            >
              <option value="Fresh">Fresh</option>
              <option value="Use Soon">Use Soon</option>
              <option value="Staple">Staple</option>
            </Select>
          </div>
          <div className="flex items-end">
            <Button type="submit" variant="gold" className="w-full">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Item
            </Button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-4 gap-3">
          {freshness !== 'Staple' && (
            <div>
              <label className="block text-xs font-medium text-[#5A524C] mb-1">
                Best used within (days)
              </label>
              <Input
                type="number"
                min={1}
                max={60}
                value={daysUntilUse}
                onChange={(e) => setDaysUntilUse(e.target.value)}
              />
            </div>
          )}
          <div className={freshness !== 'Staple' ? 'sm:col-span-3' : 'sm:col-span-4'}>
            <label className="block text-xs font-medium text-[#5A524C] mb-1">
              Optional note
            </label>
            <Input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Stored in crisper tray or opened jar"
            />
          </div>
        </div>
      </form>

      {/* Empty Pantry vs. Filters & Grid */}
      {pantry.length === 0 ? (
        <div className="mt-8">
          <EmptyPantryState
            onAddFirstIngredient={focusAddIngredient}
            onOpenUpload={onOpenUpload}
          />
        </div>
      ) : (
        <>
          {/* Filters & Search */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5A524C]"
                aria-hidden="true"
              />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pantry ingredients..."
                aria-label="Search pantry ingredients"
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'All' | IngredientCategory)}
                aria-label="Filter by category"
                className="w-auto min-w-[170px]"
              >
                <option value="All">All Categories</option>
                {INGREDIENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>

              <div className="flex items-center gap-1 rounded-[10px] border border-[rgba(36,30,28,0.14)] bg-white p-1">
                {(['All', 'Use Soon', 'Fresh', 'Staple'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setFreshnessFilter(status)}
                    className={cn(
                      'px-3 py-1.5 text-xs font-semibold rounded-[7px] transition-colors cursor-pointer whitespace-nowrap',
                      freshnessFilter === status
                        ? 'bg-[#2D5A4C] text-[#FAF8F4]'
                        : 'text-[#5A524C] hover:text-[#241E1C]'
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Pantry Grid */}
          {filtered.length === 0 ? (
            <div className="mt-8 rs-card p-10 text-center">
              <p className="font-display text-xl font-semibold text-[#241E1C]">
                No ingredients match your filters
              </p>
              <p className="mt-2 text-sm text-[#5A524C]">
                Clear your search or add a new item above.
              </p>
              <div className="mt-5">
                <Button
                  variant="goldOutline"
                  onClick={() => {
                    setSearch('');
                    setCategoryFilter('All');
                    setFreshnessFilter('All');
                  }}
                >
                  Show All Items
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const isSoon = item.freshness === 'Use Soon';
            return (
              <article
                key={item.id}
                className={cn(
                  'p-5 flex flex-col justify-between transition-colors',
                  isSoon ? 'rs-card-warm' : 'rs-card'
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#5A524C]">
                      {item.category} · {item.freshness}
                      {item.daysUntilUse !== undefined
                        ? ` · ~${item.daysUntilUse}d`
                        : ''}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#241E1C]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#2D5A4C] tabular-nums">
                      {item.quantity}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removePantryItem(item.id)}
                    aria-label={`Remove ${item.name} from pantry`}
                    className="p-2 rounded-[8px] border border-[rgba(36,30,28,0.12)] text-[#5A524C] hover:border-[#E07A3F] hover:text-[#9E4D28] transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {item.notes && (
                  <p className="mt-3 text-xs leading-relaxed text-[#5A524C]">
                    {item.notes}
                  </p>
                )}

                <div className="mt-4 pt-3 border-t border-[rgba(36,30,28,0.08)] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#5A524C] tabular-nums">
                    Added {item.addedAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleUseSoon(item.id)}
                    className="text-xs font-semibold text-[#241E1C] border-b border-[#C48B1F] hover:text-[#2D5A4C] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isSoon ? 'Mark Fresh' : 'Flag Use Soon'}
                  </button>
                </div>
              </article>
            );
          })}
          </div>
          )}
        </>
      )}
    </div>
  );
}
