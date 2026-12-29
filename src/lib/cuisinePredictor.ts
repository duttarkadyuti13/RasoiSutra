/**
 * Modular AI Cuisine Personality Prediction service.
 *
 * IMPORTANT: Scores strictly reflect the user's explicit quiz responses
 * (flavours, meal formats, spice comfort, favourite ingredients, cooking habits).
 * NEVER uses personal name, ethnicity, email, or location to infer cuisines.
 *
 * Prototype mode: deterministic illustrative preference-match scoring.
 * Replace with POST /api/v1/onboarding/predict-cuisines once FastAPI ML model is live.
 */

import { ASSETS } from '../data/assets';
import { CuisinePrediction, CuisineType, QuizAnswers } from '../types';

interface CuisineMeta {
  tagline: string;
  imageUrl?: string;
  motifColor: string;
  greeting: (firstName: string) => string;
  greetingScriptClass?: string;
}

export const CUISINE_META: Record<string, CuisineMeta> = {
  Bengali: {
    tagline: 'Delicate mustard-oil warmth, poppy seeds, comforting rice & fish classics',
    imageUrl: ASSETS.recipeAluPosto,
    motifColor: '#2D5A4C',
    greeting: (name) => `স্বাগতম ${name}`,
    greetingScriptClass: 'font-[family-name:"Noto_Serif_Bengali",Georgia,serif]',
  },
  'North Indian': {
    tagline: 'Slow-simmered gravies, fragrant tempering, breads and home-style dal',
    imageUrl: ASSETS.recipeDalTadka,
    motifColor: '#C25F2C',
    greeting: (name) => `हार्दिक स्वागत ${name}`,
    greetingScriptClass: 'font-devanagari',
  },
  Punjabi: {
    tagline: 'Hearty tandoor warmth, velvety paneer dishes, and generous comforting meals',
    imageUrl: ASSETS.recipePalakPaneer,
    motifColor: '#B87620',
    greeting: (name) => `हार्दिक स्वागत ${name}`,
    greetingScriptClass: 'font-devanagari',
  },
  'South Indian': {
    tagline: 'Bright curry leaves, fermented grains, tangy broths and coastal rice plates',
    imageUrl: ASSETS.mealBiryani,
    motifColor: '#3A5E4D',
    greeting: (name) => `நல்வரவு ${name}`,
  },
  Gujarati: {
    tagline: 'Balanced sweet-savoury harmonies, wholesome dals, and comforting khichdi',
    imageUrl: ASSETS.recipeMasalaKhichdi,
    motifColor: '#D4942A',
    greeting: (name) => `સ્વાગત છે ${name}`,
  },
  Chinese: {
    tagline: 'Quick wok-tossed noodles, savoury umami aromatics, and crisp vegetables',
    imageUrl: ASSETS.mealNoodles,
    motifColor: '#7D352B',
    greeting: (name) => `热烈欢迎 ${name}`,
  },
  Italian: {
    tagline: 'Rustic tomato sauces, fresh basil, handmade pasta and gentle garlic warmth',
    imageUrl: ASSETS.mealPasta,
    motifColor: '#586A42',
    greeting: (name) => `Benvenuto ${name}`,
  },
  Mexican: {
    tagline: 'Smoky roasted spices, lime brightness, avocado and vibrant street-style plates',
    imageUrl: ASSETS.mealTacos,
    motifColor: '#B85A2A',
    greeting: (name) => `¡Bienvenido ${name}!`,
  },
  Thai: {
    tagline: 'Fresh lemongrass, bright citrus heat, balanced herbs and fragrant curries',
    motifColor: '#2D5A4C',
    greeting: (name) => `ยินดีต้อนรับ ${name}`,
  },
  Japanese: {
    tagline: 'Clean comforting broths, subtle umami seasoning, rice bowls and precision',
    motifColor: '#334E58',
    greeting: (name) => `ようこそ ${name}`,
  },
  Korean: {
    tagline: 'Bold fermented depth, sesame aromatics, crispy textures and warming bowls',
    motifColor: '#823D2B',
    greeting: (name) => `환영합니다 ${name}`,
  },
  Maharashtrian: {
    tagline: 'Roasted peanut notes, lively spices, and everyday coastal-to-plate comfort',
    motifColor: '#9E4D28',
    greeting: (name) => `मनापासून स्वागत ${name}`,
    greetingScriptClass: 'font-devanagari',
  },
  Mediterranean: {
    tagline: 'Olive oil simplicity, bright herbs, roasted vegetables and fresh lemon finishes',
    motifColor: '#3D6257',
    greeting: (name) => `Welcome ${name}`,
  },
};

export function getWelcomeGreetingForCuisine(
  cuisine: CuisineType | undefined,
  firstName: string
): { text: string; className?: string } {
  const safeName = firstName.trim() || 'Chef';
  const meta = cuisine ? CUISINE_META[cuisine] : undefined;
  if (meta) {
    return { text: meta.greeting(safeName), className: meta.greetingScriptClass };
  }
  return { text: `Welcome ${safeName}` };
}

export function predictCuisinesFromQuiz(
  answers: QuizAnswers,
  firstName: string
): CuisinePrediction[] {
  const scores: Record<CuisineType, number> = {
    Bengali: 18,
    'North Indian': 18,
    'South Indian': 14,
    Punjabi: 12,
    Gujarati: 10,
    Maharashtrian: 8,
    Rajasthani: 6,
    Kashmiri: 5,
    Chinese: 14,
    Japanese: 8,
    Korean: 7,
    Thai: 9,
    Italian: 14,
    Mexican: 11,
    Continental: 8,
    Mediterranean: 8,
    'Middle Eastern': 6,
    American: 5,
    French: 4,
    Coastal: 8,
    'Pan-Indian': 10,
    'Quick Fusion': 8,
    Other: 2,
  };

  const reasons: Partial<Record<CuisineType, string[]>> = {};
  const addReason = (c: CuisineType, text: string) => {
    reasons[c] = reasons[c] || [];
    if (!reasons[c]!.includes(text)) reasons[c]!.push(text);
  };

  // Q1: Flavour profile
  switch (answers.flavour) {
    case 'mild-comforting':
      scores.Bengali += 18;
      scores.Gujarati += 14;
      scores.Italian += 10;
      scores.Japanese += 10;
      addReason('Bengali', 'matches mild, comforting flavours');
      addReason('Italian', 'leans toward gentle aromatic depth');
      break;
    case 'spicy-bold':
      scores['North Indian'] += 16;
      scores.Punjabi += 14;
      scores.Korean += 14;
      scores.Mexican += 14;
      scores.Thai += 12;
      addReason('North Indian', 'aligns with spicy, bold masala');
      addReason('Mexican', 'matches bright, bold seasoning');
      break;
    case 'sweet-savoury':
      scores.Gujarati += 20;
      scores.Chinese += 16;
      scores.Thai += 14;
      scores.Japanese += 12;
      addReason('Gujarati', 'pairs sweet and savoury harmony');
      addReason('Chinese', 'balances savoury glazes and aromatics');
      break;
    case 'tangy-refreshing':
      scores['South Indian'] += 20;
      scores.Thai += 16;
      scores.Mexican += 14;
      scores.Mediterranean += 14;
      addReason('South Indian', 'highlights tangy, bright finishes');
      break;
    case 'mixture':
      scores['North Indian'] += 10;
      scores.Bengali += 10;
      scores.Chinese += 10;
      scores.Italian += 10;
      break;
  }

  // Q2: Meal type
  switch (answers.mealType) {
    case 'rice':
      scores.Bengali += 22;
      scores['South Indian'] += 18;
      scores.Japanese += 10;
      addReason('Bengali', 'centres on comforting rice-based meals');
      addReason('South Indian', 'built around fragrant rice dishes');
      break;
    case 'breads-curries':
      scores['North Indian'] += 22;
      scores.Punjabi += 18;
      scores.Gujarati += 10;
      addReason('North Indian', 'celebrates breads and simmered gravies');
      break;
    case 'noodles-stirfry':
      scores.Chinese += 28;
      scores.Thai += 16;
      scores.Korean += 12;
      addReason('Chinese', 'fits noodles and wok stir-fries');
      break;
    case 'pasta-baked':
      scores.Italian += 28;
      scores.Continental += 12;
      addReason('Italian', 'focuses on pasta and rustic sauces');
      break;
    case 'street-snacks':
      scores.Mexican += 20;
      scores['North Indian'] += 12;
      scores.Chinese += 12;
      scores.Maharashtrian += 16;
      addReason('Mexican', 'captures lively snackable plates');
      break;
  }

  // Q3: Spice comfort
  if (answers.spice === 'very-mild' || answers.spice === 'mild') {
    scores.Bengali += 14;
    scores.Italian += 12;
    scores.Japanese += 10;
    scores.Gujarati += 10;
  } else if (answers.spice === 'medium') {
    scores['North Indian'] += 12;
    scores['South Indian'] += 10;
    scores.Chinese += 10;
  } else if (answers.spice === 'hot' || answers.spice === 'extremely-spicy') {
    scores.Korean += 14;
    scores.Thai += 14;
    scores.Mexican += 14;
    scores.Punjabi += 12;
    scores['South Indian'] += 12;
  }

  // Q4: Favourite ingredients
  const ing = answers.ingredients || [];
  if (ing.includes('Potatoes')) {
    scores.Bengali += 14;
    scores['North Indian'] += 10;
    addReason('Bengali', 'uses everyday potatoes memorably');
  }
  if (ing.includes('Fish') || ing.includes('Seafood')) {
    scores.Bengali += 18;
    scores['South Indian'] += 12;
    scores.Japanese += 12;
    addReason('Bengali', 'pairs well with fish and rice');
  }
  if (ing.includes('Paneer')) {
    scores['North Indian'] += 18;
    scores.Punjabi += 16;
    addReason('North Indian', 'showcases paneer in comforting gravies');
  }
  if (ing.includes('Cheese')) {
    scores.Italian += 18;
    scores.Mexican += 12;
    addReason('Italian', 'celebrates cheese and fresh herbs');
  }
  if (ing.includes('Noodles')) {
    scores.Chinese += 20;
    scores.Thai += 12;
    scores.Korean += 10;
    addReason('Chinese', 'built around savoury noodle dishes');
  }
  if (ing.includes('Rice')) {
    scores.Bengali += 10;
    scores['South Indian'] += 12;
  }
  if (ing.includes('Vegetables')) {
    scores.Gujarati += 10;
    scores.Mediterranean += 12;
    scores.Bengali += 8;
  }

  // Q5: Cooking style
  switch (answers.cookingStyle) {
    case 'traditional':
      scores.Bengali += 16;
      scores['North Indian'] += 14;
      scores['South Indian'] += 12;
      break;
    case 'rich-creamy':
      scores.Punjabi += 20;
      scores['North Indian'] += 14;
      scores.Italian += 12;
      break;
    case 'light-healthy':
      scores.Mediterranean += 18;
      scores.Japanese += 16;
      scores.Gujarati += 12;
      scores.Bengali += 10;
      break;
    case 'fried-crispy':
      scores.Chinese += 14;
      scores.Korean += 14;
      scores.Mexican += 10;
      break;
    case 'grilled-roasted':
      scores.Punjabi += 12;
      scores.Mexican += 14;
      scores.Mediterranean += 14;
      break;
  }

  // Q6: Visual meal choice (high-signal explicit preference)
  switch (answers.visualMeal) {
    case 'fish-rice':
      scores.Bengali += 30;
      addReason('Bengali', 'inspired by your rice and fish curry pick');
      break;
    case 'naan-paneer':
      scores['North Indian'] += 28;
      scores.Punjabi += 20;
      addReason('North Indian', 'inspired by your paneer and flatbread pick');
      break;
    case 'biryani':
      scores['South Indian'] += 24;
      scores['North Indian'] += 16;
      addReason('South Indian', 'inspired by your saffron biryani pick');
      break;
    case 'pasta':
      scores.Italian += 32;
      addReason('Italian', 'inspired by your pasta selection');
      break;
    case 'noodles':
      scores.Chinese += 32;
      addReason('Chinese', 'inspired by your stir-fried noodles pick');
      break;
    case 'tacos':
      scores.Mexican += 32;
      addReason('Mexican', 'inspired by your vibrant tacos selection');
      break;
  }

  // Q7: Adventurousness
  if (answers.adventurousness === 'experimenting' || answers.adventurousness === 'unfamiliar') {
    scores.Korean += 10;
    scores.Thai += 10;
    scores.Japanese += 8;
    scores.Mexican += 8;
  }

  // Rank and normalize into illustrative preference-match percentages (top 5)
  const ranked = (Object.entries(scores) as Array<[CuisineType, number]>)
    .filter(([name]) => name !== 'Other' && name !== 'Coastal' && name !== 'Pan-Indian' && name !== 'Quick Fusion')
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxScore = ranked[0]?.[1] || 100;
  const safeName = firstName.trim() || 'Chef';

  return ranked.map(([cuisine, rawScore], index) => {
    const normalized = Math.max(
      62,
      Math.min(94, Math.round(64 + (rawScore / maxScore) * 28 - index * 2))
    );
    const meta = CUISINE_META[cuisine] || {
      tagline: 'Matches your taste profile and everyday kitchen habits',
      motifColor: '#2D5A4C',
      greeting: (n: string) => `Welcome ${n}`,
    };
    const topReason =
      reasons[cuisine]?.[0] || 'aligns with your selected flavours and cooking rhythm';
    return {
      cuisine,
      matchPercent: normalized,
      tagline: meta.tagline,
      imageUrl: meta.imageUrl,
      motifColor: meta.motifColor,
      greetingPrefix: meta.greeting(safeName),
      greetingScriptClass: meta.greetingScriptClass,
      reason: `Selected because it ${topReason}.`,
    };
  });
}
