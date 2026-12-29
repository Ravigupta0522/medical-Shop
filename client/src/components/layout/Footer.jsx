import { Link } from 'react-router-dom';
import { Cross, Mail, MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getPhoneHref, getWhatsAppHref } from '../../data/storeConfig';

const QUICK_LINKS = [
  { label: 'Shop by Categories', to: '/categories' },
  { label: 'Featured Products', to: '/#featured-products' },
  { label: 'Popular Healthcare', to: '/#popular-healthcare' },
  { label: 'Pharmacy Services', to: '/services' },
];

const SUPPORT_LINKS = [
  { label: 'Contact Pharmacy', to: '/contact' },
  { label: 'Store Location & Hours', to: '/location' },
  { label: 'Search Demo Catalog', to: '/search' },
  { label: 'Prescription Guidance', to: '/prescription' },
];

const POLICY_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms-and-conditions' },
  { label: 'Refund Policy', to: '/refund-policy' },
  { label: 'Shipping Policy', to: '/shipping-policy' },
  { label: 'Medical Disclaimer', to: '/medical-disclaimer' },
];

export default function Footer() {
  const store = useStore();
  const phoneHref = getPhoneHref();
  const whatsappHref = getWhatsAppHref();

  return (
    <>
      <footer className="bg-primary-dark text-white">
        <div className="mx-auto max-w-container px-4 pb-20 pt-12 sm:px-6 lg:px-10 lg:py-14 xl:px-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                  <Cross className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="text-[17px] font-bold tracking-tight text-white">
                  {store.shopName}
                </span>
              </Link>
              <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-white/80">
                {store.tagline}
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-semibold text-white">Quick Links</h3>
              <ul className="mt-3 space-y-2 text-[13px] text-white/80">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Support */}
            <div className="lg:col-span-3">
              <h3 className="text-[13px] font-semibold text-white">Customer Support</h3>
              <ul className="mt-3 space-y-2 text-[13px] text-white/80">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-3">
              <h3 className="text-[13px] font-semibold text-white">Contact Details</h3>
              <div className="mt-3 space-y-2 text-[13px] text-white/80">
                <p>{store.address}</p>
                {phoneHref ? (
                  <p>
                    <a href={phoneHref} className="transition-colors hover:text-accent">
                      {store.phone}
                    </a>
                  </p>
                ) : null}
                {store.email ? (
                  <p>
                    <a
                      href={`mailto:${store.email}`}
                      className="transition-colors hover:text-accent"
                    >
                      {store.email}
                    </a>
                  </p>
                ) : null}
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    aria-label="Call pharmacy desk"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-primary"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {store.email ? (
                  <a
                    href={`mailto:${store.email}`}
                    aria-label="Email pharmacy desk"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-primary"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {store.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-primary"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-[12px] text-white/75 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {store.shopName} Pharmacy Demo. Clearly labelled demo catalog.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {POLICY_LINKS.map((policy) => (
                <Link
                  key={policy.label}
                  to={policy.to}
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  {policy.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Message MediCare Pharmacy Desk on WhatsApp"
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-semibold text-white shadow-card-hover transition-colors hover:bg-primary-dark sm:bottom-5 sm:right-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      ) : null}
    </>
  );
}
