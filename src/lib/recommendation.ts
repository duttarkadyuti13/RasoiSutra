import { PantryItem, Recipe, RecipeRecommendation, UserPreferences } from '../types';
import { ingredientMatches, normalizeName } from './utils';

const SPICE_ORDER = {
  Mild: 0,
  Medium: 1,
  Spicy: 2,
};

export function evaluateRecipes(
  recipes: Recipe[],
  pantry: PantryItem[],
  preferences: UserPreferences
): RecipeRecommendation[] {
  return recipes
    .map((recipe) => {
      const requiredIngredients = recipe.ingredients.filter((i) => !i.optional);
      const matchedIngredients: string[] = [];
      const missingIngredients: string[] = [];
      const useFirstMatched: string[] = [];

      const useSoonItems = pantry.filter((item) => item.freshness === 'Use Soon');

      for (const ing of requiredIngredients) {
        const match = pantry.find((p) => ingredientMatches(p.name, ing.name));
        if (match) {
          matchedIngredients.push(ing.name);
          if (match.freshness === 'Use Soon' && !useFirstMatched.includes(match.name)) {
            useFirstMatched.push(match.name);
          }
        } else {
          missingIngredients.push(ing.name);
        }
      }

      // Check optional items against use-soon pantry items too
      for (const ing of recipe.ingredients.filter((i) => i.optional)) {
        const soonMatch = useSoonItems.find((p) => ingredientMatches(p.name, ing.name));
        if (soonMatch && !useFirstMatched.includes(soonMatch.name)) {
          useFirstMatched.push(soonMatch.name);
        }
      }

      const matchRatio =
        requiredIngredients.length > 0
          ? matchedIngredients.length / requiredIngredients.length
          : 0;

      const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;
      const reasons: string[] = [];
      let preferenceScore = matchRatio * 60;

      if (useFirstMatched.length > 0) {
        preferenceScore += useFirstMatched.length * 10;
        reasons.push(`Uses soon-to-expire ${useFirstMatched.slice(0, 2).join(' and ')}`);
      }

      if (preferences.preferredCuisines.includes(recipe.cuisine)) {
        preferenceScore += 18;
        reasons.push(`Matches your ${recipe.cuisine} cuisine preference`);
      }

      if (totalMinutes <= preferences.maxCookMinutes) {
        preferenceScore += 12;
        reasons.push(`Ready in ${totalMinutes} min (within your ${preferences.maxCookMinutes} min target)`);
      } else {
        preferenceScore -= Math.min(18, (totalMinutes - preferences.maxCookMinutes) * 0.5);
      }

      if (recipe.spiceLevel === preferences.spiceLevel) {
        preferenceScore += 10;
        reasons.push(`Matches your ${preferences.spiceLevel.toLowerCase()} spice preference`);
      } else if (SPICE_ORDER[recipe.spiceLevel] > SPICE_ORDER[preferences.spiceLevel]) {
        preferenceScore -= 8;
      }

      const favHit = preferences.favouriteIngredients.filter((fav) =>
        recipe.ingredients.some((i) => ingredientMatches(fav, i.name))
      );
      if (favHit.length > 0) {
        preferenceScore += favHit.length * 8;
        reasons.push(`Features favourite ${favHit.slice(0, 2).join(', ')}`);
      }

      const dislikedHit = preferences.dislikedIngredients.filter((dis) => {
        const d = normalizeName(dis);
        return (
          d.length > 0 &&
          recipe.ingredients.some((i) => ingredientMatches(d, i.name))
        );
      });
      if (dislikedHit.length > 0) {
        preferenceScore -= 45;
        reasons.push(`Contains disliked ingredient: ${dislikedHit.join(', ')}`);
      }

      if (preferences.dietaryFocus === 'Vegan Friendly' && recipe.dietary !== 'Vegan') {
        preferenceScore -= 20;
      }

      if (missingIngredients.length === 0) {
        reasons.unshift('Every required ingredient is already in your pantry');
      } else if (missingIngredients.length <= 2) {
        reasons.unshift(`Only ${missingIngredients.length} missing ingredient${missingIngredients.length > 1 ? 's' : ''}`);
      }

      return {
        recipe,
        matchedIngredients,
        missingIngredients,
        useFirstMatched,
        matchRatio,
        preferenceScore,
        reasons: reasons.slice(0, 3),
      };
    })
    .sort((a, b) => b.preferenceScore - a.preferenceScore);
}
