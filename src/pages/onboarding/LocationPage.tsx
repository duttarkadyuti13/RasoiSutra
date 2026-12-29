import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2, MapPin } from 'lucide-react';
import { Button, Input } from '../../components/ui/primitives';
import { useAuthStore } from '../../store/useAuthStore';

export function LocationPage() {
  const navigate = useNavigate();
  const currentUser = useAuthStore((s) => s.currentUser);
  const saveLocation = useAuthStore((s) => s.saveLocation);

  const [country, setCountry] = useState(currentUser?.location?.country || '');
  const [state, setState] = useState(currentUser?.location?.state || '');
  const [city, setCity] = useState(currentUser?.location?.city || '');
  const [postalCode, setPostalCode] = useState(currentUser?.location?.postalCode || '');
  const [source, setSource] = useState<'manual' | 'geolocation'>(
    currentUser?.location?.source || 'manual'
  );
  const [locLoading, setLocLoading] = useState(false);
  const [locNotice, setLocNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUseLocation = () => {
    setLocNotice(null);
    setError(null);
    if (!navigator.geolocation) {
      setLocNotice('Location lookup is unavailable in this browser. Please enter your city manually.');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocLoading(false);
        setSource('geolocation');
        setLocNotice(
          'Browser location permission granted. In this frontend prototype, please confirm your city and state below so no external geocoding call is made without a backend.'
        );
      },
      () => {
        setLocLoading(false);
        setLocNotice(
          'Location permission was declined or unavailable. You can enter your kitchen location manually below.'
        );
      },
      { timeout: 8000 }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!country.trim() || !state.trim() || !city.trim()) {
      setError('Please enter your country, state/province, and city (or tap Skip if you prefer).');
      return;
    }
    saveLocation({
      country: country.trim(),
      state: state.trim(),
      city: city.trim(),
      postalCode: postalCode.trim() || undefined,
      source,
    });
    navigate('/onboarding/complete');
  };

  const handleSkip = () => {
    saveLocation({
      country: country.trim() || 'India',
      state: state.trim() || 'Not specified',
      city: city.trim() || 'Not specified',
      source: 'manual',
    });
    navigate('/onboarding/complete');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F4] py-10 sm:py-16 px-5 sm:px-8">
      <div className="mx-auto max-w-[640px]">
        <div className="text-center">
          <p className="text-xs font-semibold text-[#2D5A4C] mb-2">
            Step 3 of 3 · Kitchen Location
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
            Where Are You Cooking From?
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#5A524C] leading-relaxed">
            Your location can help us understand ingredient availability and make regional recipe discovery more relevant. It never overrides your chosen cuisines.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 rs-card p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(36,30,28,0.1)]">
            <span className="text-xs font-medium text-[#5A524C]">
              Enter manually or allow browser permission
            </span>
            <Button
              type="button"
              variant="goldOutline"
              size="sm"
              onClick={handleUseLocation}
              disabled={locLoading}
            >
              {locLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  Checking...
                </>
              ) : (
                <>
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Use My Current Location
                </>
              )}
            </Button>
          </div>

          {locNotice && (
            <div className="rounded-[10px] border border-[rgba(196,139,31,0.35)] bg-[#FEF8E8] px-3.5 py-2.5 text-xs leading-relaxed text-[#241E1C]">
              {locNotice}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="loc-country" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
                Country *
              </label>
              <Input
                id="loc-country"
                placeholder="e.g., India"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="loc-state" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
                State / Province *
              </label>
              <Input
                id="loc-state"
                placeholder="e.g., West Bengal"
                value={state}
                onChange={(e) => setState(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="loc-city" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
                City *
              </label>
              <Input
                id="loc-city"
                placeholder="e.g., Kolkata"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="loc-postal" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
                Postal Code (optional)
              </label>
              <Input
                id="loc-postal"
                placeholder="e.g., 700001"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-[#A33622]">{error}</p>
          )}

          <div className="pt-4 border-t border-[rgba(36,30,28,0.1)] flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="goldOutline"
              onClick={() => navigate('/onboarding/preferences')}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </Button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleSkip}
                className="text-xs font-semibold text-[#5A524C] hover:text-[#241E1C] px-2 cursor-pointer"
              >
                Skip for now
              </button>
              <Button type="submit" variant="gold">
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
