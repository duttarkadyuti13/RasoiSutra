import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { AuthShell } from '../components/auth/AuthShell';
import { Button, Input } from '../components/ui/primitives';
import { ASSETS } from '../data/assets';
import { useAuthStore } from '../store/useAuthStore';

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const resetPasswordPrototype = useAuthStore((s) => s.resetPasswordPrototype);

  const [step, setStep] = useState<'email' | 'confirm' | 'reset' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRequestReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid registered email address.');
      return;
    }
    setStep('confirm');
  };

  const handleSaveNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      setError('Use at least 8 characters with one uppercase letter and one number.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const result = await resetPasswordPrototype(email, newPassword);
    if (!result.ok) {
      setError(result.error || 'Could not update password.');
      return;
    }
    setStep('done');
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Recover access to your RasoiSutra kitchen profile."
      imageUrl={ASSETS.recipeMasalaKhichdi}
      imageAlt="Comforting vegetable masala khichdi in clay bowl"
      imageCaption="Quick, calm account recovery."
      imageSubcaption="In production, a single-use reset link is dispatched by email verification service."
    >
      {step === 'email' && (
        <form onSubmit={handleRequestReset} className="space-y-4">
          <div>
            <label htmlFor="reset-email" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
              Registered Email Address
            </label>
            <Input
              id="reset-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-[#A33622]">{error}</p>
          )}

          <Button type="submit" variant="gold" size="lg" className="w-full">
            Request Password Reset
          </Button>
        </form>
      )}

      {step === 'confirm' && (
        <div className="space-y-5">
          <div className="rounded-[12px] border border-[rgba(45,90,76,0.24)] bg-[#E9F0ED] p-4 text-sm leading-relaxed text-[#204237]">
            If an account exists for <span className="font-semibold">{email}</span>, a secure reset link would be emailed once the backend mail service is connected.
          </div>
          <p className="text-xs text-[#5A524C] leading-relaxed">
            Prototype note: no real email is dispatched. You can test resetting a locally registered browser account below.
          </p>
          <Button variant="gold" size="lg" className="w-full" onClick={() => setStep('reset')}>
            Continue to Set New Password
          </Button>
        </div>
      )}

      {step === 'reset' && (
        <form onSubmit={handleSaveNewPassword} className="space-y-4">
          <div>
            <label htmlFor="new-pw" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
              New Password
            </label>
            <div className="relative">
              <Input
                id="new-pw"
                type={showPw ? 'text' : 'password'}
                placeholder="At least 8 characters, 1 uppercase, 1 number"
                className="pr-11"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#5A524C] cursor-pointer"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirm-pw" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
              Confirm New Password
            </label>
            <Input
              id="confirm-pw"
              type={showPw ? 'text' : 'password'}
              placeholder="Repeat new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {error && (
            <div role="alert" className="rounded-[10px] border border-[#C2412D]/30 bg-[#FDF1EE] px-3.5 py-2.5 text-xs text-[#8C2819]">
              {error}
            </div>
          )}

          <Button type="submit" variant="gold" size="lg" className="w-full">
            Save New Password
          </Button>
        </form>
      )}

      {step === 'done' && (
        <div className="space-y-5 text-center py-3">
          <CheckCircle2 className="h-10 w-10 text-[#2D5A4C] mx-auto" aria-hidden="true" />
          <p className="text-sm text-[#241E1C] font-medium">
            Your local prototype password has been updated.
          </p>
          <Button variant="gold" size="lg" className="w-full" onClick={() => navigate('/login')}>
            Return to Log In
          </Button>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-[rgba(36,30,28,0.1)] text-center">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D5A4C] hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Log In
        </Link>
      </div>
    </AuthShell>
  );
}
