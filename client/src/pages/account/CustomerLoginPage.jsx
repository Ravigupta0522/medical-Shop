import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Cross,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  ShieldCheck,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import FormField from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { loginCustomer } from '../../services/authService';

const INITIAL_FORM = {
  identifier: '',
  password: '',
  rememberMe: false,
};

function isValidIdentifier(value) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;

  const isPhoneCharsOnly = /^[+\d\s()-]+$/.test(trimmed);
  const digits = trimmed.replace(/\D/g, '');
  return isPhoneCharsOnly && digits.length >= 10 && digits.length <= 15;
}

function validateLoginForm(values) {
  const errors = {};

  if (!isValidIdentifier(values.identifier)) {
    errors.identifier =
      'Enter a valid registered email address or 10-digit mobile number.';
  }

  if (!values.password) {
    errors.password = 'Please enter your password.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export default function CustomerLoginPage() {
  const store = useStore();
  const { user, isAuthenticated, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotInfo, setShowForgotInfo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleFieldChange = (field) => (event) => {
    const nextValue =
      field === 'rememberMe' ? event.target.checked : event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: nextValue }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateLoginForm(formValues);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const firstKey = Object.keys(errors)[0];
      const target = document.getElementById(firstKey);
      if (target) target.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const payload = await loginCustomer({
        identifier: formValues.identifier,
        password: formValues.password,
        rememberMe: formValues.rememberMe,
      });

      const authenticatedUser = payload?.user;
      if (!authenticatedUser) {
        throw new Error('Sign-in response did not include an account profile.');
      }

      setUser(authenticatedUser);
      const redirectTo =
        typeof location.state?.from === 'string' &&
        location.state.from.startsWith('/')
          ? location.state.from
          : '/account';
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const message = error?.message || '';
      const isOfflineOrMissingEndpoint =
        /network error|failed to fetch|404|timeout/i.test(message);

      setSubmitError(
        isOfflineOrMissingEndpoint
          ? 'Customer sign-in requires the backend API (`POST /api/v1/auth/login`), which is scheduled for Phase 8 backend integration. No demo bypass or unverified session was created.'
          : message || 'Unable to sign in right now. Please verify your credentials.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Customer Access Benefits */}
          <section
            aria-labelledby="login-intro-heading"
            className="lg:col-span-6 xl:col-span-7"
          >
            <span className="inline-flex items-center rounded-full border border-border bg-accent/65 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
              Protected Customer Access
            </span>

            <h1
              id="login-intro-heading"
              className="mt-4 text-[30px] font-bold leading-tight tracking-tight text-ink sm:text-[38px]"
            >
              Welcome Back to {store.shopName}
            </h1>

            <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-muted sm:text-[15.5px]">
              Sign in to manage your order requests, track prescription
              verification status, and view your store pickup history securely.
            </p>

            <div className="mt-7 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-hero border border-border bg-surface p-5 shadow-card">
                <div className="flex items-center gap-2 text-ink">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <h2 className="text-[13.5px] font-semibold">
                    JWT Session Security
                  </h2>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">
                  Authenticated access to protect your personal order and
                  prescription records.
                </p>
              </div>

              <div className="rounded-hero border border-border bg-surface p-5 shadow-card">
                <div className="flex items-center gap-2 text-ink">
                  <ClipboardList
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <h2 className="text-[13.5px] font-semibold">
                    Order Request Tracking
                  </h2>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">
                  Quickly check review stages and store pickup readiness.
                </p>
              </div>
            </div>
          </section>

          {/* Right Column: Login Card */}
          <section
            aria-labelledby="login-card-heading"
            className="mx-auto w-full max-w-[460px] lg:col-span-6 lg:ml-auto lg:mr-0 xl:col-span-5"
          >
            <div className="rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8">
              {/* Top Card Branding & Security Pill */}
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-sm">
                    <Cross className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[15px] font-bold leading-none tracking-tight text-primary-dark">
                      {store.shopName}
                    </span>
                    <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-muted">
                      {store.shopSubtitle}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted">
                  <Lock className="h-3 w-3 text-primary" aria-hidden="true" />
                  <span>Secure</span>
                </span>
              </div>

              <div className="mt-5">
                <h2
                  id="login-card-heading"
                  className="text-[22px] font-bold tracking-tight text-ink"
                >
                  Welcome Back
                </h2>
                <p className="mt-1 text-[13px] text-muted">
                  Sign in using your registered email address or mobile number.
                </p>
              </div>

              {isAuthenticated && user ? (
                <div className="mt-5 rounded-card border border-primary/25 bg-accent/55 p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div className="text-[12.5px] text-ink">
                      <p className="font-semibold">
                        Signed in as {user.name || user.email || 'Customer'}
                      </p>
                      <p className="mt-1 text-muted">
                        Continue to your account overview or track an existing
                        order request.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Link
                          to="/account"
                          className="rounded-full bg-primary px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-primary-dark"
                        >
                          Go to My Account
                        </Link>
                        <button
                          type="button"
                          onClick={logout}
                          className="rounded-full border border-border bg-surface px-4 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:bg-background"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <FormField
                  id="identifier"
                  label="Email or Mobile Number"
                  type="text"
                  required
                  value={formValues.identifier}
                  onChange={handleFieldChange('identifier')}
                  placeholder="you@example.com or 9876543210"
                  autoComplete="username"
                  error={formErrors.identifier}
                />

                <div>
                  <label
                    htmlFor="password"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    <span>Password</span>
                    <span className="ml-0.5 text-danger" aria-hidden="true">
                      *
                    </span>
                  </label>

                  <div className="relative mt-1.5">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formValues.password}
                      onChange={handleFieldChange('password')}
                      placeholder="Enter your password"
                      required
                      autoComplete="current-password"
                      aria-invalid={Boolean(formErrors.password)}
                      aria-describedby={
                        formErrors.password ? 'password-error' : undefined
                      }
                      className={`h-11 w-full rounded-full border bg-background/60 pl-4 pr-11 text-[13.5px] text-ink placeholder:text-muted/75 transition-colors focus:bg-surface focus:outline-none focus:ring-2 ${
                        formErrors.password
                          ? 'border-danger focus:border-danger focus:ring-danger/20'
                          : 'border-border focus:border-primary focus:ring-primary/15'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showPassword}
                      className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent/60 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {formErrors.password ? (
                    <p
                      id="password-error"
                      role="alert"
                      className="mt-1.5 pl-2 text-[11.5px] font-medium text-danger"
                    >
                      {formErrors.password}
                    </p>
                  ) : null}
                </div>

                {/* Remember Me & Forgot Password Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[12.5px]">
                  <label
                    htmlFor="rememberMe"
                    className="inline-flex cursor-pointer items-center gap-2 text-muted select-none"
                  >
                    <input
                      id="rememberMe"
                      name="rememberMe"
                      type="checkbox"
                      checked={formValues.rememberMe}
                      onChange={handleFieldChange('rememberMe')}
                      className="h-4 w-4 rounded border-border text-primary focus:ring-primary/30"
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setShowForgotInfo((prev) => !prev)}
                    aria-expanded={showForgotInfo}
                    className="font-semibold text-primary underline decoration-primary/50 underline-offset-2 transition-colors hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    Forgot password?
                  </button>
                </div>

                {showForgotInfo ? (
                  <p className="rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-[12px] leading-relaxed text-muted">
                    Account recovery links will be enabled once backend
                    authentication is connected. Need help with an active
                    request?{' '}
                    <Link
                      to="/contact"
                      className="font-semibold text-primary underline hover:text-primary-dark"
                    >
                      Contact Pharmacy Desk
                    </Link>
                    .
                  </p>
                ) : null}

                {submitError ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-danger/25 bg-danger/5 px-4 py-3 text-[12.5px] font-medium leading-relaxed text-danger"
                  >
                    {submitError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Signing in...' : 'Login'}</span>
                </button>
              </form>

              <div className="mt-5 border-t border-border pt-4 text-center text-[12.5px] text-muted">
                <span>New to {store.shopName}? </span>
                <Link
                  to="/register"
                  className="font-semibold text-primary underline decoration-primary/50 underline-offset-2 transition-colors hover:text-primary-dark"
                >
                  Create account
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}
