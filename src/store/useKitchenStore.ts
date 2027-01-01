import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generatePrototypeReply } from '../lib/assistantEngine';
import { createId } from '../lib/utils';
import { kitchenService } from '../services/kitchenService';
import {
  AssistantMessage,
  DayOfWeek,
  MealPlanEntry,
  MealSlot,
  PantryItem,
  Recipe,
  ShoppingItem,
  UserPreferences,
} from '../types';

const seed = kitchenService.getSeedSnapshot();
const DEMO_PANTRY_IDS = new Set(seed.pantry.map((item) => item.id));

interface KitchenState {
  activeUserId: string | null;
  pantryByUser: Record<string, PantryItem[]>;
  pantry: PantryItem[];
  recipes: Recipe[];
  preferences: UserPreferences;
  mealPlan: MealPlanEntry[];
  shoppingList: ShoppingItem[];
  savedRecipeIds: string[];
  assistantMessages: AssistantMessage[];
  activeRecipeId: string | null;

  // User scoping
  syncActiveUser: (userId: string | null) => void;
  initializeEmptyUserPantry: (userId: string) => void;

  // UI Modal controls
  openRecipeModal: (recipeId: string) => void;
  closeRecipeModal: () => void;

  // Pantry actions
  addPantryItem: (item: Omit<PantryItem, 'id' | 'addedAt'>) => void;
  addMultiplePantryItems: (items: Array<Omit<PantryItem, 'id' | 'addedAt'>>) => void;
  updatePantryItem: (id: string, updates: Partial<Omit<PantryItem, 'id'>>) => void;
  removePantryItem: (id: string) => void;
  toggleUseSoon: (id: string) => void;

  // Preferences actions
  updatePreferences: (updates: Partial<UserPreferences>) => void;

  // Recipe bookmark actions
  toggleSaveRecipe: (recipeId: string) => void;

  // Meal planner actions
  assignMeal: (day: DayOfWeek, slot: MealSlot, recipeId: string, servings?: number) => void;
  removeMeal: (entryId: string) => void;

  // Shopping list actions
  addShoppingItem: (name: string, quantity?: string, sourceRecipe?: string) => void;
  toggleShoppingItem: (id: string) => void;
  removeShoppingItem: (id: string) => void;
  clearCheckedShopping: () => void;

  // Assistant actions
  sendAssistantPrompt: (prompt: string) => void;
  clearAssistantHistory: () => void;

  // Demo reset (explicit user action only)
  resetToDemoData: () => void;
}

const INITIAL_ASSISTANT_MESSAGES: AssistantMessage[] = [
  {
    id: 'msg-welcome',
    role: 'assistant',
    content:
      'Welcome to the RasoiSutra Kitchen Assistant (Local Prototype). Add ingredients to your pantry and I will help suggest meals, substitutions, and quick cooking plans.',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
];

function commitPantryUpdate(
  state: KitchenState,
  nextPantry: PantryItem[]
): Pick<KitchenState, 'pantry' | 'pantryByUser'> {
  if (!state.activeUserId) {
    return { pantry: nextPantry, pantryByUser: state.pantryByUser };
  }
  return {
    pantry: nextPantry,
    pantryByUser: {
      ...state.pantryByUser,
      [state.activeUserId]: nextPantry,
    },
  };
}

function getPersistedUserId(): string | null {
  try {
    const raw = localStorage.getItem('rasoisutra-auth-state-v1');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.currentUser?.id ?? null;
  } catch {
    return null;
  }
}

export const useKitchenStore = create<KitchenState>()(
  persist(
    (set, get) => ({
      activeUserId: null,
      pantryByUser: {},
      pantry: [],
      recipes: kitchenService.getCatalogRecipes(),
      preferences: seed.preferences,
      mealPlan: seed.mealPlan,
      shoppingList: seed.shoppingList,
      savedRecipeIds: seed.savedRecipeIds,
      assistantMessages: INITIAL_ASSISTANT_MESSAGES,
      activeRecipeId: null,

      syncActiveUser: (userId) =>
        set((state) => {
          if (!userId) {
            return { activeUserId: null, pantry: [] };
          }
          const userPantry = state.pantryByUser[userId] ?? [];
          if (state.activeUserId === userId && state.pantry === userPantry) {
            return state;
          }
          return {
            activeUserId: userId,
            pantry: userPantry,
            pantryByUser:
              state.pantryByUser[userId] !== undefined
                ? state.pantryByUser
                : { ...state.pantryByUser, [userId]: [] },
          };
        }),

      initializeEmptyUserPantry: (userId) =>
        set((state) => ({
          activeUserId: userId,
          pantry: [],
          pantryByUser: {
            ...state.pantryByUser,
            [userId]: [],
          },
        })),

      openRecipeModal: (recipeId) => set({ activeRecipeId: recipeId }),
      closeRecipeModal: () => set({ activeRecipeId: null }),

      addPantryItem: (item) =>
        set((state) => {
          const nextPantry: PantryItem[] = [
            {
              ...item,
              id: createId('p'),
              addedAt: new Date().toISOString().slice(0, 10),
            },
            ...state.pantry,
          ];
          return commitPantryUpdate(state, nextPantry);
        }),

      addMultiplePantryItems: (items) =>
        set((state) => {
          const existingNames = new Set(state.pantry.map((i) => i.name.toLowerCase()));
          const fresh: PantryItem[] = items
            .filter((item) => !existingNames.has(item.name.toLowerCase()))
            .map((item) => ({
              ...item,
              id: createId('p'),
              addedAt: new Date().toISOString().slice(0, 10),
            }));
          return commitPantryUpdate(state, [...fresh, ...state.pantry]);
        }),

      updatePantryItem: (id, updates) =>
        set((state) =>
          commitPantryUpdate(
            state,
            state.pantry.map((item) =>
              item.id === id ? { ...item, ...updates } : item
            )
          )
        ),

      removePantryItem: (id) =>
        set((state) =>
          commitPantryUpdate(
            state,
            state.pantry.filter((item) => item.id !== id)
          )
        ),

      toggleUseSoon: (id) =>
        set((state) =>
          commitPantryUpdate(
            state,
            state.pantry.map((item) =>
              item.id === id
                ? {
                    ...item,
                    freshness: item.freshness === 'Use Soon' ? 'Fresh' : 'Use Soon',
                    daysUntilUse: item.freshness === 'Use Soon' ? 7 : 2,
                  }
                : item
            )
          )
        ),

      updatePreferences: (updates) =>
        set((state) => ({
          preferences: { ...state.preferences, ...updates },
        })),

      toggleSaveRecipe: (recipeId) =>
        set((state) => {
          const exists = state.savedRecipeIds.includes(recipeId);
          return {
            savedRecipeIds: exists
              ? state.savedRecipeIds.filter((id) => id !== recipeId)
              : [...state.savedRecipeIds, recipeId],
          };
        }),

      assignMeal: (day, slot, recipeId, servings = 2) =>
        set((state) => {
          const filtered = state.mealPlan.filter(
            (entry) => !(entry.day === day && entry.slot === slot)
          );
          return {
            mealPlan: [
              ...filtered,
              { id: createId('mp'), day, slot, recipeId, servings },
            ],
          };
        }),

      removeMeal: (entryId) =>
        set((state) => ({
          mealPlan: state.mealPlan.filter((entry) => entry.id !== entryId),
        })),

      addShoppingItem: (name, quantity = '1 unit', sourceRecipe) =>
        set((state) => {
          const exists = state.shoppingList.some(
            (s) => s.name.toLowerCase() === name.toLowerCase()
          );
          if (exists) return state;
          return {
            shoppingList: [
              {
                id: createId('sh'),
                name,
                quantity,
                sourceRecipe,
                checked: false,
              },
              ...state.shoppingList,
            ],
          };
        }),

      toggleShoppingItem: (id) =>
        set((state) => ({
          shoppingList: state.shoppingList.map((item) =>
            item.id === id ? { ...item, checked: !item.checked } : item
          ),
        })),

      removeShoppingItem: (id) =>
        set((state) => ({
          shoppingList: state.shoppingList.filter((item) => item.id !== id),
        })),

      clearCheckedShopping: () =>
        set((state) => ({
          shoppingList: state.shoppingList.filter((item) => !item.checked),
        })),

      sendAssistantPrompt: (prompt) => {
        const { pantry, recipes, preferences } = get();
        const timestamp = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        });
        const userMessage: AssistantMessage = {
          id: createId('msg'),
          role: 'user',
          content: prompt,
          timestamp,
        };
        const reply = generatePrototypeReply(prompt, pantry, recipes, preferences);
        const assistantMessage: AssistantMessage = {
          id: createId('msg'),
          role: 'assistant',
          content: reply.content,
          timestamp,
          suggestedRecipeIds: reply.suggestedRecipeIds,
        };
        set((state) => ({
          assistantMessages: [...state.assistantMessages, userMessage, assistantMessage],
        }));
      },

      clearAssistantHistory: () =>
        set({ assistantMessages: INITIAL_ASSISTANT_MESSAGES }),

      resetToDemoData: () => {
        const fresh = kitchenService.getSeedSnapshot();
        set((state) => ({
          ...commitPantryUpdate(state, fresh.pantry),
          preferences: fresh.preferences,
          mealPlan: fresh.mealPlan,
          shoppingList: fresh.shoppingList,
          savedRecipeIds: fresh.savedRecipeIds,
          assistantMessages: INITIAL_ASSISTANT_MESSAGES,
        }));
      },
    }),
    {
      name: 'rasoisutra-kitchen-state-v1',
      version: 2,
      migrate: (persistedState: unknown, version) => {
        const state = (persistedState ?? {}) as Partial<KitchenState>;
        if (version < 2) {
          // Preserve only real user-added/confirmed items from the legacy single-pantry schema
          // while ensuring pre-populated mock/demo seed items never appear as user inventory.
          const legacyUserItems = Array.isArray(state.pantry)
            ? state.pantry.filter((item) => !DEMO_PANTRY_IDS.has(item.id))
            : [];
          const existingUserId = getPersistedUserId();
          const nextByUser: Record<string, PantryItem[]> = {
            ...(state.pantryByUser ?? {}),
          };
          if (existingUserId && nextByUser[existingUserId] === undefined) {
            nextByUser[existingUserId] = legacyUserItems;
          }
          return {
            ...state,
            activeUserId: existingUserId,
            pantryByUser: nextByUser,
            pantry: existingUserId ? nextByUser[existingUserId] ?? [] : [],
          } as KitchenState;
        }
        return state as KitchenState;
      },
      partialize: (state) => ({
        activeUserId: state.activeUserId,
        pantryByUser: state.pantryByUser,
        pantry: state.pantry,
        preferences: state.preferences,
        mealPlan: state.mealPlan,
        shoppingList: state.shoppingList,
        savedRecipeIds: state.savedRecipeIds,
        assistantMessages: state.assistantMessages,
      }),
    }
  )
);
