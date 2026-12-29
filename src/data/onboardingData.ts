import { CuisineType } from '../types';
import { ASSETS } from './assets';

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
  imageUrl?: string;
}

export interface QuizQuestion {
  id: keyof import('../types').QuizAnswers;
  number: number;
  prompt: string;
  helper: string;
  multi?: boolean;
  isVisualGrid?: boolean;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'flavour',
    number: 1,
    prompt: 'What kind of flavours do you usually enjoy?',
    helper: 'Pick the flavour profile that feels most like home.',
    options: [
      { id: 'mild-comforting', label: 'Mild and comforting', description: 'Warm aromatics, gentle seasoning, soothing textures' },
      { id: 'spicy-bold', label: 'Spicy and bold', description: 'Pronounced heat, roasted chillies, vibrant masala' },
      { id: 'sweet-savoury', label: 'Sweet and savoury', description: 'Balanced umami, caramelized notes, subtle sweetness' },
      { id: 'tangy-refreshing', label: 'Tangy and refreshing', description: 'Citrus, herbs, pickled notes, light broths' },
      { id: 'mixture', label: 'A mixture of everything', description: 'I love moving between flavours depending on the day' },
    ],
  },
  {
    id: 'mealType',
    number: 2,
    prompt: 'What type of meal excites you the most?',
    helper: 'Choose the centerpiece you look forward to most often.',
    options: [
      { id: 'rice', label: 'Rice-based meals', description: 'Steamed rice, dals, khichdi, biryani, bowls' },
      { id: 'breads-curries', label: 'Breads, curries and gravies', description: 'Roti, naan, slow-simmered sauces' },
      { id: 'noodles-stirfry', label: 'Noodles and stir-fried dishes', description: 'High-heat wok dishes and tossing greens' },
      { id: 'pasta-baked', label: 'Pasta and baked dishes', description: 'Saucy pastas, warm herbs, comforting bakes' },
      { id: 'street-snacks', label: 'Street food and snacks', description: 'Bold bites, chaat, crispy wraps and quick plates' },
    ],
  },
  {
    id: 'spice',
    number: 3,
    prompt: 'How much spice do you prefer?',
    helper: 'We use this to set your default comfort level.',
    options: [
      { id: 'very-mild', label: 'Very mild', description: 'Subtle spices, almost zero chilli heat' },
      { id: 'mild', label: 'Mild', description: 'Warm and fragrant without lingering fire' },
      { id: 'medium', label: 'Medium', description: 'Balanced everyday chilli warmth' },
      { id: 'hot', label: 'Hot', description: 'Noticeable chilli punch in main dishes' },
      { id: 'extremely-spicy', label: 'Extremely spicy', description: 'Full fiery heat whenever possible' },
    ],
  },
  {
    id: 'ingredients',
    number: 4,
    prompt: 'Which ingredients do you enjoy the most?',
    helper: 'Select as many as you like.',
    multi: true,
    options: [
      { id: 'Potatoes', label: 'Potatoes' },
      { id: 'Rice', label: 'Rice' },
      { id: 'Paneer', label: 'Paneer' },
      { id: 'Chicken', label: 'Chicken' },
      { id: 'Fish', label: 'Fish' },
      { id: 'Eggs', label: 'Eggs' },
      { id: 'Vegetables', label: 'Vegetables' },
      { id: 'Seafood', label: 'Seafood' },
      { id: 'Cheese', label: 'Cheese' },
      { id: 'Noodles', label: 'Noodles' },
    ],
  },
  {
    id: 'cookingStyle',
    number: 5,
    prompt: 'What type of cooking style do you prefer?',
    helper: 'Think about how you like your everyday meals prepared.',
    options: [
      { id: 'traditional', label: 'Traditional home-style cooking', description: 'Hand-tempered spices, classic comforting techniques' },
      { id: 'rich-creamy', label: 'Rich and creamy dishes', description: 'Velvety sauces, butter, nuts, slow richness' },
      { id: 'light-healthy', label: 'Light and healthy meals', description: 'Minimal oil, fresh vegetables, clean flavours' },
      { id: 'fried-crispy', label: 'Fried and crispy food', description: 'Golden crunch, seared edges, bold textures' },
      { id: 'grilled-roasted', label: 'Grilled and roasted dishes', description: 'Smoky char, oven-roasted depth, marinades' },
    ],
  },
  {
    id: 'visualMeal',
    number: 6,
    prompt: 'What would you choose for a satisfying meal?',
    helper: 'Pick the plate that immediately appeals to you most.',
    isVisualGrid: true,
    options: [
      { id: 'fish-rice', label: 'Rice and fish curry', imageUrl: ASSETS.mealFishRice },
      { id: 'naan-paneer', label: 'Butter naan and paneer curry', imageUrl: ASSETS.recipePalakPaneer },
      { id: 'biryani', label: 'Biryani', imageUrl: ASSETS.mealBiryani },
      { id: 'pasta', label: 'Pasta', imageUrl: ASSETS.mealPasta },
      { id: 'noodles', label: 'Noodles', imageUrl: ASSETS.mealNoodles },
      { id: 'tacos', label: 'Tacos', imageUrl: ASSETS.mealTacos },
    ],
  },
  {
    id: 'adventurousness',
    number: 7,
    prompt: 'How adventurous are you with food?',
    helper: 'This helps balance familiar favourites with new discoveries.',
    options: [
      { id: 'familiar', label: 'I prefer familiar dishes' },
      { id: 'variations', label: 'I like trying new variations' },
      { id: 'experimenting', label: 'I love experimenting with different cuisines' },
      { id: 'unfamiliar', label: 'I enjoy discovering completely unfamiliar dishes' },
    ],
  },
  {
    id: 'priority',
    number: 8,
    prompt: 'What matters most when choosing a recipe?',
    helper: 'Pick the factor that usually decides what you cook.',
    options: [
      { id: 'taste', label: 'Taste' },
      { id: 'cooking-time', label: 'Cooking time' },
      { id: 'health', label: 'Health and nutrition' },
      { id: 'available', label: 'Ingredients available at home' },
      { id: 'traditional', label: 'Traditional flavours' },
    ],
  },
  {
    id: 'favouriteMeal',
    number: 9,
    prompt: 'Which meal do you enjoy preparing the most?',
    helper: 'Optional — helps tailor future meal-planning suggestions.',
    options: [
      { id: 'breakfast', label: 'Breakfast' },
      { id: 'lunch', label: 'Lunch' },
      { id: 'dinner', label: 'Dinner' },
      { id: 'snacks', label: 'Snacks' },
      { id: 'desserts', label: 'Desserts' },
    ],
  },
  {
    id: 'cookTime',
    number: 10,
    prompt: 'How much time do you usually spend cooking?',
    helper: 'Sets your default meal duration on the dashboard.',
    options: [
      { id: '15', label: 'Under 15 minutes' },
      { id: '30', label: '15–30 minutes' },
      { id: '45', label: '30–45 minutes' },
      { id: '60', label: '45–60 minutes' },
      { id: '90', label: 'More than an hour' },
    ],
  },
];

export const TOP_20_CUISINES: Array<{
  name: CuisineType;
  region: string;
  color: string;
  imageUrl?: string;
}> = [
  { name: 'Bengali', region: 'Eastern India', color: '#2D5A4C', imageUrl: ASSETS.recipeAluPosto },
  { name: 'North Indian', region: 'Northern India', color: '#C25F2C', imageUrl: ASSETS.recipeDalTadka },
  { name: 'South Indian', region: 'Southern India', color: '#3A5E4D', imageUrl: ASSETS.mealBiryani },
  { name: 'Punjabi', region: 'Northern India', color: '#B87620', imageUrl: ASSETS.recipePalakPaneer },
  { name: 'Gujarati', region: 'Western India', color: '#D4942A', imageUrl: ASSETS.recipeMasalaKhichdi },
  { name: 'Maharashtrian', region: 'Western India', color: '#9E4D28' },
  { name: 'Rajasthani', region: 'Desert West', color: '#A3472A' },
  { name: 'Kashmiri', region: 'Himalayan North', color: '#6F4A3C' },
  { name: 'Chinese', region: 'East Asia', color: '#7D352B', imageUrl: ASSETS.mealNoodles },
  { name: 'Japanese', region: 'East Asia', color: '#334E58' },
  { name: 'Korean', region: 'East Asia', color: '#823D2B' },
  { name: 'Thai', region: 'Southeast Asia', color: '#2D5A4C' },
  { name: 'Italian', region: 'Southern Europe', color: '#586A42', imageUrl: ASSETS.mealPasta },
  { name: 'Mexican', region: 'Latin America', color: '#B85A2A', imageUrl: ASSETS.mealTacos },
  { name: 'Continental', region: 'European Classics', color: '#5A524C' },
  { name: 'Mediterranean', region: 'Coastal Europe', color: '#3D6257' },
  { name: 'Middle Eastern', region: 'Levant & Gulf', color: '#8C6A36' },
  { name: 'American', region: 'North America', color: '#6B4E3C' },
  { name: 'French', region: 'Western Europe', color: '#4A4E59' },
  { name: 'Other', region: 'Global & Fusion', color: '#6E655F' },
];

export const COUNTRY_CODES = [
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'USA / Canada (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+971', label: 'UAE (+971)' },
];
