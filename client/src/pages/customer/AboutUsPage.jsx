import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Eye,
  FileCheck2,
  Flag,
  Headphones,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Store,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import SectionTitle from '../../components/common/SectionTitle';
import { useStore } from '../../context/StoreContext';
import { getPhoneHref } from '../../data/storeConfig';
import heroPharmacyImg from '../../assets/hero-pharmacy.webp';
import pharmacistCareImg from '../../assets/pharmacist-care.webp';
import productBpMonitorImg from '../../assets/product-bp-monitor.webp';

const PILLAR_CARDS = [
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'To make everyday healthcare products, wellness essentials, and pharmacist-guided support accessible through clear, transparent retail care.',
    icon: Flag,
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'A neighborhood pharmacy experience where digital clarity and attentive in-store service work hand in hand for every family.',
    icon: Eye,
  },
  {
    id: 'commitment',
    title: 'Customer Commitment',
    description:
      'Honest product availability, strict prescription verification protocols, and respectful guidance without pushy marketplace distractions.',
    icon: HeartHandshake,
  },
];

const INSIDE_GALLERY = [
  {
    id: 'counter',
    image: pharmacistCareImg,
    alt: 'Illustrative MediCare pharmacist organizing wellness bottles at counter',
    caption: 'Organized OTC & wellness counter',
  },
  {
    id: 'verification',
    image: heroPharmacyImg,
    alt: 'Illustrative MediCare bright retail interior and consultation area',
    caption: 'Dedicated pharmacist verification desk',
  },
  {
    id: 'diagnostics',
    image: productBpMonitorImg,
    alt: 'Digital blood pressure monitor diagnostic care device',
    caption: 'Home monitoring & diagnostic devices',
  },
];

const WHY_CUSTOMERS_CHOOSE = [
  {
    id: 'safety',
    title: 'Pharmacist-First Safety',
    description:
      'Every prescription request is reviewed by authorized pharmacy staff.',
    icon: ShieldCheck,
  },
  {
    id: 'catalog',
    title: 'Transparent Catalog',
    description:
      'Clear pricing and availability status before you visit the counter.',
    icon: FileCheck2,
  },
  {
    id: 'pickup',
    title: 'Convenient Pickup',
    description:
      'Submit OTC order requests ahead of time for smooth counter pickup.',
    icon: ShoppingBag,
  },
  {
    id: 'support',
    title: 'Direct Desk Support',
    description:
      'Reach our store team by phone or in person during daily hours.',
    icon: Headphones,
  },
];

export default function AboutUsPage() {
  const store = useStore();
  const phoneHref = getPhoneHref();

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'About MediCare' },
          ]}
        />

        {/* Hero Split Card */}
        <section aria-labelledby="about-hero-heading" className="mt-3">
          <div className="grid grid-cols-1 overflow-hidden rounded-hero border border-border bg-surface shadow-card lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <span className="inline-flex w-fit items-center rounded-full border border-border bg-background px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
                About {store.shopName}
              </span>

              <h1
                id="about-hero-heading"
                className="mt-4 text-[28px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[36px] lg:text-[40px]"
              >
                Modern Pharmacy Care Built Around Clarity and Trust
              </h1>

              <p className="mt-3.5 max-w-xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
                MediCare combines a calm, clinical retail environment with
                transparent pharmacist guidance for everyday wellness, OTC care,
                and in-store prescription verification.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Explore Medicines</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Visit or Contact Store
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] bg-background sm:aspect-[16/9] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
              <img
                src={heroPharmacyImg}
                alt="Bright modern MediCare retail pharmacy interior and counter"
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
            </div>
          </div>
        </section>

        {/* Story & Store Info */}
        <section
          aria-label="Our story and store information"
          className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
        >
          <div className="rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8 lg:col-span-7">
            <h2 className="text-[22px] font-semibold tracking-tight text-ink sm:text-[24px]">
              Our Story
            </h2>
            <div className="mt-3.5 space-y-3.5 text-[14px] leading-relaxed text-muted">
              <p>
                MediCare was designed to replace crowded, confusing pharmacy
                aisles with a structured, patient-first retail experience. Every
                shelf, digital catalog entry, and counter consultation is
                organized so visitors can find everyday healthcare essentials
                quickly and speak directly with a pharmacist whenever questions
                arise.
              </p>
              <p>
                Rather than automating regulated medicines, we keep trained
                pharmacy staff at the center of prescription review and in-store
                dispensing—combining modern convenience with responsible clinical
                standards.
              </p>
            </div>
          </div>

          <div className="rounded-hero border border-primary/15 bg-accent/45 p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-[18px] font-semibold tracking-tight text-ink">
              About Our Medical Store
            </h2>

            <dl className="mt-4 space-y-3 text-[13.5px]">
              <div className="flex items-start gap-2.5">
                <Store className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="inline font-semibold text-ink">Store Name: </dt>
                  <dd className="inline text-muted">
                    {store.shopName} Retail Pharmacy
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="inline font-semibold text-ink">Address: </dt>
                  <dd className="inline text-muted">{store.address}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="inline font-semibold text-ink">Hours: </dt>
                  <dd className="inline text-muted">{store.dailyHoursBanner}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="inline font-semibold text-ink">Desk: </dt>
                  <dd className="inline text-muted">
                    {phoneHref ? (
                      <a href={phoneHref} className="hover:text-primary hover:underline">
                        {store.phone}
                      </a>
                    ) : (
                      store.phone
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </section>

        {/* Mission, Vision, Commitment */}
        <section
          aria-label="Mission, vision, and commitment"
          className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {PILLAR_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="rounded-hero border border-border bg-surface p-6 shadow-card"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-[16px] font-semibold text-ink">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  {card.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Inside MediCare Gallery Preview */}
        <section
          aria-labelledby="inside-medicare-heading"
          className="mt-10 sm:mt-12"
        >
          <SectionTitle
            headingId="inside-medicare-heading"
            title={`Inside ${store.shopName}`}
            subtitle="A look at our retail counter, organized wellness aisles, and diagnostic care corner."
          />

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {INSIDE_GALLERY.map((item) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-hero border border-border bg-surface shadow-card"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-background">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3.5 text-[12.5px] font-medium text-muted">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Why Customers Choose Us */}
        <section
          aria-labelledby="why-choose-about-heading"
          className="mt-10 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <h2
            id="why-choose-about-heading"
            className="text-[22px] font-semibold tracking-tight text-ink sm:text-[24px]"
          >
            Why Customers Choose Us
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CUSTOMERS_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-card border border-border bg-background/60 p-4"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-[14px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Contact Banner */}
        <section
          aria-labelledby="about-cta-heading"
          className="mt-8 mb-14 rounded-hero bg-primary-dark px-6 py-7 text-white shadow-card sm:px-9 sm:py-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="about-cta-heading"
                className="text-[22px] font-bold tracking-tight text-white sm:text-[26px]"
              >
                Have a Question for Our Pharmacy Team?
              </h2>
              <p className="mt-1.5 text-[13.5px] text-white/85 sm:text-[14px]">
                Visit us at {store.address} or reach our pharmacist desk
                directly during store hours.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-[13px] font-semibold text-primary-dark transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
              >
                Contact Store
              </Link>
              <Link
                to="/prescription"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-transparent px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
              >
                Upload Prescription
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
