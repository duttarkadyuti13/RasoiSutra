import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeName(value: string): string {
  return value.trim().toLowerCase();
}

export function ingredientMatches(pantryName: string, recipeIngredient: string): boolean {
  const p = normalizeName(pantryName);
  const r = normalizeName(recipeIngredient);
  if (!p || !r) return false;
  if (p === r) return true;
  if (p.includes(r) || r.includes(p)) return true;

  // Common Indian/English culinary synonyms
  const synonymGroups: string[][] = [
    ['potato', 'potatoes', 'alu', 'aloo'],
    ['onion', 'onions', 'pyaz', 'shallot', 'shallots'],
    ['tomato', 'tomatoes', 'tamatar'],
    ['spinach', 'palak', 'baby spinach'],
    ['poppy seeds', 'posto', 'khus khus'],
    ['coriander', 'cilantro', 'dhania', 'fresh coriander'],
    ['green chilli', 'green chillies', 'hari mirch', 'green chili'],
    ['red chilli', 'dried red chilli', 'lal mirch'],
    ['garlic', 'lahsun', 'garlic clove', 'garlic cloves'],
    ['ginger', 'adrak'],
    ['cumin', 'cumin seeds', 'jeera'],
    ['turmeric', 'haldi'],
    ['lentils', 'toor dal', 'yellow dal', 'moong dal', 'dal'],
    ['mustard oil', 'sarson oil', 'sarso'],
    ['mustard seeds', 'rai', 'sarson'],
    ['rice', 'basmati rice', 'chawal'],
    ['curd', 'yogurt', 'dahi'],
    ['lemon', 'lime', 'nimbu'],
    ['peas', 'green peas', 'matar'],
  ];

  for (const group of synonymGroups) {
    const pIn = group.some((term) => p.includes(term));
    const rIn = group.some((term) => r.includes(term));
    if (pIn && rIn) return true;
  }

  return false;
}

export function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hrs} hr` : `${hrs} hr ${rem} min`;
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
