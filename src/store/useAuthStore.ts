/**
 * Authentication & Onboarding state store (Frontend Prototype).
 *
 * Security notes:
 * - Never persists plaintext passwords in localStorage or console logs.
 * - Uses browser Web Crypto SHA-256 salted digest strictly for local prototype sign-in testing.
 * - Production auth, password hashing (bcrypt/scrypt), OTP delivery, and password reset
 *   will be delegated to Python + FastAPI + PostgreSQL endpoints.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { predictCuisinesFromQuiz } from '../lib/cuisinePredictor';
import { useKitchenStore } from './useKitchenStore';
import {
  CuisinePrediction,
  CuisineType,
  OnboardingStep,
  QuizAnswers,
  UserLocation,
  UserProfile,
} from '../types';

interface AccountCredentialRecord {
  email: string;
  mobile: string;
  countryCode: string;
  salt: string;
  digest: string;
  profile: UserProfile;
}

const EMPTY_QUIZ: QuizAnswers = {
  ingredients: [],
};

async function hashPrototypeSecret(secret: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${secret}`);
  const buffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

interface AuthState {
  isAuthenticated: boolean;
  currentUser: UserProfile | null;
  accounts: AccountCredentialRecord[];
  otpTarget: { countryCode: string; mobile: string; requestedAt: number } | null;

  // Actions
  registerAccount: (payload: {
    firstName: string;
    lastName: string;
    countryCode: string;
    mobile: string;
    email: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string }>;

  loginWithEmail: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string; redirectTo?: string }>;

  requestOtpPrototype: (countryCode: string, mobile: string) => void;
  enterDemoPreviewSession: (mobile?: string, countryCode?: string) => void;

  resetPasswordPrototype: (
    email: string,
    newPassword: string
  ) => Promise<{ ok: boolean; error?: string }>;

  logout: () => void;

  // Onboarding actions
  updateQuizAnswers: (partial: Partial<QuizAnswers>) => void;
  generatePredictions: () => CuisinePrediction[];
  confirmPredictedCuisines: () => void;
  saveManualCuisines: (cuisines: CuisineType[]) => void;
  saveLocation: (location: UserLocation) => void;
  completeOnboarding: () => void;
  setOnboardingStep: (step: OnboardingStep) => void;
  updateConfirmedCuisinesDirect: (cuisines: CuisineType[]) => void;
}

function getResumePath(user: UserProfile): string {
  if (user.onboardingCompleted) return '/dashboard';
  if (user.onboardingStep === 'preferences') return '/onboarding/preferences';
  if (user.onboardingStep === 'location') return '/onboarding/location';
  if (user.onboardingStep === 'complete') return '/onboarding/complete';
  return '/onboarding/quiz';
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      currentUser: null,
      accounts: [],
      otpTarget: null,

      registerAccount: async ({ firstName, lastName, countryCode, mobile, email, password }) => {
        const normalizedEmail = email.trim().toLowerCase();
        const existing = get().accounts.find(
          (a) => a.email === normalizedEmail || a.mobile === mobile.trim()
        );
        if (existing) {
          return {
            ok: false,
            error:
              existing.email === normalizedEmail
                ? 'An account with this email already exists. Please log in.'
                : 'An account with this mobile number already exists. Please log in.',
          };
        }

        const salt = Array.from(crypto.getRandomValues(new Uint8Array(12)))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
        const digest = await hashPrototypeSecret(password, salt);

        const profile: UserProfile = {
          id: `usr-${Date.now()}`,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: normalizedEmail,
          mobile: mobile.trim(),
          countryCode,
          quizAnswers: { ...EMPTY_QUIZ },
          predictedCuisines: [],
          confirmedCuisines: [],
          onboardingStep: 'quiz',
          onboardingCompleted: false,
          createdAt: new Date().toISOString().slice(0, 10),
        };

        set((state) => ({
          isAuthenticated: true,
          currentUser: profile,
          accounts: [
            ...state.accounts,
            { email: normalizedEmail, mobile: mobile.trim(), countryCode, salt, digest, profile },
          ],
        }));

        useKitchenStore.getState().initializeEmptyUserPantry(profile.id);

        return { ok: true };
      },

      loginWithEmail: async (email, password) => {
        const normalizedEmail = email.trim().toLowerCase();
        const record = get().accounts.find((a) => a.email === normalizedEmail);
        if (!record) {
          return {
            ok: false,
            error: 'No account found for that email address. Please sign up first.',
          };
        }
        const computed = await hashPrototypeSecret(password, record.salt);
        if (computed !== record.digest) {
          return {
            ok: false,
            error: 'Incorrect password. Please try again or reset your password.',
          };
        }

        useKitchenStore.getState().syncActiveUser(record.profile.id);
        set({ isAuthenticated: true, currentUser: record.profile });
        return { ok: true, redirectTo: getResumePath(record.profile) };
      },

      requestOtpPrototype: (countryCode, mobile) => {
        set({
          otpTarget: {
            countryCode,
            mobile: mobile.trim(),
            requestedAt: Date.now(),
          },
        });
      },

      enterDemoPreviewSession: (mobile = '9876543210', countryCode = '+91') => {
        const demoProfile: UserProfile = {
          id: 'usr-demo-preview',
          firstName: 'Arkadyuti',
          lastName: 'Demo',
          email: 'preview@rasoisutra.app',
          mobile,
          countryCode,
          location: { country: 'India', state: 'West Bengal', city: 'Kolkata', source: 'manual' },
          quizAnswers: {
            flavour: 'mild-comforting',
            mealType: 'rice',
            spice: 'mild',
            ingredients: ['Potatoes', 'Rice', 'Fish', 'Vegetables'],
            cookingStyle: 'traditional',
            visualMeal: 'fish-rice',
            adventurousness: 'variations',
            priority: 'available',
            cookTime: '30',
          },
          predictedCuisines: [],
          confirmedCuisines: ['Bengali', 'North Indian', 'Chinese', 'Italian', 'South Indian'],
          aiPredictionAccepted: true,
          onboardingStep: 'complete',
          onboardingCompleted: true,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        useKitchenStore.getState().syncActiveUser(demoProfile.id);
        set({ isAuthenticated: true, currentUser: demoProfile, otpTarget: null });
      },

      resetPasswordPrototype: async (email, newPassword) => {
        const normalizedEmail = email.trim().toLowerCase();
        const idx = get().accounts.findIndex((a) => a.email === normalizedEmail);
        if (idx === -1) {
          return {
            ok: false,
            error: 'We could not find a local prototype account registered with that email.',
          };
        }
        const salt = Array.from(crypto.getRandomValues(new Uint8Array(12)))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
        const digest = await hashPrototypeSecret(newPassword, salt);
        set((state) => ({
          accounts: state.accounts.map((acc, i) =>
            i === idx ? { ...acc, salt, digest } : acc
          ),
        }));
        return { ok: true };
      },

      logout: () => {
        useKitchenStore.getState().syncActiveUser(null);
        set({ isAuthenticated: false, currentUser: null, otpTarget: null });
      },

      updateQuizAnswers: (partial) =>
        set((state) => {
          if (!state.currentUser) return state;
          const updated: UserProfile = {
            ...state.currentUser,
            quizAnswers: { ...state.currentUser.quizAnswers, ...partial },
          };
          return {
            currentUser: updated,
            accounts: state.accounts.map((a) =>
              a.profile.id === updated.id ? { ...a, profile: updated } : a
            ),
          };
        }),

      generatePredictions: () => {
        const user = get().currentUser;
        if (!user) return [];
        const predictions = predictCuisinesFromQuiz(user.quizAnswers, user.firstName);
        set((state) => {
          if (!state.currentUser) return state;
          const updated: UserProfile = {
            ...state.currentUser,
            predictedCuisines: predictions,
            onboardingStep: 'preferences',
          };
          return {
            currentUser: updated,
            accounts: state.accounts.map((a) =>
              a.profile.id === updated.id ? { ...a, profile: updated } : a
            ),
          };
        });
        return predictions;
      },

      confirmPredictedCuisines: () =>
        set((state) => {
          if (!state.currentUser) return state;
          const confirmed = state.currentUser.predictedCuisines
            .slice(0, 5)
            .map((p) => p.cuisine);
          const updated: UserProfile = {
            ...state.currentUser,
            confirmedCuisines: confirmed.length > 0 ? confirmed : ['Bengali', 'North Indian'],
            aiPredictionAccepted: true,
            onboardingStep: 'location',
          };
          return {
            currentUser: updated,
            accounts: state.accounts.map((a) =>
              a.profile.id === updated.id ? { ...a, profile: updated } : a
            ),
          };
        }),

      saveManualCuisines: (cuisines) =>
        set((state) => {
          if (!state.currentUser) return state;
          const updated: UserProfile = {
            ...state.currentUser,
            confirmedCuisines: cuisines.slice(0, 5),
            aiPredictionAccepted: false,
            onboardingStep: 'location',
          };
          return {
            currentUser: updated,
            accounts: state.accounts.map((a) =>
              a.profile.id === updated.id ? { ...a, profile: updated } : a
            ),
          };
        }),

      saveLocation: (location) =>
        set((state) => {
          if (!state.currentUser) return state;
          const updated: UserProfile = {
            ...state.currentUser,
            location,
            onboardingStep: 'complete',
          };
          return {
            currentUser: updated,
            accounts: state.accounts.map((a) =>
              a.profile.id === updated.id ? { ...a, profile: updated } : a
            ),
          };
        }),

      completeOnboarding: () =>
        set((state) => {
          if (!state.currentUser) return state;
          const updated: UserProfile = {
            ...state.currentUser,
            onboardingCompleted: true,
            onboardingStep: 'complete',
          };
          return {
            currentUser: updated,
            accounts: state.accounts.map((a) =>
              a.profile.id === updated.id ? { ...a, profile: updated } : a
            ),
          };
        }),

      setOnboardingStep: (step) =>
        set((state) => {
          if (!state.currentUser) return state;
          const updated: UserProfile = { ...state.currentUser, onboardingStep: step };
          return {
            currentUser: updated,
            accounts: state.accounts.map((a) =>
              a.profile.id === updated.id ? { ...a, profile: updated } : a
            ),
          };
        }),

      updateConfirmedCuisinesDirect: (cuisines) =>
        set((state) => {
          if (!state.currentUser) return state;
          const updated: UserProfile = {
            ...state.currentUser,
            confirmedCuisines: cuisines.slice(0, 5),
          };
          return {
            currentUser: updated,
            accounts: state.accounts.map((a) =>
              a.profile.id === updated.id ? { ...a, profile: updated } : a
            ),
          };
        }),
    }),
    {
      name: 'rasoisutra-auth-state-v1',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        currentUser: state.currentUser,
        accounts: state.accounts,
      }),
    }
  )
);
