import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import FormField from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { registerCustomer } from '../../services/authService';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptedTerms: false,
};

function getPasswordStrength(password) {
  if (!password) {
    return {
      score: 0,
      label: 'Not entered',
      textClass: 'text-muted',
      barClass: 'bg-border',
    };
  }

  let criteriaMet = 0;
  if (password.length >= 8) criteriaMet += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) criteriaMet += 1;
  if (/\d/.test(password)) criteriaMet += 1;
  if (/[^A-Za-z0-9]/.test(password)) criteriaMet += 1;

  const score = Math.max(1, criteriaMet);

  if (score === 1) {
    return {
      score: 1,
      label: 'Weak',
      textClass: 'text-danger',
      barClass: 'bg-danger',
    };
  }
  if (score === 2) {
    return {
      score: 2,
      label: 'Fair',
      textClass: 'text-warning',
      barClass: 'bg-warning',
    };
  }
  if (score === 3) {
    return {
      score: 3,
      label: 'Good',
      textClass: 'text-primary',
      barClass: 'bg-primary/80',
    };
  }
  return {
    score: 4,
    label: 'Strong',
    textClass: 'text-primary-dark',
    barClass: 'bg-primary',
  };
}

function validateRegistrationForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const trimmedMobile = values.mobile.trim();
  const isPhoneCharsOnly = /^[+\d\s()-]+$/.test(trimmedMobile);
  const mobileDigits = trimmedMobile.replace(/\D/g, '');
  if (!isPhoneCharsOnly || mobileDigits.length < 10 || mobileDigits.length > 15) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Please create a password.';
  } else if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[a-z]/.test(values.password) ||
    !/\d/.test(values.password) ||
    !/[^A-Za-z0-9]/.test(values.password)
  ) {
    errors.password =
      'Use 8+ characters with uppercase, lowercase, a number, and a special character.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms =
      'Please agree to the Terms of Service and Privacy Policy to continue.';
  }

  return errors;
}

function PasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  showValue,
  onToggleShow,
  autoComplete = 'new-password',
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-ink">
        <span>{label}</span>
        <span className="ml-0.5 text-danger" aria-hidden="true">
          *
        </span>
      </label>

      <div className="relative mt-1.5">
        <input
          id={id}
          name={id}
          type={showValue ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={`h-11 w-full rounded-full border bg-background/60 pl-4 pr-11 text-[13.5px] text-ink placeholder:text-muted/75 transition-colors focus:bg-surface focus:outline-none focus:ring-2 ${
            error
              ? 'border-danger focus:border-danger focus:ring-danger/20'
              : 'border-border focus:border-primary focus:ring-primary/15'
          }`}
        />

        <button
          type="button"
          onClick={onToggleShow}
          aria-label={showValue ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={showValue}
          className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent/60 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {showValue ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 pl-2 text-[11.5px] font-medium text-danger"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function CustomerRegistrationPage() {
  const store = useStore();
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const strength = useMemo(
    () => getPasswordStrength(formValues.password),
    [formValues.password]
  );

  const handleFieldChange = (field) => (event) => {
    const nextValue =
      field === 'acceptedTerms' ? event.target.checked : event.target.value;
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
    const errors = validateRegistrationForm(formValues);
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
      const payload = await registerCustomer({
        fullName: formValues.fullName,
        mobile: formValues.mobile,
        email: formValues.email,
        password: formValues.password,
        acceptedTerms: formValues.acceptedTerms,
      });

      if (payload?.user) {
        setUser(payload.user);
        navigate('/account', { replace: true });
      } else {
        navigate('/login', {
          replace: true,
          state: { registered: true },
        });
      }
    } catch (error) {
      const message = error?.message || '';
      const isOfflineOrMissingEndpoint =
        /network error|failed to fetch|404|timeout/i.test(message);

      setSubmitError(
        isOfflineOrMissingEndpoint
          ? 'Customer registration requires the backend API (`POST /api/v1/auth/register`), which is scheduled for Phase 8 backend integration. No local account or unhashed password was stored.'
          : message || 'Unable to create your account right now. Please review your details.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Registration Overview & Security Standards */}
          <section
            aria-labelledby="register-intro-heading"
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center rounded-full border border-border bg-accent/65 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
              New Customer Account
            </span>

            <h1
              id="register-intro-heading"
              className="mt-4 text-[30px] font-bold leading-tight tracking-tight text-ink sm:text-[38px]"
            >
              Create Your {store.shopName} Account
            </h1>

            <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted sm:text-[15.5px]">
              Register once to submit OTC order requests faster, track your
              prescription verification status, and manage store pickup
              preferences securely.
            </p>

            <div className="mt-7 rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-2 text-ink">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <h2 className="text-[14px] font-semibold">
                  Account Security Standards
                </h2>
              </div>

              <ul className="mt-3.5 space-y-2.5 text-[12.5px] leading-relaxed text-muted">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    Passwords are hashed on the backend server and never stored
                    in browser storage.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    Duplicate email or mobile numbers are automatically prevented.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    Prescription-only items remain subject to authorized
                    pharmacist review.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Right Column: Registration Form Card */}
          <section
            aria-labelledby="register-card-heading"
            className="lg:col-span-7"
          >
            <div className="rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                <div>
                  <h2
                    id="register-card-heading"
                    className="text-[22px] font-bold tracking-tight text-ink"
                  >
                    Customer Registration
                  </h2>
                  <p className="mt-1 text-[13px] text-muted">
                    Complete all required fields to create your account.
                  </p>
                </div>

                <Link
                  to="/login"
                  className="text-[12.5px] font-semibold text-primary underline decoration-primary/50 underline-offset-2 transition-colors hover:text-primary-dark"
                >
                  Already registered? Login
                </Link>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <FormField
                  id="fullName"
                  label="Full Name"
                  type="text"
                  required
                  value={formValues.fullName}
                  onChange={handleFieldChange('fullName')}
                  placeholder="e.g. Priya Nair"
                  autoComplete="name"
                  error={formErrors.fullName}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="mobile"
                    label="Mobile Number"
                    type="tel"
                    inputMode="tel"
                    required
                    value={formValues.mobile}
                    onChange={handleFieldChange('mobile')}
                    placeholder="e.g. 9876543210"
                    autoComplete="tel"
                    error={formErrors.mobile}
                  />

                  <FormField
                    id="email"
                    label="Email Address"
                    type="email"
                    required
                    value={formValues.email}
                    onChange={handleFieldChange('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    error={formErrors.email}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <PasswordInput
                    id="password"
                    label="Password"
                    value={formValues.password}
                    onChange={handleFieldChange('password')}
                    placeholder="Create a strong password"
                    error={formErrors.password}
                    showValue={showPassword}
                    onToggleShow={() => setShowPassword((prev) => !prev)}
                  />

                  <PasswordInput
                    id="confirmPassword"
                    label="Confirm Password"
                    value={formValues.confirmPassword}
                    onChange={handleFieldChange('confirmPassword')}
                    placeholder="Re-enter password"
                    error={formErrors.confirmPassword}
                    showValue={showConfirmPassword}
                    onToggleShow={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                  />
                </div>

                {/* Password Strength Meter */}
                <div className="rounded-card border border-border bg-background/70 p-4">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-semibold text-ink">
                      Password Strength
                    </span>
                    <span className={`font-semibold ${strength.textClass}`}>
                      {strength.label}
                    </span>
                  </div>

                  <div
                    className="mt-2.5 grid grid-cols-4 gap-2"
                    aria-hidden="true"
                  >
                    {[1, 2, 3, 4].map((segment) => (
                      <span
                        key={segment}
                        className={`h-1.5 rounded-full transition-colors ${
                          segment <= strength.score
                            ? strength.barClass
                            : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
                    Use at least 8 characters with uppercase, lowercase, a
                    number, and a special character.
                  </p>
                </div>

                {/* Terms & Privacy Acceptance */}
                <div>
                  <label
                    htmlFor="acceptedTerms"
                    className="inline-flex cursor-pointer items-start gap-2.5 text-[12.5px] text-muted select-none"
                  >
                    <input
                      id="acceptedTerms"
                      name="acceptedTerms"
                      type="checkbox"
                      checked={formValues.acceptedTerms}
                      onChange={handleFieldChange('acceptedTerms')}
                      aria-invalid={Boolean(formErrors.acceptedTerms)}
                      className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-primary/30"
                    />
                    <span>
                      I agree to the{' '}
                      <Link
                        to="/terms-and-conditions"
                        className="font-semibold text-ink underline hover:text-primary"
                      >
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link
                        to="/privacy-policy"
                        className="font-semibold text-ink underline hover:text-primary"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  {formErrors.acceptedTerms ? (
                    <p
                      role="alert"
                      className="mt-1.5 pl-1 text-[11.5px] font-medium text-danger"
                    >
                      {formErrors.acceptedTerms}
                    </p>
                  ) : null}
                </div>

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
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isSubmitting ? 'Creating account...' : 'Create Account'}
                  </span>
                </button>
              </form>

              <div className="mt-5 border-t border-border pt-4 text-center text-[12.5px] text-muted">
                <span>Already have a {store.shopName} account? </span>
                <Link
                  to="/login"
                  className="font-semibold text-primary underline decoration-primary/50 underline-offset-2 transition-colors hover:text-primary-dark"
                >
                  Sign in here
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}
