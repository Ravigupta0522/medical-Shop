import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SearchBar from '../common/SearchBar';
import {
  BadgePercent,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cross,
  MapPin,
  Menu,
  Phone,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { getPhoneHref } from '../../data/storeConfig';

const NAV_ITEMS = [
  { label: 'Categories', to: '/categories' },
  { label: 'All Medicines', to: '/products' },
  { label: 'Healthcare', to: '/products?category=devices' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Our Gallery', to: '/gallery' },
  { label: 'Patient Story', to: '/#patient-highlights' },
  { label: 'Contact', to: '/contact' },
];

const LOCATION_STORAGE_KEY = 'medicare_selected_location_v1';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(() => {
    try {
      return window.sessionStorage.getItem(LOCATION_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const { totalCount } = useCart();
  const { user, isAuthenticated } = useAuth();
  const store = useStore();
  const location = useLocation();
  const constantHeaderRef = useRef(null);
  const [showHeaderSearch, setShowHeaderSearch] = useState(false);

  const phoneHref = getPhoneHref();

  useEffect(() => {
    if (location.pathname !== '/') {
      setShowHeaderSearch(false);
      return;
    }

    let rafId = 0;
    const updateHeaderSearchVisibility = () => {
      const searchEl = document.getElementById('home-search-bar');
      if (!searchEl) {
        setShowHeaderSearch(false);
        return;
      }
      const headerBottom = constantHeaderRef.current
        ? constantHeaderRef.current.getBoundingClientRect().bottom
        : 124;
      const searchTop = searchEl.getBoundingClientRect().top;
      setShowHeaderSearch(searchTop <= headerBottom - 12);
    };

    const handleScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateHeaderSearchVisibility);
    };

    updateHeaderSearchVisibility();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen && !locationModalOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setLocationModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, locationModalOpen]);

  const saveLocationChoice = (label) => {
    setSelectedLocation(label);
    try {
      if (label) {
        window.sessionStorage.setItem(LOCATION_STORAGE_KEY, label);
      } else {
        window.sessionStorage.removeItem(LOCATION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors cleanly.
    }
  };

  const handlePinSubmit = (event) => {
    event.preventDefault();
    const cleaned = pinInput.trim();
    if (!/^[1-9]\d{5}$/.test(cleaned)) {
      setPinError('Enter a valid 6-digit PIN code.');
      return;
    }
    setPinError('');
    saveLocationChoice(`PIN: ${cleaned} (Enquiry)`);
    setLocationModalOpen(false);
  };

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    if (item.to.startsWith('/#')) {
      const id = item.to.slice(2);
      if (location.pathname === '/') {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-surface shadow-sm">
        <div ref={constantHeaderRef}>
        {/* Slim configured store info & demo disclosure bar */}
        <div className="bg-primary-dark text-white">
          <div className="mx-auto flex max-w-container flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 text-[11px] sm:px-6 sm:text-[11.5px] lg:px-10 xl:px-12">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-1.5 text-white/95 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>Pharmacy Desk: {store.phone}</span>
                </a>
              ) : null}
              <span className="inline-flex items-center gap-1.5 text-white/90">
                <Clock className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{store.dailyHoursBanner}</span>
              </span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
              <span>{store.demoBannerText}</span>
            </div>
          </div>
        </div>

        {/* Main Header Bar: Brand + Location on left; Scroll Search in center; Log in, Offers, Cart on right */}
        <div className="border-b border-border bg-surface">
          <div className="mx-auto flex h-16 max-w-container items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 xl:px-12">
            {/* Left: Brand Logo + Divider + Location Selector */}
            <div className="flex shrink-0 items-center gap-3 sm:gap-5">
              <Link
                to="/"
                className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-sm">
                  <Cross className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-[10px] font-medium italic leading-none text-primary">
                    {store.shopSubtitle}
                  </span>
                  <span className="mt-0.5 text-[18px] font-bold leading-none tracking-tight text-primary-dark">
                    {store.shopName}
                  </span>
                </span>
              </Link>

              <span
                className="hidden h-8 w-px shrink-0 bg-border sm:block"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => {
                  setPinError('');
                  setLocationModalOpen(true);
                }}
                aria-label="Select store pickup or area location"
                className="hidden min-w-0 flex-col items-start rounded-lg px-2 py-1 text-left transition-colors hover:bg-background sm:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="text-[11px] leading-none text-muted">
                  Pickup / Enquiry to
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold leading-none text-ink">
                  <span className="truncate max-w-[115px] lg:max-w-[155px] xl:max-w-[205px]">
                    {selectedLocation || 'Select Location'}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                </span>
              </button>
            </div>

            {/* Center: Home scroll-activated sticky pill search bar */}
            {location.pathname === '/' ? (
              <div
                aria-hidden={!showHeaderSearch}
                className={`hidden md:flex flex-1 justify-center px-2 lg:px-5 transition-all duration-200 ${
                  showHeaderSearch
                    ? 'visible translate-y-0 opacity-100'
                    : 'invisible pointer-events-none -translate-y-1 opacity-0'
                }`}
              >
                <div className="w-full max-w-[460px] xl:max-w-[540px]">
                  <SearchBar
                    variant="header-pill"
                    placeholder="Search for Medicine"
                    inputId="header-product-search"
                  />
                </div>
              </div>
            ) : null}

            {/* Right: Hello Log in, Offers, Cart + Mobile Menu */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-5 lg:gap-7">
              <Link
                to={isAuthenticated ? '/account' : '/login'}
                className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:bg-accent/60 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <User className="h-[18px] w-[18px] shrink-0 text-ink/80" aria-hidden="true" />
                <span className="hidden md:inline-flex items-center gap-1 whitespace-nowrap">
                  <span>
                    {isAuthenticated && user?.name
                      ? `Hello, ${user.name.split(' ')[0]}`
                      : 'Hello, Log in'}
                  </span>
                  {!isAuthenticated ? (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-danger"
                      aria-hidden="true"
                    />
                  ) : null}
                </span>
              </Link>

              <Link
                to="/offers"
                className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:bg-accent/60 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <BadgePercent
                  className="h-[18px] w-[18px] shrink-0 text-ink/80"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline whitespace-nowrap">Offers</span>
              </Link>

              <Link
                to="/cart"
                aria-label={`Shopping cart with ${totalCount} items`}
                className="relative inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:bg-accent/60 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="relative">
                  <ShoppingCart
                    className="h-[18px] w-[18px] shrink-0 text-ink/80"
                    aria-hidden="true"
                  />
                  {totalCount > 0 ? (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                      {totalCount}
                    </span>
                  ) : null}
                </span>
                <span className="hidden sm:inline whitespace-nowrap">
                  Cart{totalCount > 0 ? ` (${totalCount})` : ''}
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-primary-nav"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-ink transition-colors hover:bg-accent lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Slim Desktop Primary Navigation Strip */}
          <nav
            aria-label="Primary navigation"
            className="hidden border-t border-border/70 bg-background lg:block"
          >
            <div className="mx-auto flex max-w-container items-center justify-center gap-7 px-4 py-2 lg:px-10 xl:gap-9 xl:px-12">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => handleNavClick(item)}
                  className="whitespace-nowrap text-[13px] font-medium text-ink/85 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-0.5"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
          </div>
        </div>

        {/* Compact mobile sticky search strip once scrolled past hero search */}
        {location.pathname === '/' && showHeaderSearch && !mobileMenuOpen ? (
          <div className="border-b border-border bg-surface px-4 py-2 md:hidden">
            <SearchBar
              variant="header-pill"
              placeholder="Search for Medicine"
              inputId="mobile-header-product-search"
            />
          </div>
        ) : null}

          {/* Mobile navigation drawer */}
          {mobileMenuOpen ? (
            <nav
              id="mobile-primary-nav"
              aria-label="Mobile navigation"
              className="border-t border-border bg-surface px-4 py-3 lg:hidden"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPinError('');
                  setLocationModalOpen(true);
                }}
                className="mb-2 flex w-full items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-left text-[12.5px] sm:hidden"
              >
                <span className="inline-flex items-center gap-2 font-medium text-ink">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{selectedLocation || 'Select Location'}</span>
                </span>
                <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </button>

              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={() => handleNavClick(item)}
                      className="block rounded-lg px-3 py-2 text-[14px] font-medium text-ink transition-colors hover:bg-accent hover:text-primary-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
      </header>

      {/* Location / Store Pickup Selection Modal */}
      {locationModalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[1px]"
          onClick={() => setLocationModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-modal-title"
            className="w-full max-w-md rounded-hero border border-border bg-surface p-6 shadow-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="location-modal-title"
                  className="text-[18px] font-semibold text-ink"
                >
                  Choose Pickup or Area Enquiry
                </h2>
                <p className="mt-1 text-[12.5px] text-muted">
                  Pick in-store counter pickup or enter your PIN code to note a
                  local delivery enquiry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLocationModalOpen(false)}
                aria-label="Close location dialog"
                className="rounded-lg p-1 text-muted transition-colors hover:bg-background hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 rounded-card border border-primary/25 bg-accent/50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    In-Store Counter Pickup (Free)
                  </p>
                  <p className="mt-1 text-[12px] text-muted">{store.address}</p>
                  <p className="mt-0.5 text-[11.5px] text-primary-dark font-medium">
                    {store.dailyHoursBanner}
                  </p>
                </div>
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  saveLocationChoice('Store Pickup');
                  setLocationModalOpen(false);
                }}
                className="mt-3 w-full rounded-full bg-primary px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Use Store Pickup
              </button>
            </div>

            <form onSubmit={handlePinSubmit} className="mt-4 border-t border-border pt-4">
              <label
                htmlFor="header-pin-input"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Or Enter 6-Digit PIN Code (Enquiry)
              </label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  id="header-pin-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value.replace(/\D/g, ''));
                    if (pinError) setPinError('');
                  }}
                  placeholder="e.g. 560038"
                  className="h-10 flex-1 rounded-full border border-border bg-background/60 px-4 text-[13.5px] text-ink placeholder:text-muted/75 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/15"
                />
                <button
                  type="submit"
                  className="h-10 shrink-0 rounded-full border border-primary bg-surface px-4 text-[12.5px] font-semibold text-primary transition-colors hover:bg-accent"
                >
                  Apply PIN
                </button>
              </div>
              {pinError ? (
                <p role="alert" className="mt-1.5 text-[11.5px] font-medium text-danger">
                  {pinError}
                </p>
              ) : null}
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Local delivery serviceability is subject to shop and pharmacist
                confirmation; this does not promise instant delivery.
              </p>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
