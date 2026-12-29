import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Baby,
  ClipboardList,
  FileText,
  Headphones,
  HelpCircle,
  MessageCircle,
  Sparkles,
  Store,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import { getWhatsAppHref } from '../../data/storeConfig';

const SERVICE_CARDS = [
  {
    id: 'availability-enquiry',
    title: 'Medicine Availability Enquiry',
    description:
      'Check demo catalog availability or ask our counter team before visiting the store.',
    icon: ClipboardList,
    to: '/products',
  },
  {
    id: 'device-calibration',
    title: 'Healthcare Products',
    description:
      'Browse home blood pressure monitors, thermometers, first aid kits, and daily wellness devices.',
    icon: Activity,
    to: '/products?category=devices',
  },
  {
    id: 'wellness-review',
    title: 'Personal Care Products',
    description:
      'Explore gentle cleansers, ceramide moisturizers, and everyday personal hygiene essentials.',
    icon: Sparkles,
    to: '/products?category=skincare',
  },
  {
    id: 'baby-care',
    title: 'Baby Care Products',
    description:
      'Find infant skincare, soothing emollients, and gentle baby care products available in store.',
    icon: Baby,
    to: '/categories',
  },
  {
    id: 'prescription-assistance',
    title: 'Prescription Assistance',
    description:
      'Submit prescriptions securely for authorized pharmacy staff review prior to in-store pickup.',
    icon: FileText,
    to: '/prescription',
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    description:
      'Track existing order requests or contact our store desk for pickup status and enquiries.',
    icon: Headphones,
    to: '/track-order',
  },
  {
    id: 'bp-screening',
    title: 'Store Pickup Information',
    description:
      'Place OTC order requests online and collect them smoothly at our configured retail counter.',
    icon: Store,
    to: '/location',
  },
  {
    id: 'product-info',
    title: 'Product Information Assistance',
    description:
      'View manufacturer details, pack sizes, and OTC vs. prescription requirements before ordering.',
    icon: HelpCircle,
    to: '/products',
  },
];

export default function OurServicesPage() {
  const whatsappHref = getWhatsAppHref(
    'Hello MediCare Pharmacy Desk, I would like to enquire about store services and product availability.'
  );

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Our Services' },
          ]}
        />

        {/* Top Header Card */}
        <section
          aria-labelledby="services-page-heading"
          className="mt-3 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
                Pharmacy Support &amp; Store Services
              </span>

              <h1
                id="services-page-heading"
                className="mt-3 text-[28px] font-bold tracking-tight text-ink sm:text-[36px]"
              >
                Our Services
              </h1>

              <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
                Explore authorized retail pharmacy services including stock
                enquiries, prescription submission assistance, and convenient
                store pickup. We do not offer medical diagnosis or clinical
                consultations.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              ) : null}

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Contact Store
              </Link>
            </div>
          </div>
        </section>

        {/* 8-Card Services Grid */}
        <section aria-label="Retail pharmacy service categories" className="mt-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_CARDS.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="flex flex-col justify-between rounded-hero border border-border bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-card-hover"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h2 className="mt-4 text-[16px] font-semibold leading-snug text-ink">
                      {service.title}
                    </h2>

                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    to={service.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom Dark Green CTA Banner */}
        <section
          aria-labelledby="services-cta-heading"
          className="mt-8 mb-14 rounded-hero bg-primary-dark px-6 py-7 text-white shadow-card sm:px-9 sm:py-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="services-cta-heading"
                className="text-[22px] font-bold tracking-tight text-white sm:text-[26px]"
              >
                Need Help Finding a Product?
              </h2>
              <p className="mt-1.5 text-[13.5px] text-white/85 sm:text-[14px]">
                Message our store desk on WhatsApp or call us directly for
                product availability and store pickup enquiries.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[13px] font-semibold text-primary-dark transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
                >
                  <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : null}

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-transparent px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
              >
                Contact Enquiry
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
