import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

export function ProtectedRoute({
  children,
  requireOnboardingComplete = false,
}: {
  children: React.ReactNode;
  requireOnboardingComplete?: boolean;
}) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const currentUser = useAuthStore((s) => s.currentUser);
  const location = useLocation();

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (requireOnboardingComplete && !currentUser.onboardingCompleted) {
    const resumeMap = {
      quiz: '/onboarding/quiz',
      preferences: '/onboarding/preferences',
      location: '/onboarding/location',
      complete: '/onboarding/complete',
    };
    return <Navigate to={resumeMap[currentUser.onboardingStep] || '/onboarding/quiz'} replace />;
  }

  return <>{children}</>;
}
