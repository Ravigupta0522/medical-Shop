import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Lock,
  LogOut,
  MapPin,
  Pencil,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import FormField from '../../components/forms/FormField';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import {
  createAddress,
  deleteAddress,
  fetchMyAccount,
  fetchMyAddresses,
  setDefaultAddress,
  updateMyAccount,
} from '../../services/accountService';

const SIDEBAR_TABS = [
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'addresses', label: 'My Addresses', icon: MapPin },
  { id: 'orders', label: 'My Orders', icon: ClipboardList },
  { id: 'settings', label: 'Account Settings', icon: Settings },
];

const INITIAL_ADDRESS_FORM = {
  label: 'Home',
  line1: '',
  city: '',
  state: '',
  pincode: '',
};

function buildDemoProfile(store) {
  return {
    name: 'Aarav Sharma (Demo Preview)',
    email: 'demo-customer@medicare-demo.local',
    mobile: '+1 (555) 010-0000',
    preferredPickupStore: store.address,
  };
}

function buildDemoAddresses() {
  return [
    {
      id: 'demo-addr-1',
      label: 'Home (Demo Preview)',
      line1: '104 Oakwood Residency, Greenway Sector 4',
      city: 'Demo City',
      state: 'Sample State',
      pincode: '560038',
      isDefault: true,
    },
  ];
}

function validateProfileForm(values) {
  const errors = {};
  if (!values.name?.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email || '').trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = String(values.mobile || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }
  return errors;
}

function validateAddressForm(values) {
  const errors = {};
  if (!values.line1.trim() || values.line1.trim().length < 5) {
    errors.line1 = 'Please enter a complete street address.';
  }
  if (!values.city.trim()) {
    errors.city = 'City is required.';
  }
  if (!values.state.trim()) {
    errors.state = 'State is required.';
  }
  if (!/^\d{5,6}$/.test(values.pincode.trim())) {
    errors.pincode = 'Enter a valid 5 or 6 digit PIN / postal code.';
  }
  return errors;
}

export default function MyAccountPage() {
  const store = useStore();
  const { user, isAuthenticated, setUser, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('profile');
  const [isDemoPreview, setIsDemoPreview] = useState(false);

  const [profile, setProfile] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [isLoadingAccount, setIsLoadingAccount] = useState(false);
  const [accountLoadError, setAccountLoadError] = useState('');

  // Profile edit state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileDraft, setProfileDraft] = useState({
    name: '',
    email: '',
    mobile: '',
    preferredPickupStore: '',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileFeedback, setProfileFeedback] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Addresses state
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState(INITIAL_ADDRESS_FORM);
  const [addressErrors, setAddressErrors] = useState({});
  const [addressFeedback, setAddressFeedback] = useState('');
  const [addressToDelete, setAddressToDelete] = useState(null);

  // Account settings local UI state
  const [pickupNotifications, setPickupNotifications] = useState(true);
  const [rxStatusAlerts, setRxStatusAlerts] = useState(true);

  // Logout confirmation dialog
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadAccountData() {
      if (isAuthenticated && user) {
        setIsLoadingAccount(true);
        setAccountLoadError('');
        try {
          const [accountRes, addressesRes] = await Promise.all([
            fetchMyAccount(),
            fetchMyAddresses(),
          ]);
          if (cancelled) return;
          const loadedProfile = accountRes?.user || accountRes || user;
          setProfile({
            name: loadedProfile.name || user.name || '',
            email: loadedProfile.email || user.email || '',
            mobile: loadedProfile.mobile || user.mobile || '',
            preferredPickupStore:
              loadedProfile.preferredPickupStore || store.address,
          });
          setAddresses(
            Array.isArray(addressesRes?.addresses)
              ? addressesRes.addresses
              : Array.isArray(addressesRes)
              ? addressesRes
              : []
          );
        } catch (error) {
          if (cancelled) return;
          setAccountLoadError(
            error?.message ||
              'Unable to load your account details right now.'
          );
        } finally {
          if (!cancelled) setIsLoadingAccount(false);
        }
      } else if (isDemoPreview) {
        setProfile(buildDemoProfile(store));
        setAddresses(buildDemoAddresses());
        setAccountLoadError('');
      } else {
        setProfile(null);
        setAddresses([]);
        setAccountLoadError('');
      }
    }

    loadAccountData();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isDemoPreview, user, store]);

  const startEditProfile = () => {
    if (!profile) return;
    setProfileDraft({
      name: profile.name || '',
      email: profile.email || '',
      mobile: profile.mobile || '',
      preferredPickupStore: profile.preferredPickupStore || store.address,
    });
    setProfileErrors({});
    setProfileFeedback('');
    setIsEditingProfile(true);
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    const errors = validateProfileForm(profileDraft);
    if (Object.keys(errors).length > 0) {
      setProfileErrors(errors);
      return;
    }

    if (isDemoPreview && !isAuthenticated) {
      setProfile({ ...profileDraft });
      setIsEditingProfile(false);
      setProfileFeedback(
        'Updated local Demo Preview only (not saved to a backend database).'
      );
      return;
    }

    setIsSavingProfile(true);
    setProfileErrors({});
    try {
      const updated = await updateMyAccount(profileDraft);
      const nextUser = updated?.user || profileDraft;
      setProfile({
        name: nextUser.name,
        email: nextUser.email,
        mobile: nextUser.mobile,
        preferredPickupStore: nextUser.preferredPickupStore || store.address,
      });
      setUser(nextUser);
      setIsEditingProfile(false);
      setProfileFeedback('Account profile updated.');
    } catch (error) {
      setProfileErrors({
        submit: error?.message || 'Unable to update profile right now.',
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleAddAddress = async (event) => {
    event.preventDefault();
    const errors = validateAddressForm(addressForm);
    if (Object.keys(errors).length > 0) {
      setAddressErrors(errors);
      return;
    }

    if (isDemoPreview && !isAuthenticated) {
      const nextItem = {
        id: `demo-addr-${Date.now()}`,
        label: addressForm.label.trim() || 'Other (Demo Preview)',
        line1: addressForm.line1.trim(),
        city: addressForm.city.trim(),
        state: addressForm.state.trim(),
        pincode: addressForm.pincode.trim(),
        isDefault: addresses.length === 0,
      };
      setAddresses((prev) => [...prev, nextItem]);
      setAddressForm(INITIAL_ADDRESS_FORM);
      setShowAddAddressForm(false);
      setAddressFeedback(
        'Added address to local Demo Preview only (requires backend API in Phase 8).'
      );
      return;
    }

    try {
      const created = await createAddress(addressForm);
      const nextAddr = created?.address || created;
      setAddresses((prev) => [...prev, nextAddr]);
      setAddressForm(INITIAL_ADDRESS_FORM);
      setShowAddAddressForm(false);
      setAddressFeedback('Saved new address.');
    } catch (error) {
      setAddressErrors({
        submit: error?.message || 'Unable to save address right now.',
      });
    }
  };

  const handleSetDefaultAddress = async (addressId) => {
    if (isDemoPreview && !isAuthenticated) {
      setAddresses((prev) =>
        prev.map((addr) => ({ ...addr, isDefault: addr.id === addressId }))
      );
      setAddressFeedback('Default address updated in Demo Preview.');
      return;
    }

    try {
      await setDefaultAddress(addressId);
      setAddresses((prev) =>
        prev.map((addr) => ({ ...addr, isDefault: addr.id === addressId }))
      );
    } catch (error) {
      setAddressFeedback(
        error?.message || 'Unable to update default address.'
      );
    }
  };

  const confirmDeleteAddress = async () => {
    if (!addressToDelete) return;
    const id = addressToDelete.id;

    if (isDemoPreview && !isAuthenticated) {
      setAddresses((prev) => prev.filter((addr) => addr.id !== id));
      setAddressToDelete(null);
      setAddressFeedback('Removed address from Demo Preview.');
      return;
    }

    try {
      await deleteAddress(id);
      setAddresses((prev) => prev.filter((addr) => addr.id !== id));
      setAddressToDelete(null);
    } catch (error) {
      setAddressToDelete(null);
      setAddressFeedback(error?.message || 'Unable to remove address.');
    }
  };

  const handleConfirmLogout = () => {
    setLogoutDialogOpen(false);
    if (isAuthenticated) {
      logout();
    }
    setIsDemoPreview(false);
    setActiveTab('profile');
    if (isAuthenticated) {
      navigate('/login');
    }
  };

  // Protected access guard when unauthenticated and not explicitly previewing UI
  if (!isAuthenticated && !isDemoPreview) {
    return (
      <PageLayout>
        <div className="mx-auto max-w-container px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'My Account' },
            ]}
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[32px]">
              My Account
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1 text-[11.5px] font-medium text-muted shadow-sm">
              <Lock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>Protected Customer Portal</span>
            </span>
          </div>

          <div className="mt-6 mb-14 rounded-hero border border-border bg-surface p-8 text-center shadow-card sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>

            <h2 className="mt-4 text-[20px] font-bold text-ink">
              Sign in Required for Customer Account Access
            </h2>

            <p className="mx-auto mt-2 max-w-lg text-[13.5px] leading-relaxed text-muted">
              Your profile, saved addresses, and order history are private and
              only displayed when authenticated via a verified customer session.
              No unverified or sample customer details are shown by default.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/login"
                state={{ from: '/account' }}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                <span>Sign In to My Account</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center rounded-full border border-border bg-background px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-accent"
              >
                Create Account
              </Link>

              <button
                type="button"
                onClick={() => setIsDemoPreview(true)}
                className="inline-flex items-center rounded-full border border-primary/30 bg-accent/55 px-5 py-2.5 text-[13.5px] font-semibold text-primary-dark transition-colors hover:bg-accent"
              >
                Load Demo Account Preview
              </button>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'My Account' },
          ]}
        />

        {/* Header Row */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[32px]">
            My Account
          </h1>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1 text-[11.5px] font-medium text-muted shadow-sm">
            <Lock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>
              {isAuthenticated
                ? 'Protected Customer Portal'
                : 'Demo Account UI Preview'}
            </span>
          </span>
        </div>

        {isDemoPreview && !isAuthenticated ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-card border border-warning/30 bg-warning/10 px-4 py-2.5 text-[12.5px] text-ink">
            <span>
              <strong>Demo Preview Mode:</strong> Showing sample customer UI
              layout for frontend inspection only. Live account data loads from{' '}
              <code>/api/v1/account</code> after backend sign-in (Phase 8).
            </span>
            <button
              type="button"
              onClick={() => setIsDemoPreview(false)}
              className="font-semibold text-primary underline hover:text-primary-dark"
            >
              Exit Preview
            </button>
          </div>
        ) : null}

        {isLoadingAccount ? (
          <div className="mt-6 mb-14">
            <LoadingState message="Loading your account details..." />
          </div>
        ) : accountLoadError ? (
          <div className="mt-6 mb-14">
            <ErrorState message={accountLoadError} />
          </div>
        ) : profile ? (
          <div className="mt-5 mb-14 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left Sidebar Card */}
            <aside
              aria-label="Account sections"
              className="rounded-hero border border-border bg-surface p-4 shadow-card lg:col-span-3"
            >
              <div className="border-b border-border px-2 pb-3.5">
                <p className="truncate text-[14.5px] font-semibold text-ink">
                  {profile.name}
                </p>
                <p className="mt-0.5 truncate text-[12px] text-muted">
                  {profile.email}
                </p>
              </div>

              <nav aria-label="Account menu" className="mt-3 space-y-1">
                {SIDEBAR_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isActive
                          ? 'bg-accent/80 font-semibold text-primary-dark'
                          : 'font-medium text-ink/80 hover:bg-background hover:text-ink'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-primary' : 'text-muted'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-3 border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => setLogoutDialogOpen(true)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium text-muted transition-colors hover:bg-danger/5 hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                >
                  <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isAuthenticated ? 'Logout' : 'Exit Demo Preview'}</span>
                </button>
              </div>
            </aside>

            {/* Right Main Panel */}
            <section
              aria-live="polite"
              className="rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8 lg:col-span-9"
            >
              {/* TAB 1: MY PROFILE */}
              {activeTab === 'profile' ? (
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                    <div>
                      <h2 className="text-[18px] font-semibold text-ink">
                        My Profile
                      </h2>
                      <p className="mt-0.5 text-[12.5px] text-muted">
                        Personal details belonging to your authenticated{' '}
                        {store.shopName} account.
                      </p>
                    </div>

                    {!isEditingProfile ? (
                      <button
                        type="button"
                        onClick={startEditProfile}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <Pencil className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span>Edit Profile</span>
                      </button>
                    ) : null}
                  </div>

                  {profileFeedback ? (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-primary/25 bg-accent/55 px-4 py-2.5 text-[12.5px] font-medium text-primary-dark">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{profileFeedback}</span>
                    </div>
                  ) : null}

                  {isEditingProfile ? (
                    <form onSubmit={handleSaveProfile} noValidate className="mt-5 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormField
                          id="profile-name"
                          label="Full Legal Name"
                          required
                          value={profileDraft.name}
                          onChange={(e) =>
                            setProfileDraft((p) => ({ ...p, name: e.target.value }))
                          }
                          error={profileErrors.name}
                        />
                        <FormField
                          id="profile-email"
                          label="Email Address"
                          type="email"
                          required
                          value={profileDraft.email}
                          onChange={(e) =>
                            setProfileDraft((p) => ({ ...p, email: e.target.value }))
                          }
                          error={profileErrors.email}
                        />
                        <FormField
                          id="profile-mobile"
                          label="Mobile Number"
                          type="tel"
                          required
                          value={profileDraft.mobile}
                          onChange={(e) =>
                            setProfileDraft((p) => ({ ...p, mobile: e.target.value }))
                          }
                          error={profileErrors.mobile}
                        />
                        <FormField
                          id="profile-pickup"
                          label="Preferred Pickup Store"
                          value={profileDraft.preferredPickupStore}
                          onChange={(e) =>
                            setProfileDraft((p) => ({
                              ...p,
                              preferredPickupStore: e.target.value,
                            }))
                          }
                        />
                      </div>

                      {profileErrors.submit ? (
                        <p role="alert" className="text-[12.5px] font-medium text-danger">
                          {profileErrors.submit}
                        </p>
                      ) : null}

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="submit"
                          disabled={isSavingProfile}
                          className="rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
                        >
                          {isSavingProfile ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsEditingProfile(false)}
                          className="rounded-full border border-border bg-surface px-5 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-background"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-card border border-border bg-background/60 p-4">
                        <dt className="text-[11.5px] font-medium text-muted">
                          Full Legal Name
                        </dt>
                        <dd className="mt-1 text-[14px] font-semibold text-ink">
                          {profile.name}
                        </dd>
                      </div>

                      <div className="rounded-card border border-border bg-background/60 p-4">
                        <dt className="text-[11.5px] font-medium text-muted">
                          Email Address
                        </dt>
                        <dd className="mt-1 break-all text-[14px] font-semibold text-ink">
                          {profile.email}
                        </dd>
                      </div>

                      <div className="rounded-card border border-border bg-background/60 p-4">
                        <dt className="text-[11.5px] font-medium text-muted">
                          Mobile Number
                        </dt>
                        <dd className="mt-1 text-[14px] font-semibold text-ink">
                          {profile.mobile}
                        </dd>
                      </div>

                      <div className="rounded-card border border-border bg-background/60 p-4">
                        <dt className="text-[11.5px] font-medium text-muted">
                          Preferred Pickup Store
                        </dt>
                        <dd className="mt-1 text-[14px] font-semibold text-ink">
                          {profile.preferredPickupStore}
                        </dd>
                      </div>
                    </dl>
                  )}
                </div>
              ) : null}

              {/* TAB 2: MY ADDRESSES */}
              {activeTab === 'addresses' ? (
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                    <div>
                      <h2 className="text-[18px] font-semibold text-ink">
                        My Saved Addresses
                      </h2>
                      <p className="mt-0.5 text-[12.5px] text-muted">
                        Manage saved contact and enquiry addresses attached to
                        your account.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setAddressErrors({});
                        setShowAddAddressForm((prev) => !prev);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-primary-dark"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{showAddAddressForm ? 'Close Form' : 'Add Address'}</span>
                    </button>
                  </div>

                  {addressFeedback ? (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-primary/25 bg-accent/55 px-4 py-2.5 text-[12.5px] font-medium text-primary-dark">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{addressFeedback}</span>
                    </div>
                  ) : null}

                  {showAddAddressForm ? (
                    <form
                      onSubmit={handleAddAddress}
                      noValidate
                      className="mt-5 rounded-card border border-border bg-background/60 p-4 sm:p-5"
                    >
                      <h3 className="text-[14.5px] font-semibold text-ink">
                        Add New Address
                      </h3>

                      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormField
                          id="addr-label"
                          label="Address Label"
                          value={addressForm.label}
                          onChange={(e) =>
                            setAddressForm((p) => ({ ...p, label: e.target.value }))
                          }
                          placeholder="e.g. Home or Work"
                        />
                        <FormField
                          id="addr-pincode"
                          label="PIN / Postal Code"
                          required
                          value={addressForm.pincode}
                          onChange={(e) =>
                            setAddressForm((p) => ({
                              ...p,
                              pincode: e.target.value,
                            }))
                          }
                          error={addressErrors.pincode}
                        />
                        <FormField
                          id="addr-line1"
                          label="Street Address"
                          required
                          value={addressForm.line1}
                          onChange={(e) =>
                            setAddressForm((p) => ({ ...p, line1: e.target.value }))
                          }
                          error={addressErrors.line1}
                          className="sm:col-span-2"
                        />
                        <FormField
                          id="addr-city"
                          label="City"
                          required
                          value={addressForm.city}
                          onChange={(e) =>
                            setAddressForm((p) => ({ ...p, city: e.target.value }))
                          }
                          error={addressErrors.city}
                        />
                        <FormField
                          id="addr-state"
                          label="State"
                          required
                          value={addressForm.state}
                          onChange={(e) =>
                            setAddressForm((p) => ({ ...p, state: e.target.value }))
                          }
                          error={addressErrors.state}
                        />
                      </div>

                      {addressErrors.submit ? (
                        <p role="alert" className="mt-3 text-[12px] font-medium text-danger">
                          {addressErrors.submit}
                        </p>
                      ) : null}

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <button
                          type="submit"
                          className="rounded-full bg-primary px-5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-primary-dark"
                        >
                          Save Address
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowAddAddressForm(false)}
                          className="rounded-full border border-border bg-surface px-4 py-2 text-[12.5px] font-semibold text-ink hover:bg-background"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : null}

                  <div className="mt-5">
                    {addresses.length === 0 ? (
                      <EmptyState
                        title="No saved addresses yet"
                        message="Add an address for future store coordination enquiries or pickup preferences."
                      />
                    ) : (
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {addresses.map((addr) => (
                          <div
                            key={addr.id}
                            className="flex flex-col justify-between rounded-card border border-border bg-background/60 p-4"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[14px] font-semibold text-ink">
                                  {addr.label}
                                </span>
                                {addr.isDefault ? (
                                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
                                    Default
                                  </span>
                                ) : null}
                              </div>
                              <p className="mt-1.5 text-[13px] text-ink">
                                {addr.line1}
                              </p>
                              <p className="mt-0.5 text-[12.5px] text-muted">
                                {addr.city}, {addr.state} – {addr.pincode}
                              </p>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/70 pt-3 text-[12px]">
                              {!addr.isDefault ? (
                                <button
                                  type="button"
                                  onClick={() => handleSetDefaultAddress(addr.id)}
                                  className="font-semibold text-primary hover:text-primary-dark"
                                >
                                  Set as Default
                                </button>
                              ) : null}
                              <button
                                type="button"
                                onClick={() => setAddressToDelete(addr)}
                                className="inline-flex items-center gap-1 font-semibold text-danger hover:opacity-80"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : null}

              {/* TAB 3: MY ORDERS */}
              {activeTab === 'orders' ? (
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                    <div>
                      <h2 className="text-[18px] font-semibold text-ink">
                        My Orders
                      </h2>
                      <p className="mt-0.5 text-[12.5px] text-muted">
                        Order request history and prescription verification updates
                        are scoped strictly to your authenticated customer account.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <EmptyState
                      title="Order history links to dedicated tracking"
                      message="View customer-specific order requests or verify an individual request reference directly on the Track Order page."
                      action={
                        <div className="flex flex-wrap justify-center gap-3">
                          <Link
                            to="/track-order"
                            className="rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                          >
                            Track an Order Request
                          </Link>
                          <Link
                            to="/prescription"
                            className="rounded-full border border-border bg-background px-5 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-accent"
                          >
                            Upload Prescription
                          </Link>
                        </div>
                      }
                    />
                  </div>
                </div>
              ) : null}

              {/* TAB 4: ACCOUNT SETTINGS */}
              {activeTab === 'settings' ? (
                <div>
                  <div className="border-b border-border pb-4">
                    <h2 className="text-[18px] font-semibold text-ink">
                      Account Settings
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-muted">
                      Communication preferences and session controls for your
                      customer account.
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-card border border-border bg-background/60 p-4">
                      <div>
                        <p className="text-[13.5px] font-semibold text-ink">
                          Counter Pickup Readiness Updates
                        </p>
                        <p className="mt-0.5 text-[12px] text-muted">
                          Allow desk updates when OTC pickup items are verified and
                          packed.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={pickupNotifications}
                        onChange={(e) => setPickupNotifications(e.target.checked)}
                        className="h-4 w-4 rounded border-border text-primary focus:ring-primary/30"
                      />
                    </label>

                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-card border border-border bg-background/60 p-4">
                      <div>
                        <p className="text-[13.5px] font-semibold text-ink">
                          Pharmacist Review Alerts
                        </p>
                        <p className="mt-0.5 text-[12px] text-muted">
                          Receive status reminders when staff review an uploaded
                          prescription.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={rxStatusAlerts}
                        onChange={(e) => setRxStatusAlerts(e.target.checked)}
                        className="h-4 w-4 rounded border-border text-primary focus:ring-primary/30"
                      />
                    </label>

                    <div className="rounded-card border border-border bg-background/60 p-4 text-[12.5px] text-muted">
                      Review our{' '}
                      <Link
                        to="/privacy-policy"
                        className="font-semibold text-primary underline hover:text-primary-dark"
                      >
                        Privacy Policy
                      </Link>{' '}
                      and{' '}
                      <Link
                        to="/terms-and-conditions"
                        className="font-semibold text-primary underline hover:text-primary-dark"
                      >
                        Terms &amp; Conditions
                      </Link>{' '}
                      for data protection and pharmacy request policies.
                    </div>
                  </div>
                </div>
              ) : null}
            </section>
          </div>
        ) : null}
      </div>

      {/* Confirm Address Removal */}
      <ConfirmDialog
        open={Boolean(addressToDelete)}
        title="Remove Saved Address"
        message={
          addressToDelete
            ? `Are you sure you want to remove "${addressToDelete.label}" (${addressToDelete.line1}) from your account?`
            : ''
        }
        confirmLabel="Remove Address"
        onConfirm={confirmDeleteAddress}
        onCancel={() => setAddressToDelete(null)}
      />

      {/* Confirm Logout / Exit Demo Preview */}
      <ConfirmDialog
        open={logoutDialogOpen}
        title={isAuthenticated ? 'Sign Out of MediCare' : 'Exit Demo Preview'}
        message={
          isAuthenticated
            ? 'You will be signed out of your protected customer session on this device.'
            : 'Return to the protected login prompt view without keeping sample customer preview data active?'
        }
        confirmLabel={isAuthenticated ? 'Sign Out' : 'Exit Preview'}
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutDialogOpen(false)}
      />
    </PageLayout>
  );
}
