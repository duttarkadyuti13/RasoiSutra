/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { IngredientPhotoUpload } from './components/pantry/IngredientPhotoUpload';
import { RecipeDetailModal } from './components/recipe/RecipeDetailModal';
import { AssistantPage } from './pages/AssistantPage';
import { DashboardPage } from './pages/DashboardPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { MealPlannerPage } from './pages/MealPlannerPage';
import { CompleteOnboardingPage } from './pages/onboarding/CompleteOnboardingPage';
import { LocationPage } from './pages/onboarding/LocationPage';
import { PreferencesOnboardingPage } from './pages/onboarding/PreferencesOnboardingPage';
import { QuizPage } from './pages/onboarding/QuizPage';
import { PantryPage } from './pages/PantryPage';
import { PreferencesPage } from './pages/PreferencesPage';
import { SignupPage } from './pages/SignupPage';
import { useAuthStore } from './store/useAuthStore';
import { useKitchenStore } from './store/useKitchenStore';

function KitchenUserSync() {
  const userId = useAuthStore((s) => s.currentUser?.id ?? null);
  const syncActiveUser = useKitchenStore((s) => s.syncActiveUser);

  useEffect(() => {
    syncActiveUser(userId);
  }, [userId, syncActiveUser]);

  return null;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <KitchenUserSync />
      <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#241E1C]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Authenticated onboarding routes */}
            <Route
              path="/onboarding/quiz"
              element={
                <ProtectedRoute>
                  <QuizPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/onboarding/preferences"
              element={
                <ProtectedRoute>
                  <PreferencesOnboardingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/onboarding/location"
              element={
                <ProtectedRoute>
                  <LocationPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/onboarding/complete"
              element={
                <ProtectedRoute>
                  <CompleteOnboardingPage />
                </ProtectedRoute>
              }
            />

            {/* Protected workspace routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute requireOnboardingComplete>
                  <DashboardPage onOpenUpload={() => setUploadOpen(true)} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pantry"
              element={
                <ProtectedRoute requireOnboardingComplete>
                  <PantryPage onOpenUpload={() => setUploadOpen(true)} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/discover"
              element={
                <ProtectedRoute requireOnboardingComplete>
                  <DiscoverPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/planner"
              element={
                <ProtectedRoute requireOnboardingComplete>
                  <MealPlannerPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/assistant"
              element={
                <ProtectedRoute requireOnboardingComplete>
                  <AssistantPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/preferences"
              element={
                <ProtectedRoute requireOnboardingComplete>
                  <PreferencesPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <RecipeDetailModal />
        <IngredientPhotoUpload
          open={uploadOpen}
          onClose={() => setUploadOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}
