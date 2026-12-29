import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function SearchBar({
  initialQuery = '',
  placeholder = 'Search for Medicine',
  popularTerms = [],
  onSearch,
  variant = 'elevated',
  inputId = 'home-product-search',
}) {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const submitQuery = (rawTerm) => {
    const cleaned = rawTerm.trim();
    if (onSearch) {
      onSearch(cleaned);
      return;
    }
    if (cleaned) {
      navigate(`/search?q=${encodeURIComponent(cleaned)}`);
    } else {
      navigate('/products');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitQuery(query);
  };

  const isElevated = variant === 'elevated';
  const isHeaderPill = variant === 'header-pill';

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search for medicine in demo pharmacy catalog"
        className={
          isElevated
            ? 'flex w-full items-center gap-2 rounded-2xl border border-primary/45 bg-surface px-4 py-1.5 shadow-card transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 sm:px-5 sm:py-2'
            : isHeaderPill
            ? 'flex h-10 w-full items-center gap-1.5 rounded-full border border-border bg-surface p-1 pl-3.5 shadow-sm transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15'
            : 'mx-auto flex w-full max-w-[820px] items-center gap-1.5 rounded-full border border-border bg-surface p-1.5 shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 sm:gap-2'
        }
      >
        <Search
          className={`${
            isElevated
              ? 'h-5 w-5'
              : isHeaderPill
              ? 'h-4 w-4'
              : 'ml-2.5 h-4 w-4 sm:ml-3'
          } shrink-0 text-muted`}
          aria-hidden="true"
        />
        <label htmlFor={inputId} className="sr-only">
          Search for Medicine
        </label>
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={`w-full min-w-0 bg-transparent px-2 text-ink placeholder:text-muted/85 focus:outline-none ${
            isElevated
              ? 'py-1 text-[14px]'
              : isHeaderPill
              ? 'py-1 text-[13px]'
              : 'py-2 text-[13px] sm:text-[14px]'
          }`}
        />
        {(!isElevated || query.trim().length > 0) ? (
          <button
            type="submit"
            className={`shrink-0 rounded-full bg-primary font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
              isHeaderPill
                ? 'h-8 px-4 text-[12.5px]'
                : 'px-4 py-2 text-[12.5px] sm:px-5 sm:text-[13px]'
            }`}
          >
            Search
          </button>
        ) : null}
      </form>

      {popularTerms.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12px]">
          <span className="text-muted">Popular searches:</span>
          {popularTerms.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                submitQuery(term);
              }}
              className="rounded-full border border-border bg-background px-3 py-1 font-medium text-ink transition-colors hover:border-primary/40 hover:bg-accent hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {term}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
