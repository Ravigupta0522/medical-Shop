import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';

export default function NotFoundPage() {
  return (
    <PageLayout>
      <section className="mx-auto max-w-container px-4 py-16 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-lg rounded-hero border border-border bg-surface p-8 text-center shadow-card">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-primary">
            404 • Page Not Found
          </p>
          <h1 className="mt-2 text-[28px] font-semibold tracking-tight text-ink">
            We could not find that page.
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            The link may be outdated or the address may have been entered incorrectly.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to MediCare Home</span>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
