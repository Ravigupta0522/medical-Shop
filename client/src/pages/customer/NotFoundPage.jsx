import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';

const QUICK_ROUTES = [
  { label: 'Home', to: '/' },
  { label: 'All Medicines', to: '/products' },
  { label: 'Categories', to: '/categories' },
  { label: 'Our Services', to: '/services' },
  { label: 'Our Gallery', to: '/gallery' },
  { label: 'Store Location', to: '/location' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'My Account', to: '/account' },
  { label: 'My Orders', to: '/orders' },
  { label: 'FAQ', to: '/faq' },
];

export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <PageLayout>
      <section className="mx-auto max-w-container px-4 py-16 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-xl rounded-hero border border-border bg-surface p-8 text-center shadow-card">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-primary">
            404 • Page Not Found
          </p>
          <h1 className="mt-2 text-[28px] font-semibold tracking-tight text-ink">
            We could not find that page.
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            The link may be outdated or the address may have been entered
            incorrectly.
          </p>
          <p className="mt-3 inline-block rounded-full border border-border bg-background px-3.5 py-1 text-[12px] font-medium text-ink">
            Requested path: <code>{pathname}</code>
          </p>

          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to MediCare Home</span>
            </Link>
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">
              Available Pages
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {QUICK_ROUTES.map((route) => (
                <Link
                  key={route.to}
                  to={route.to}
                  className="rounded-full border border-border bg-background px-3 py-1 text-[12px] font-medium text-ink transition-colors hover:border-primary/40 hover:bg-accent"
                >
                  {route.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
