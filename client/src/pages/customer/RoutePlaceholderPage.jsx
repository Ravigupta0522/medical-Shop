import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';

export default function RoutePlaceholderPage({ title, description }) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const category = searchParams.get('category');

  return (
    <PageLayout>
      <section className="mx-auto max-w-container px-4 py-12 sm:px-6 sm:py-16 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-2xl rounded-hero border border-border bg-surface p-7 shadow-card sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-[11.5px] font-semibold text-primary-dark">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Scheduled in Roadmap</span>
          </div>

          <h1 className="mt-4 text-[26px] font-semibold tracking-tight text-ink sm:text-[32px]">
            {title}
          </h1>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">
            {description}
          </p>

          {(id || query || category) ? (
            <div className="mt-4 rounded-xl border border-border bg-background px-4 py-3 text-[13px] text-ink">
              {id ? <p>Selected item reference: <span className="font-semibold">{id}</span></p> : null}
              {category ? <p>Selected category filter: <span className="font-semibold">{category}</span></p> : null}
              {query ? <p>Search query: <span className="font-semibold">{query}</span></p> : null}
            </div>
          ) : null}

          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Homepage</span>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
