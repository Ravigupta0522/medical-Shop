import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Bus,
  CircleParking,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Store,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import { useStore } from '../../context/StoreContext';
import {
  getMapsHref,
  getPhoneHref,
  getWhatsAppHref,
} from '../../data/storeConfig';
import heroPharmacyImg from '../../assets/hero-pharmacy.webp';

const LANDMARK_ICONS = {
  'plaza-entrance': Building2,
  'transit-stop': Bus,
  'customer-parking': CircleParking,
};

export default function StoreLocationPage() {
  const store = useStore();
  const phoneHref = getPhoneHref();
  const whatsappHref = getWhatsAppHref(
    'Hello MediCare Pharmacy Desk, could you confirm directions and counter pickup timing?'
  );
  const mapsHref = getMapsHref();

  const [showDetailedMapInfo, setShowDetailedMapInfo] = useState(false);

  const landmarks = store.nearbyLandmarks || [];

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Store Location' },
          ]}
        />

        {/* Hero Split Card */}
        <section
          aria-labelledby="store-location-hero-heading"
          className="mt-3 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-9">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                Configurable Store Location &amp; Directions
              </span>

              <h1
                id="store-location-hero-heading"
                className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]"
              >
                Visit Our {store.shopName} Store
              </h1>

              <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
                Find our retail pharmacy counter for in-store pharmacist
                verification, OTC wellness pickup, and face-to-face product
                guidance. Address and map coordinates are configurable for your
                live store.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {mapsHref ? (
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                ) : null}

                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-accent/60 px-5 py-2.5 text-[13px] font-semibold text-primary-dark transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Call Store</span>
                  </a>
                ) : null}

                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-background lg:col-span-5">
              <img
                src={heroPharmacyImg}
                alt="Illustrative MediCare retail pharmacy storefront interior and consultation counter"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Main 2-Column Map + Store Details */}
        <section
          aria-label="Store map and address information"
          className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
        >
          {/* Left: Interactive Store Map Card */}
          <div
            id="interactive-store-map"
            className="flex flex-col overflow-hidden rounded-hero border border-border bg-surface shadow-card lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
              <div className="min-w-0">
                <h2 className="text-[16px] font-semibold text-ink">
                  Interactive Store Map
                </h2>
                <p className="mt-0.5 text-[12px] text-muted">
                  Configurable Store Location
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowDetailedMapInfo((prev) => !prev)}
                  aria-pressed={showDetailedMapInfo}
                  className="inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {showDetailedMapInfo ? 'Show Map Card View' : 'Toggle Map Details'}
                </button>

                {mapsHref ? (
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            {showDetailedMapInfo && store.mapEmbedUrl ? (
              <div className="min-h-[340px] flex-1 bg-background">
                <iframe
                  title={`${store.shopName} configured Google Map`}
                  src={store.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[360px] w-full border-0"
                />
              </div>
            ) : showDetailedMapInfo ? (
              <div className="flex flex-1 flex-col justify-center bg-accent/45 p-6 sm:p-8">
                <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                        Map Configuration Summary
                      </p>
                      <h3 className="text-[15px] font-semibold text-ink">
                        {store.shopName} Retail Pharmacy
                      </h3>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2.5 border-t border-border pt-4 text-[12.5px]">
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted">Configured Address</dt>
                      <dd className="text-right font-medium text-ink">
                        {store.address}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted">Map Query / Coordinates</dt>
                      <dd className="text-right font-medium text-ink">
                        {store.mapQuery || 'Falls back to store address'}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted">Embedded Iframe URL</dt>
                      <dd className="text-right font-medium text-muted">
                        Not configured in demo env
                      </dd>
                    </div>
                  </dl>

                  {mapsHref ? (
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-primary-dark"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Configured Query in Google Maps</span>
                    </a>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center bg-accent/50 px-6 py-12 text-center sm:min-h-[360px]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>

                <p className="mt-3.5 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark/80">
                  Configurable Map Preview
                </p>

                <p className="mt-1 text-[16px] font-semibold text-ink">
                  {store.shopName} Retail Pharmacy
                </p>

                <p className="mt-1 max-w-xs text-[12.5px] leading-relaxed text-muted">
                  {store.address}
                </p>

                {mapsHref ? (
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-[12.5px] font-semibold text-ink shadow-sm transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ExternalLink
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    <span>Open in Google Maps</span>
                  </a>
                ) : null}
              </div>
            )}
          </div>

          {/* Right: 3 Stacked Store Info Cards */}
          <aside className="flex flex-col gap-5 lg:col-span-5">
            {/* Full Shop Address */}
            <div className="rounded-hero border border-border bg-surface p-6 shadow-card">
              <div className="flex items-center gap-2 text-ink">
                <Store className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <h2 className="text-[15.5px] font-semibold">Full Shop Address</h2>
              </div>

              <p className="mt-3 text-[13.5px] font-semibold text-ink">
                {store.shopName} Retail Pharmacy
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink">
                {store.address}
              </p>
              <p className="mt-1.5 text-[12px] text-muted">
                {store.addressNote}
              </p>

              {mapsHref ? (
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-primary transition-colors hover:text-primary-dark"
                >
                  <span>Get Directions</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            {/* Opening Hours & Holidays */}
            <div className="rounded-hero border border-border bg-surface p-6 shadow-card">
              <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5">
                <h2 className="inline-flex items-center gap-2 text-[15.5px] font-semibold text-ink">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Opening Hours &amp; Holidays</span>
                </h2>

                <span className="rounded-full bg-accent px-3 py-0.5 text-[11px] font-semibold text-primary-dark">
                  Open Daily
                </span>
              </div>

              <dl className="mt-3.5 divide-y divide-border/70 text-[12.5px]">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-muted">{store.openingHours.weekdayLabel}</dt>
                  <dd className="font-semibold text-ink">
                    {store.openingHours.weekdayHours}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-muted">{store.openingHours.weekendLabel}</dt>
                  <dd className="font-semibold text-ink">
                    {store.openingHours.weekendHours}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-muted">Weekly Holidays</dt>
                  <dd className="text-right font-semibold text-ink">
                    {store.openingHours.weeklyHolidays}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Direct Store Contact */}
            <div className="rounded-hero border border-border bg-surface p-6 shadow-card">
              <h2 className="text-[15.5px] font-semibold text-ink">
                Direct Store Contact
              </h2>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className="flex items-center gap-3 rounded-card border border-border bg-background/60 p-3.5 transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-muted">
                        Click to Call
                      </p>
                      <p className="truncate text-[12.5px] font-semibold text-ink">
                        {store.phone}
                      </p>
                    </div>
                  </a>
                ) : null}

                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-card border border-border bg-background/60 p-3.5 transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-muted">
                        WhatsApp Desk
                      </p>
                      <p className="truncate text-[12.5px] font-semibold text-ink">
                        Message Store
                      </p>
                    </div>
                  </a>
                ) : null}
              </div>
            </div>
          </aside>
        </section>

        {/* Bottom Section: Nearby Landmarks & Access */}
        <section
          aria-labelledby="nearby-landmarks-heading"
          className="mt-6 mb-14 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-primary">
            Easy Navigation • Configurable Demo Landmarks
          </p>
          <h2
            id="nearby-landmarks-heading"
            className="mt-1 text-[22px] font-semibold tracking-tight text-ink sm:text-[24px]"
          >
            Nearby Landmarks &amp; Access
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {landmarks.map((landmark) => {
              const Icon = LANDMARK_ICONS[landmark.id] || MapPin;
              return (
                <div
                  key={landmark.id}
                  className="rounded-card border border-border bg-background/60 p-4"
                >
                  <div className="flex items-center gap-2 text-ink">
                    <Icon
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <h3 className="text-[14px] font-semibold">
                      {landmark.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    {landmark.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
