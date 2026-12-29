export type IngredientCategory =
  | 'Vegetables'
  | 'Grains & Pulses'
  | 'Spices & Oils'
  | 'Dairy & Protein'
  | 'Herbs & Aromatics'
  | 'Pantry Staples';

export type FreshnessStatus = 'Fresh' | 'Use Soon' | 'Staple';

export type SpiceLevel = 'Mild' | 'Medium' | 'Spicy';

export type CuisineType =
  | 'Bengali'
  | 'North Indian'
  | 'South Indian'
  | 'Punjabi'
  | 'Gujarati'
  | 'Maharashtrian'
  | 'Rajasthani'
  | 'Kashmiri'
  | 'Chinese'
  | 'Japanese'
  | 'Korean'
  | 'Thai'
  | 'Italian'
  | 'Mexican'
  | 'Continental'
  | 'Mediterranean'
  | 'Middle Eastern'
  | 'American'
  | 'French'
  | 'Coastal'
  | 'Pan-Indian'
  | 'Quick Fusion'
  | 'Other';

export type MealSlot = 'Breakfast' | 'Lunch' | 'Dinner';

export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface PantryItem {
  id: string;
  name: string;
  quantity: string;
  category: IngredientCategory;
  freshness: FreshnessStatus;
  daysUntilUse?: number;
  notes?: string;
  addedAt: string;
}

export interface RecipeIngredient {
  name: string;
  amount: string;
  optional?: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  subtitle: string;
  cuisine: CuisineType;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  spiceLevel: SpiceLevel;
  difficulty: 'Easy' | 'Moderate';
  dietary: 'Vegetarian' | 'Vegan' | 'Eggetarian';
  imageUrl?: string;
  motifColor: string;
  motifAccent: string;
  ingredients: RecipeIngredient[];
  steps: string[];
  substitutions: { ingredient: string; alternative: string }[];
  tags: string[];
  useFirstHighlights: string[];
}

export interface RecipeRecommendation {
  recipe: Recipe;
  matchedIngredients: string[];
  missingIngredients: string[];
  useFirstMatched: string[];
  matchRatio: number;
  preferenceScore: number;
  reasons: string[];
}

export interface UserPreferences {
  name: string;
  householdType: 'Solo / Student' | 'Working Professional' | 'Couple' | 'Family';
  preferredCuisines: CuisineType[];
  maxCookMinutes: number;
  spiceLevel: SpiceLevel;
  favouriteIngredients: string[];
  dislikedIngredients: string[];
  dietaryFocus: 'All Vegetarian' | 'Vegan Friendly' | 'Open to All';
}

export interface MealPlanEntry {
  id: string;
  day: DayOfWeek;
  slot: MealSlot;
  recipeId: string;
  servings: number;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: string;
  sourceRecipe?: string;
  checked: boolean;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedRecipeIds?: string[];
}

// Auth & Onboarding types
export interface UserLocation {
  country: string;
  state: string;
  city: string;
  postalCode?: string;
  source: 'manual' | 'geolocation';
}

export interface QuizAnswers {
  flavour?: string;
  mealType?: string;
  spice?: string;
  ingredients: string[];
  cookingStyle?: string;
  visualMeal?: string;
  adventurousness?: string;
  priority?: string;
  favouriteMeal?: string;
  cookTime?: string;
}

export interface CuisinePrediction {
  cuisine: CuisineType;
  matchPercent: number;
  tagline: string;
  imageUrl?: string;
  motifColor: string;
  greetingPrefix: string;
  greetingScriptClass?: string;
  reason: string;
}

export type OnboardingStep = 'quiz' | 'preferences' | 'location' | 'complete';

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  countryCode: string;
  location?: UserLocation;
  quizAnswers: QuizAnswers;
  predictedCuisines: CuisinePrediction[];
  confirmedCuisines: CuisineType[];
  aiPredictionAccepted?: boolean;
  onboardingStep: OnboardingStep;
  onboardingCompleted: boolean;
  createdAt: string;
}
