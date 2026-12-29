import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileText,
  MessageCircle,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import SearchBar from '../../components/common/SearchBar';
import SectionTitle from '../../components/common/SectionTitle';
import CategoryCard from '../../components/products/CategoryCard';
import ProductCard from '../../components/products/ProductCard';
import { useStore } from '../../context/StoreContext';
import { getWhatsAppHref } from '../../data/storeConfig';
import {
  FEATURED_DEMO_PRODUCTS,
  HOME_CATEGORIES,
  PATIENT_EXPERIENCE_HIGHLIGHTS,
  PHARMACY_SERVICES,
  POPULAR_HEALTHCARE_PRODUCTS,
  WHY_CHOOSE_FEATURES,
} from '../../data/homeData';
import heroPharmacyImg from '../../assets/hero-pharmacy.webp';
import pharmacistCareImg from '../../assets/pharmacist-care.webp';

const FEATURE_ICONS = {
  ClipboardCheck,
  BadgeCheck,
  Zap,
  ShieldCheck,
};

export default function HomePage() {
  const store = useStore();
  const whatsappHref = getWhatsAppHref();

  return (
    <PageLayout>
      {/* Hero Banner */}
      <section aria-labelledby="hero-heading" className="pt-4 sm:pt-6">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 overflow-hidden rounded-hero bg-primary-dark shadow-card lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-12 xl:p-16">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent sm:text-[10.5px]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Local Retail Pharmacy • Pharmacist Support</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-4 text-[28px] font-bold leading-[1.12] tracking-tight text-white sm:text-[40px] lg:text-[46px] xl:text-[52px]"
              >
                Precision pharmacy care for everyday health.
              </h1>

              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-white/85 sm:text-[15.5px]">
                Explore over-the-counter wellness, dermatologist-trusted skincare,
                and home diagnostic devices with direct pharmacist support.
                Prescription items are informational only and require in-store
                verification.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#199969] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
                >
                  Explore Demo Catalog
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-surface px-6 py-3 text-[13.5px] font-semibold text-primary-dark transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
                >
                  Ask a Pharmacist
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] bg-primary-dark sm:aspect-[16/9] lg:col-span-6 lg:aspect-auto lg:min-h-[420px] xl:min-h-[460px]">
              <img
                src={heroPharmacyImg}
                alt="Bright modern MediCare retail pharmacy interior with consultation counter"
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search & Quick Request Card */}
      <section
        id="home-search-section"
        aria-labelledby="search-heading"
        className="mt-6 sm:mt-8"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="mx-auto max-w-[820px] rounded-hero border border-border bg-surface shadow-card">
            <h2 id="search-heading" className="sr-only">
              Search for Medicine or Request via WhatsApp and Prescription
            </h2>

            <div id="home-search-bar" className="-mx-px -mt-px">
              <SearchBar
                variant="elevated"
                placeholder="Search for Medicine"
                inputId="home-product-search"
              />
            </div>

            <div className="px-4 py-4 sm:px-6 sm:py-4">
              <div className="flex items-center justify-center gap-3 sm:gap-4">
                <span className="h-px flex-1 max-w-[110px] bg-border" aria-hidden="true" />
                <span className="text-[12px] font-semibold text-ink sm:text-[12.5px]">
                  You can also order via
                </span>
                <span className="h-px flex-1 max-w-[110px] bg-border" aria-hidden="true" />
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-[13px] font-semibold text-ink shadow-sm transition-all hover:border-primary/40 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-[13px] font-semibold text-ink shadow-sm transition-all hover:border-primary/40 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>Contact Pharmacy</span>
                  </Link>
                )}

                <Link
                  to="/prescription"
                  className="inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-[13px] font-semibold text-ink shadow-sm transition-all hover:border-primary/40 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <FileText
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  <span>Upload Prescription</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Categories */}
      <motion.section
        aria-labelledby="categories-heading"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.3 }}
        className="mt-12 sm:mt-14"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <SectionTitle
            headingId="categories-heading"
            title="Shop by Categories"
            subtitle="Select a department to filter our demo pharmacy catalog."
          />
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 xl:gap-5">
            {HOME_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Featured Demo Products */}
      <motion.section
        id="featured-products"
        aria-labelledby="featured-products-heading"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.3 }}
        className="mt-12 sm:mt-14"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <SectionTitle
            headingId="featured-products-heading"
            title="Featured Demo Products"
            subtitle="Illustrative demo catalog items. Prescription-required entries are informational only and not sold or dispensed online."
          />
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
            {FEATURED_DEMO_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Popular Healthcare Products */}
      <motion.section
        id="popular-healthcare"
        aria-labelledby="popular-healthcare-heading"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.3 }}
        className="mt-12 sm:mt-14"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <SectionTitle
            headingId="popular-healthcare-heading"
            title="Popular Healthcare Products"
            subtitle="Everyday wellness essentials curated for home care and prevention."
          />
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
            {POPULAR_HEALTHCARE_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Why Choose MediCare */}
      <motion.section
        aria-labelledby="why-choose-heading"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.3 }}
        className="mt-12 sm:mt-14"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <SectionTitle
            headingId="why-choose-heading"
            title="Why Choose MediCare"
            subtitle="Local pharmacy standards built around safe, guided health care."
          />
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
            {WHY_CHOOSE_FEATURES.map((item) => {
              const Icon = FEATURE_ICONS[item.icon] || ShieldCheck;
              return (
                <div
                  key={item.id}
                  className="rounded-card border border-border bg-surface p-5 shadow-card"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Our Pharmacy Services */}
      <motion.section
        aria-labelledby="services-heading"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.3 }}
        className="mt-12 sm:mt-14"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <SectionTitle
            headingId="services-heading"
            title="Our Pharmacy Services"
            subtitle="In-store clinical care designed around your everyday health."
          />
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
            {PHARMACY_SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-card border border-border bg-surface p-5 shadow-card transition-colors hover:border-primary/35"
              >
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-primary">
                    {service.tag}
                  </p>
                  <h3 className="mt-1.5 text-[15.5px] font-semibold leading-snug text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>

                <Link
                  to={service.to}
                  className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Calm Modern Space Story Section */}
      <motion.section
        aria-labelledby="story-heading"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.3 }}
        className="mt-12 sm:mt-14"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 items-center gap-6 rounded-hero border border-border bg-surface p-5 shadow-card sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9">
            <div className="overflow-hidden rounded-xl bg-background aspect-[16/10] lg:col-span-6">
              <img
                src={pharmacistCareImg}
                alt="Pharmacist in white coat carefully organizing bottles at the MediCare counter"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-primary">
                Public Pharmacy Environment
              </p>
              <h2
                id="story-heading"
                className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px] xl:text-[36px]"
              >
                A calm, modern space built around human care.
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[15.5px]">
                MediCare pairs clinical retail standards with unhurried personal
                advice. Whether you are picking up daily wellness essentials or
                verifying a prescription, our pharmacy team is ready to help.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5 sm:grid-cols-3">
                {store.storeHighlights.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-[20px] font-bold tracking-tight text-ink sm:text-[22px]">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-muted">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Patient Experience Highlights (Illustrative Demo Examples) */}
      <motion.section
        id="patient-highlights"
        aria-labelledby="highlights-heading"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.3 }}
        className="mt-12 sm:mt-14"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <SectionTitle
            headingId="highlights-heading"
            eyebrow="Illustrative Demo Examples (Not Verified Reviews)"
            title="Patient Experience Highlights"
            subtitle="Sample layout previews only, demonstrating how verified patient notes appear in production."
          />

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {PATIENT_EXPERIENCE_HIGHLIGHTS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-card border border-border bg-surface p-5 shadow-card"
              >
                <blockquote className="text-[13.5px] leading-relaxed text-ink/90">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between gap-2 border-t border-border/70 pt-3.5 text-[12px]">
                  <span className="font-semibold text-ink">{item.author}</span>
                  <span className="text-muted">{item.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Store Location & Opening Hours + Need Help Choosing CTA */}
      <section aria-label="Store location and pharmacy support" className="mt-12 pb-14 sm:mt-14 sm:pb-16">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 xl:gap-6">
            <div className="flex flex-col justify-between rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8 lg:col-span-7">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-primary">
                  Visit In Person
                </p>
                <h2 className="mt-1.5 text-[22px] font-semibold tracking-tight text-ink sm:text-[25px]">
                  Store Location &amp; Opening Hours
                </h2>
                <p className="mt-2 text-[13.5px] text-muted">
                  {store.address} — {store.addressNote}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    {store.openingHours.weekdayLabel}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted">
                    {store.openingHours.weekdayHours}
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    {store.openingHours.weekendLabel}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted">
                    {store.openingHours.weekendHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-hero bg-primary-dark p-6 text-white shadow-card sm:p-8 lg:col-span-5">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-accent/90">
                  Direct Support
                </p>
                <h2 className="mt-1.5 text-[22px] font-semibold tracking-tight text-white sm:text-[25px]">
                  Need help choosing?
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">
                  Message our pharmacy desk or send a general availability enquiry
                  before visiting.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#199969] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
                >
                  Contact Pharmacy
                </Link>
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-surface px-5 py-2.5 text-[13px] font-semibold text-primary-dark transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
                  >
                    <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
