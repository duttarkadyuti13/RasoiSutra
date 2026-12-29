/**
 * Repository abstraction layer for RasoiSutra.
 * Currently backed by local seed data and browser localStorage.
 * Designed to swap seamlessly to FastAPI + PostgreSQL endpoints:
 *   GET  /api/v1/pantry
 *   POST /api/v1/pantry
 *   GET  /api/v1/recipes/recommendations
 *   POST /api/v1/meal-plan
 *   PUT  /api/v1/preferences
 */

import {
  INITIAL_MEAL_PLAN,
  INITIAL_PANTRY,
  INITIAL_PREFERENCES,
  INITIAL_SHOPPING_LIST,
  RECIPES,
  SAMPLE_DETECTED_PHOTO_ITEMS,
} from '../data/mockData';
import {
  MealPlanEntry,
  PantryItem,
  Recipe,
  ShoppingItem,
  UserPreferences,
} from '../types';

export interface KitchenSnapshot {
  pantry: PantryItem[];
  preferences: UserPreferences;
  mealPlan: MealPlanEntry[];
  shoppingList: ShoppingItem[];
  savedRecipeIds: string[];
}

export const kitchenService = {
  getSeedSnapshot(): KitchenSnapshot {
    return {
      pantry: INITIAL_PANTRY,
      preferences: INITIAL_PREFERENCES,
      mealPlan: INITIAL_MEAL_PLAN,
      shoppingList: INITIAL_SHOPPING_LIST,
      savedRecipeIds: ['r-alu-posto', 'r-dal-tadka'],
    };
  },

  getCatalogRecipes(): Recipe[] {
    return RECIPES;
  },

  /**
   * Simulates ingredient detection from an uploaded image during prototype mode.
   * Replace with POST /api/v1/vision/detect-ingredients when backend is wired.
   */
  simulatePhotoDetection(_fileName: string) {
    return SAMPLE_DETECTED_PHOTO_ITEMS;
  },
};
