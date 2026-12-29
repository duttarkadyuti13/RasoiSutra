import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Eye, EyeOff, Loader2, ShieldAlert } from 'lucide-react';
import { AuthShell } from '../components/auth/AuthShell';
import { Button, Input, Select } from '../components/ui/primitives';
import { ASSETS } from '../data/assets';
import { COUNTRY_CODES } from '../data/onboardingData';
import { cn } from '../lib/utils';
import { useAuthStore } from '../store/useAuthStore';

const emailSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
});

const mobileSchema = z.object({
  countryCode: z.string().min(2),
  mobile: z.string().trim().regex(/^[0-9]{7,15}$/, 'Enter a valid mobile number (7 to 15 digits).'),
});

type EmailValues = z.infer<typeof emailSchema>;
type MobileValues = z.infer<typeof mobileSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const loginWithEmail = useAuthStore((s) => s.loginWithEmail);
  const requestOtpPrototype = useAuthStore((s) => s.requestOtpPrototype);
  const enterDemoPreviewSession = useAuthStore((s) => s.enterDemoPreviewSession);
  const otpTarget = useAuthStore((s) => s.otpTarget);

  const intendedPath = (location.state as { from?: string } | null)?.from;

  const [tab, setTab] = useState<'email' | 'mobile'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // OTP state
  const [otpDigits, setOtpDigits] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((c) => Math.max(0, c - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const emailForm = useForm<EmailValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: '', password: '' },
  });

  const mobileForm = useForm<MobileValues>({
    resolver: zodResolver(mobileSchema),
    defaultValues: { countryCode: '+91', mobile: '' },
  });

  const onEmailSubmit = async (values: EmailValues) => {
    setAuthError(null);
    const result = await loginWithEmail(values.email, values.password);
    if (!result.ok) {
      setAuthError(result.error || 'Authentication failed.');
      return;
    }
    const target =
      result.redirectTo === '/dashboard' && intendedPath
        ? intendedPath
        : result.redirectTo || '/dashboard';
    navigate(target, { replace: true });
  };

  const onRequestOtp = (values: MobileValues) => {
    setOtpError(null);
    setOtpDigits('');
    requestOtpPrototype(values.countryCode, values.mobile);
    setCooldown(30);
  };

  const onVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[0-9]{6}$/.test(otpDigits.trim())) {
      setOtpError('Enter the 6-digit verification code.');
      return;
    }
    setOtpError(
      'Live SMS OTP verification requires connecting the FastAPI + SMS provider backend. No real OTP is sent or verified in this frontend prototype.'
    );
  };

  const handleOpenDemo = () => {
    enterDemoPreviewSession(otpTarget?.mobile || '9876543210', otpTarget?.countryCode || '+91');
    navigate(intendedPath || '/dashboard', { replace: true });
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to open your personalised kitchen dashboard, saved cuisines, and pantry."
      imageUrl={ASSETS.recipeDalTadka}
      imageAlt="Golden garlic Dal Tadka with warm phulkas"
      imageCaption="Right back to your kitchen."
      imageSubcaption="Your saved cuisine preferences, pantry freshness flags, and weekly meals stay synced."
    >
      {/* Separate clearly labeled auth method tabs */}
      <div
        role="tablist"
        aria-label="Login method"
        className="grid grid-cols-2 gap-1.5 rounded-[12px] border border-[rgba(36,30,28,0.12)] bg-[#F4EFE7] p-1 mb-6"
      >
        <button
          role="tab"
          type="button"
          aria-selected={tab === 'email'}
          onClick={() => {
            setTab('email');
            setAuthError(null);
          }}
          className={cn(
            'rounded-[9px] py-2.5 text-sm font-semibold transition-colors cursor-pointer',
            tab === 'email'
              ? 'bg-[#2D5A4C] text-[#FAF8F4]'
              : 'text-[#5A524C] hover:text-[#241E1C]'
          )}
        >
          Email & Password
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={tab === 'mobile'}
          onClick={() => {
            setTab('mobile');
            setOtpError(null);
          }}
          className={cn(
            'rounded-[9px] py-2.5 text-sm font-semibold transition-colors cursor-pointer',
            tab === 'mobile'
              ? 'bg-[#2D5A4C] text-[#FAF8F4]'
              : 'text-[#5A524C] hover:text-[#241E1C]'
          )}
        >
          Mobile OTP
        </button>
      </div>

      {tab === 'email' ? (
        <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} noValidate className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
              Email Address
            </label>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...emailForm.register('email')}
            />
            {emailForm.formState.errors.email && (
              <p className="mt-1 text-xs text-[#A33622]">
                {emailForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="login-password" className="text-xs font-semibold text-[#241E1C]">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-[#2D5A4C] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="pr-11"
                {...emailForm.register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#5A524C] hover:text-[#241E1C] cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {emailForm.formState.errors.password && (
              <p className="mt-1 text-xs text-[#A33622]">
                {emailForm.formState.errors.password.message}
              </p>
            )}
          </div>

          {authError && (
            <div role="alert" className="rounded-[10px] border border-[#C2412D]/30 bg-[#FDF1EE] px-3.5 py-2.5 text-xs font-medium text-[#8C2819]">
              {authError}
            </div>
          )}

          <Button
            type="submit"
            variant="gold"
            size="lg"
            className="w-full"
            disabled={emailForm.formState.isSubmitting}
          >
            {emailForm.formState.isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Logging in...
              </>
            ) : (
              <>
                Log In
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>

          <div className="pt-3 text-center">
            <button
              type="button"
              onClick={() => setTab('mobile')}
              className="text-xs font-semibold text-[#5A524C] hover:text-[#2D5A4C] cursor-pointer"
            >
              Or continue with Mobile Number
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          {!otpTarget ? (
            <form onSubmit={mobileForm.handleSubmit(onRequestOtp)} noValidate className="space-y-4">
              <div>
                <label htmlFor="otp-mobile" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
                  Mobile Number
                </label>
                <div className="grid grid-cols-12 gap-2.5">
                  <div className="col-span-4">
                    <Select aria-label="Country calling code" {...mobileForm.register('countryCode')}>
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="col-span-8">
                    <Input
                      id="otp-mobile"
                      type="tel"
                      placeholder="9876543210"
                      {...mobileForm.register('mobile')}
                    />
                  </div>
                </div>
                {mobileForm.formState.errors.mobile && (
                  <p className="mt-1 text-xs text-[#A33622]">
                    {mobileForm.formState.errors.mobile.message}
                  </p>
                )}
              </div>

              <div className="rounded-[10px] border border-[rgba(196,139,31,0.35)] bg-[#FEF8E8] p-3 text-xs leading-relaxed text-[#5A524C] flex gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#9E6E12] mt-0.5" aria-hidden="true" />
                <span>
                  Preview workflow only: SMS OTP delivery is not connected yet, so no real code is sent or displayed.
                </span>
              </div>

              <Button type="submit" variant="gold" size="lg" className="w-full">
                Send OTP
              </Button>
            </form>
          ) : (
            <form onSubmit={onVerifyOtp} className="space-y-4">
              <div className="rounded-[12px] bg-[#F4EFE7] border border-[rgba(36,30,28,0.1)] p-3.5 text-xs text-[#241E1C]">
                OTP requested for{' '}
                <span className="font-semibold tabular-nums">
                  {otpTarget.countryCode} {otpTarget.mobile}
                </span>
                . Code validity in production: 5 minutes.
              </div>

              <div>
                <label htmlFor="otp-code" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
                  Enter 6-digit OTP
                </label>
                <Input
                  id="otp-code"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="• • • • • •"
                  value={otpDigits}
                  onChange={(e) => setOtpDigits(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="text-center tracking-[0.4em] font-mono-nums text-base"
                />
              </div>

              {otpError && (
                <div role="alert" className="rounded-[10px] border border-[#C48B1F]/40 bg-[#FEF8E8] px-3.5 py-2.5 text-xs leading-relaxed text-[#241E1C]">
                  {otpError}
                </div>
              )}

              <Button type="submit" variant="gold" size="lg" className="w-full">
                Verify and Login
              </Button>

              <div className="flex items-center justify-between text-xs text-[#5A524C]">
                <button
                  type="button"
                  onClick={() => useAuthStore.setState({ otpTarget: null })}
                  className="font-medium hover:text-[#241E1C] cursor-pointer"
                >
                  Change number
                </button>
                <button
                  type="button"
                  disabled={cooldown > 0}
                  onClick={() => {
                    requestOtpPrototype(otpTarget.countryCode, otpTarget.mobile);
                    setCooldown(30);
                  }}
                  className="font-semibold text-[#2D5A4C] disabled:text-[#8E857E] cursor-pointer disabled:cursor-not-allowed tabular-nums"
                >
                  {cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Honest demo preview option so visitors can explore authenticated Dashboard */}
      <div className="mt-6 pt-5 border-t border-[rgba(36,30,28,0.1)] space-y-3">
        <Button
          type="button"
          variant="goldOutline"
          className="w-full"
          onClick={handleOpenDemo}
        >
          Explore Demo Account (Preview Mode)
        </Button>

        <p className="text-center text-sm text-[#5A524C]">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-semibold text-[#2D5A4C] border-b border-[#C48B1F] hover:text-[#241E1C]">
            Sign Up
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
