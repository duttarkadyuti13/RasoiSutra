import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuthStore } from '../../store/useAuthStore';
import { BrandMark } from '../ui/BrandMark';
import { Button } from '../ui/primitives';

const APP_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/pantry', label: 'My Pantry' },
  { to: '/discover', label: 'Discover' },
  { to: '/planner', label: 'Meal Plan' },
  { to: '/assistant', label: 'Assistant' },
];

const PUBLIC_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/#features', label: 'Features', isAnchor: true },
  { to: '/#how-it-works', label: 'How It Works', isAnchor: true },
  { to: '/#about', label: 'About', isAnchor: true },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const currentUser = useAuthStore((s) => s.currentUser);
  const logout = useAuthStore((s) => s.logout);

  const isWorkspaceRoute =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/pantry') ||
    location.pathname.startsWith('/discover') ||
    location.pathname.startsWith('/planner') ||
    location.pathname.startsWith('/assistant') ||
    location.pathname.startsWith('/preferences');

  const isOnboardingRoute = location.pathname.startsWith('/onboarding');

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-colors duration-200 border-b',
        scrolled
          ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-[rgba(36,30,28,0.12)]'
          : 'bg-[#FAF8F4] border-[rgba(36,30,28,0.08)]'
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-8">
        {/* Zone 1: Brand mark */}
        <Link
          to={isAuthenticated && currentUser?.onboardingCompleted ? '/dashboard' : '/'}
          aria-label="RasoiSutra"
          className="shrink-0"
        >
          <BrandMark />
        </Link>

        {/* Zone 2: Clean single-line links */}
        {!isOnboardingRoute && (
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {isAuthenticated && isWorkspaceRoute
              ? APP_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      cn(
                        'relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors',
                        isActive
                          ? 'text-[#2D5A4C] font-semibold after:absolute after:bottom-[-2px] after:left-0 after:right-0 after:h-[2px] after:bg-[#C48B1F]'
                          : 'text-[#5A524C] hover:text-[#241E1C] after:absolute after:bottom-[-2px] after:left-0 after:right-0 after:h-[1.5px] after:bg-[#C48B1F] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left'
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))
              : PUBLIC_LINKS.map((link) =>
                  link.isAnchor ? (
                    <a
                      key={link.to}
                      href={link.to}
                      className="relative py-1 text-sm font-medium whitespace-nowrap shrink-0 text-[#5A524C] hover:text-[#241E1C] transition-colors after:absolute after:bottom-[-2px] after:left-0 after:right-0 after:h-[1.5px] after:bg-[#C48B1F] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="relative py-1 text-sm font-medium whitespace-nowrap shrink-0 text-[#5A524C] hover:text-[#241E1C] transition-colors"
                    >
                      {link.label}
                    </Link>
                  )
                )}
          </nav>
        )}

        {/* Zone 3: Auth-aware Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {isAuthenticated ? (
            isWorkspaceRoute ? (
              <>
                <Link to="/preferences">
                  <Button variant="goldOutline" size="sm">
                    Preferences
                  </Button>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Log out"
                  className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[rgba(36,30,28,0.14)] px-4 text-[13px] font-semibold text-[#5A524C] hover:border-[#C48B1F] hover:text-[#241E1C] active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Log Out
                </button>
              </>
            ) : (
              <Link to={currentUser?.onboardingCompleted ? '/dashboard' : '/onboarding/quiz'}>
                <Button variant="gold" size="sm">
                  {currentUser?.onboardingCompleted ? 'Dashboard' : 'Continue Setup'}
                </Button>
              </Link>
            )
          ) : (
            <>
              <Link to="/login">
                <Button variant="goldOutline" size="sm">
                  Log In
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="gold" size="sm">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex lg:hidden h-10 w-10 items-center justify-center rounded-[8px] border border-[#C48B1F]/60 text-[#241E1C] active:scale-90 transition-transform cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[rgba(36,30,28,0.1)] bg-[#FAF8F4] px-5 py-4 space-y-1"
        >
          {isAuthenticated && isWorkspaceRoute
            ? APP_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'flex min-h-[44px] items-center rounded-[10px] px-3 text-sm font-medium',
                      isActive ? 'bg-[#E9F0ED] text-[#2D5A4C] font-semibold' : 'text-[#241E1C]'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))
            : PUBLIC_LINKS.map((link) =>
                link.isAnchor ? (
                  <a
                    key={link.to}
                    href={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-[10px] px-3 text-sm font-medium text-[#241E1C]"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex min-h-[44px] items-center rounded-[10px] px-3 text-sm font-medium text-[#241E1C]"
                  >
                    {link.label}
                  </Link>
                )
              )}

          <div className="pt-3 mt-2 border-t border-[rgba(36,30,28,0.1)] flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link to={currentUser?.onboardingCompleted ? '/dashboard' : '/onboarding/quiz'}>
                  <Button variant="gold" className="w-full">
                    {currentUser?.onboardingCompleted ? 'Open Dashboard' : 'Continue Setup'}
                  </Button>
                </Link>
                {isWorkspaceRoute && (
                  <Link to="/preferences">
                    <Button variant="goldOutline" className="w-full">
                      Profile & Preferences
                    </Button>
                  </Link>
                )}
                <Button variant="goldOutline" className="w-full" onClick={handleLogout}>
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/signup">
                  <Button variant="gold" className="w-full">
                    Sign Up
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="goldOutline" className="w-full">
                    Log In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
