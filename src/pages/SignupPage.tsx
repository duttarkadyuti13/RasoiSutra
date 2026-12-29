import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Loader2, ArrowRight } from 'lucide-react';
import { AuthShell } from '../components/auth/AuthShell';
import { Button, Input, Select } from '../components/ui/primitives';
import { COUNTRY_CODES } from '../data/onboardingData';
import { useAuthStore } from '../store/useAuthStore';

const signupSchema = z.object({
  firstName: z.string().trim().min(2, 'Enter your first name (at least 2 characters).'),
  lastName: z.string().trim().min(2, 'Enter your last name (at least 2 characters).'),
  countryCode: z.string().min(2),
  mobile: z
    .string()
    .trim()
    .regex(/^[0-9]{7,15}$/, 'Enter a valid mobile number (7 to 15 digits).'),
  email: z.string().trim().email('Enter a valid email address.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long.')
    .regex(/[A-Z]/, 'Include at least one uppercase letter.')
    .regex(/[0-9]/, 'Include at least one number.'),
});

type SignupValues = z.infer<typeof signupSchema>;

function getPasswordStrength(pw: string): {
  label: string;
  score: number;
  color: string;
} {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  if (pw.length === 0) return { label: '', score: 0, color: 'bg-[rgba(36,30,28,0.12)]' };
  if (score <= 1) return { label: 'Weak', score: 1, color: 'bg-[#C2412D]' };
  if (score === 2) return { label: 'Fair', score: 2, color: 'bg-[#E07A3F]' };
  if (score === 3) return { label: 'Good', score: 3, color: 'bg-[#D99E26]' };
  return { label: 'Strong', score: 4, color: 'bg-[#2D5A4C]' };
}

export function SignupPage() {
  const navigate = useNavigate();
  const registerAccount = useAuthStore((s) => s.registerAccount);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      countryCode: '+91',
      firstName: '',
      lastName: '',
      mobile: '',
      email: '',
      password: '',
    },
  });

  const passwordVal = watch('password', '');
  const strength = useMemo(() => getPasswordStrength(passwordVal), [passwordVal]);

  const onSubmit = async (values: SignupValues) => {
    setServerError(null);
    const result = await registerAccount(values);
    if (!result.ok) {
      setServerError(result.error || 'Could not create your account.');
      return;
    }
    setSuccessMsg('Account created. Starting your Food Personality Quiz...');
    window.setTimeout(() => {
      navigate('/onboarding/quiz', { replace: true });
    }, 450);
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start with the basics. Next, take a quick 10-question taste quiz so RasoiSutra can discover your favourite cuisines."
      imageCaption="Discover your food personality before you cook another meal."
      imageSubcaption="Tell us your flavours, pantry staples, and favourite cooking style — never guessed from your name or location."
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="firstName" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
              First Name *
            </label>
            <Input
              id="firstName"
              autoComplete="given-name"
              placeholder="Aarav"
              {...register('firstName')}
            />
            {errors.firstName && (
              <p className="mt-1 text-xs text-[#A33622]">{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="lastName" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
              Last Name *
            </label>
            <Input
              id="lastName"
              autoComplete="family-name"
              placeholder="Sen"
              {...register('lastName')}
            />
            {errors.lastName && (
              <p className="mt-1 text-xs text-[#A33622]">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="mobile" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
            Mobile Number *
          </label>
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-4">
              <Select aria-label="Country calling code" {...register('countryCode')}>
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </Select>
            </div>
            <div className="col-span-8">
              <Input
                id="mobile"
                type="tel"
                autoComplete="tel-national"
                placeholder="9876543210"
                {...register('mobile')}
              />
            </div>
          </div>
          {errors.mobile && (
            <p className="mt-1 text-xs text-[#A33622]">{errors.mobile.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
            Email Address *
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register('email')}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#A33622]">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-xs font-semibold text-[#241E1C] mb-1.5">
            Password *
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="At least 8 characters, 1 uppercase & 1 number"
              className="pr-11"
              {...register('password')}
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

          {passwordVal.length > 0 && (
            <div className="mt-2">
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((seg) => (
                  <div
                    key={seg}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      seg <= strength.score ? strength.color : 'bg-[rgba(36,30,28,0.1)]'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-[#5A524C]">
                Strength: <span className="font-semibold text-[#241E1C]">{strength.label}</span>
              </p>
            </div>
          )}

          {errors.password && (
            <p className="mt-1 text-xs text-[#A33622]">{errors.password.message}</p>
          )}
        </div>

        {serverError && (
          <div role="alert" className="rounded-[10px] border border-[#C2412D]/30 bg-[#FDF1EE] px-3.5 py-2.5 text-xs font-medium text-[#8C2819]">
            {serverError}
          </div>
        )}

        {successMsg && (
          <div className="rounded-[10px] border border-[#2D5A4C]/30 bg-[#E9F0ED] px-3.5 py-2.5 text-xs font-medium text-[#204237]">
            {successMsg}
          </div>
        )}

        <Button
          type="submit"
          variant="gold"
          size="lg"
          className="w-full mt-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Creating Account...
            </>
          ) : (
            <>
              Create Account
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>

        <p className="text-[11px] leading-relaxed text-[#6E655F] text-center">
          Prototype notice: account registration stores a salted local digest in your browser — no plaintext passwords are saved, and FastAPI authentication is prepared for backend connection.
        </p>

        <p className="pt-4 border-t border-[rgba(36,30,28,0.1)] text-center text-sm text-[#5A524C]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#2D5A4C] border-b border-[#C48B1F] hover:text-[#241E1C]">
            Log In
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
