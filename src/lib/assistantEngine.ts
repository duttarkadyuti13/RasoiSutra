import { PantryItem, Recipe, UserPreferences } from '../types';
import { evaluateRecipes } from './recommendation';
import { normalizeName } from './utils';

export interface AssistantReply {
  content: string;
  suggestedRecipeIds: string[];
}

export function generatePrototypeReply(
  prompt: string,
  pantry: PantryItem[],
  recipes: Recipe[],
  preferences: UserPreferences
): AssistantReply {
  const q = normalizeName(prompt);
  const ranked = evaluateRecipes(recipes, pantry, preferences);
  const useSoon = pantry.filter((i) => i.freshness === 'Use Soon');

  if (q.includes('use soon') || q.includes('expire') || q.includes('spoil') || q.includes('waste')) {
    const picks = ranked
      .filter((r) => r.useFirstMatched.length > 0)
      .slice(0, 3);
    if (useSoon.length === 0) {
      return {
        content:
          'You currently have no ingredients marked "Use Soon" in your pantry. Flag any delicate produce in My Pantry and I will prioritise recipes around it.',
        suggestedRecipeIds: ranked.slice(0, 2).map((r) => r.recipe.id),
      };
    }
    const list = useSoon.map((i) => i.name).slice(0, 5).join(', ');
    return {
      content: `Based on your local pantry, these items should be used first: ${list}. I prioritised recipes that put them to work right away while matching your ${preferences.spiceLevel.toLowerCase()} spice preference.`,
      suggestedRecipeIds: picks.map((r) => r.recipe.id),
    };
  }

  if (q.includes('quick') || q.includes('fast') || q.includes('20') || q.includes('busy') || q.includes('tonight')) {
    const quick = ranked
      .filter((r) => r.recipe.prepMinutes + r.recipe.cookMinutes <= 25)
      .slice(0, 3);
    return {
      content: `Here are the fastest matches using what you already have on hand (all under 25 minutes from prep to table): ${quick
        .map((r) => `${r.recipe.title} (${r.recipe.prepMinutes + r.recipe.cookMinutes} min)`)
        .join(', ')}.`,
      suggestedRecipeIds: quick.map((r) => r.recipe.id),
    };
  }

  if (q.includes('substitut') || q.includes('replace') || q.includes('swap') || q.includes('missing')) {
    const topWithSub = ranked.find((r) => q.includes(normalizeName(r.recipe.title.split(' ')[0]))) || ranked[0];
    if (topWithSub && topWithSub.recipe.substitutions.length > 0) {
      const subText = topWithSub.recipe.substitutions
        .map((s) => `Instead of ${s.ingredient}, try ${s.alternative}.`)
        .join(' ');
      return {
        content: `For ${topWithSub.recipe.title}: ${subText} Open any recipe card to inspect full ingredient substitutions and add missing items directly to your shopping list.`,
        suggestedRecipeIds: [topWithSub.recipe.id],
      };
    }
  }

  if (q.includes('bengali') || q.includes('potato') || q.includes('alu')) {
    const bengaliPicks = ranked
      .filter(
        (r) =>
          r.recipe.cuisine === 'Bengali' ||
          r.recipe.ingredients.some((i) => normalizeName(i.name).includes('potato'))
      )
      .slice(0, 3);
    return {
      content: `Here are potato-friendly and Bengali-style matches grounded in your pantry and ${preferences.spiceLevel.toLowerCase()} taste setting. Tap any dish below to view instructions or start step-by-step cooking.`,
      suggestedRecipeIds: bengaliPicks.map((r) => r.recipe.id),
    };
  }

  if (q.includes('pantry') || q.includes('have') || q.includes('what can i cook')) {
    const best = ranked.slice(0, 3);
    return {
      content: `Looking at the ${pantry.length} ingredients currently in your pantry, your strongest matches right now are ${best
        .map((r) => `${r.recipe.title} (${r.matchedIngredients.length}/${r.recipe.ingredients.filter((i) => !i.optional).length} required on hand)`)
        .join(', ')}.`,
      suggestedRecipeIds: best.map((r) => r.recipe.id),
    };
  }

  const fallback = ranked.slice(0, 2);
  return {
    content: `Using your ${pantry.length} pantry items (${useSoon.length} flagged Use Soon) and your ${preferences.preferredCuisines.slice(0, 2).join(' & ')} cuisine preferences, ${fallback[0]?.recipe.title ?? 'a quick pantry skillet'} is your top fit right now. You can ask me about quick meals under 25 minutes, use-soon ingredients, or substitutions.`,
    suggestedRecipeIds: fallback.map((r) => r.recipe.id),
  };
}
