import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import ProductCard from '../../components/products/ProductCard';
import EmptyState from '../../components/common/EmptyState';
import {
  CATALOG_CATEGORIES,
  CATALOG_MANUFACTURERS,
  CATALOG_PRODUCTS,
} from '../../data/catalogData';
import {
  filterCatalogProducts,
  sortCatalogProducts,
} from '../../utils/catalogFilter';

const ITEMS_PER_PAGE = 6;
const QUICK_SEARCH_TERMS = [
  'paracetamol',
  'vitamin',
  'thermometer',
  'skincare',
  'first aid',
];
const VALID_SORTS = new Set([
  'relevance',
  'name-asc',
  'name-desc',
  'price-asc',
  'price-desc',
]);

export default function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const urlQuery = searchParams.get('q') || '';
  const selectedCategory = searchParams.get('category') || 'all';
  const selectedBrandsParam = searchParams.get('brand') || '';
  const selectedBrands = useMemo(
    () => (selectedBrandsParam ? selectedBrandsParam.split(',').filter(Boolean) : []),
    [selectedBrandsParam]
  );
  const inStockOnly = searchParams.get('inStock') === 'true';
  const rawSort = searchParams.get('sort') || 'relevance';
  const sortBy = VALID_SORTS.has(rawSort) ? rawSort : 'relevance';
  const rawPage = Number.parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(urlQuery);

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  const updateParams = (mutator) => {
    const next = new URLSearchParams(searchParams);
    mutator(next);
    setSearchParams(next, { replace: false });
  };

  const applySearchTerm = (rawTerm) => {
    const cleaned = rawTerm.trim();
    setSearchInput(cleaned);
    updateParams((next) => {
      if (cleaned) {
        next.set('q', cleaned);
      } else {
        next.delete('q');
      }
      next.delete('page');
    });
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    applySearchTerm(searchInput);
  };

  const handleCategoryChange = (categoryId) => {
    updateParams((next) => {
      if (!categoryId || categoryId === 'all') {
        next.delete('category');
      } else {
        next.set('category', categoryId);
      }
      next.delete('page');
    });
  };

  const handleBrandToggle = (brandName) => {
    updateParams((next) => {
      const updated = selectedBrands.includes(brandName)
        ? selectedBrands.filter((item) => item !== brandName)
        : [...selectedBrands, brandName];
      if (updated.length > 0) {
        next.set('brand', updated.join(','));
      } else {
        next.delete('brand');
      }
      next.delete('page');
    });
  };

  const handleInStockToggle = () => {
    updateParams((next) => {
      if (inStockOnly) {
        next.delete('inStock');
      } else {
        next.set('inStock', 'true');
      }
      next.delete('page');
    });
  };

  const handleSortChange = (event) => {
    const value = event.target.value;
    updateParams((next) => {
      if (value === 'relevance') {
        next.delete('sort');
      } else {
        next.set('sort', value);
      }
      next.delete('page');
    });
  };

  const handleClearFilters = () => {
    updateParams((next) => {
      next.delete('category');
      next.delete('brand');
      next.delete('inStock');
      next.delete('sort');
      next.delete('page');
    });
  };

  const handleResetAll = () => {
    setSearchInput('');
    setSearchParams({}, { replace: false });
  };

  const handlePageChange = (pageNumber) => {
    updateParams((next) => {
      if (pageNumber <= 1) {
        next.delete('page');
      } else {
        next.set('page', String(pageNumber));
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    const matched = filterCatalogProducts(CATALOG_PRODUCTS, {
      category: selectedCategory,
      brands: selectedBrands,
      inStockOnly,
      query: urlQuery,
    });
    return sortCatalogProducts(matched, sortBy, urlQuery);
  }, [selectedCategory, selectedBrands, inStockOnly, urlQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const currentPage =
    Number.isNaN(rawPage) || rawPage < 1
      ? 1
      : Math.min(rawPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const startCount =
    filteredProducts.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endCount =
    filteredProducts.length === 0
      ? 0
      : Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length);

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    selectedBrands.length +
    (inStockOnly ? 1 : 0);

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Search Results' },
          ]}
        />

        {/* Top Search Header Card */}
        <section
          aria-labelledby="search-results-heading"
          className="mt-3 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
                Demo Catalog Search Results
              </span>

              <h1
                id="search-results-heading"
                className="mt-3 text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[34px]"
              >
                {urlQuery.trim()
                  ? `Search results for "${urlQuery.trim()}"`
                  : 'Search Demo Catalog'}
              </h1>

              <p className="mt-1.5 text-[13.5px] text-muted">
                {filteredProducts.length} matching demo product(s) found
              </p>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Search demo pharmacy catalog"
              className="flex w-full shrink-0 items-center gap-2 rounded-full border border-border bg-background/70 p-1.5 focus-within:border-primary focus-within:bg-surface focus-within:ring-2 focus-within:ring-primary/15 lg:w-[400px] xl:w-[460px]"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <label htmlFor="search-results-input" className="sr-only">
                Search medicines, vitamins, or devices
              </label>
              <input
                id="search-results-input"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search medicines, vitamins, devices..."
                className="w-full min-w-0 bg-transparent px-1.5 py-2 text-[13px] text-ink placeholder:text-muted/80 focus:outline-none sm:text-[14px]"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-primary px-5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-primary-dark sm:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Search
              </button>
            </form>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-[12px]">
            <span className="text-muted">Try searches:</span>
            {QUICK_SEARCH_TERMS.map((term) => {
              const isCurrent = urlQuery.trim().toLowerCase() === term.toLowerCase();
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => applySearchTerm(term)}
                  className={`rounded-full border px-3 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isCurrent
                      ? 'border-primary/40 bg-accent text-primary-dark'
                      : 'border-border bg-background text-ink hover:border-primary/40 hover:bg-accent hover:text-primary-dark'
                  }`}
                >
                  {term}
                </button>
              );
            })}
          </div>
        </section>

        {/* Results Main Section */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 pb-14 lg:grid-cols-12">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="search-filter-sidebar"
              className="flex w-full items-center justify-between rounded-card border border-border bg-surface px-4 py-3 text-[13.5px] font-semibold text-ink shadow-card"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Filter Results</span>
                {activeFilterCount > 0 ? (
                  <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-primary-dark">
                    {activeFilterCount} active
                  </span>
                ) : null}
              </span>
              <span className="text-[12px] font-medium text-primary">
                {mobileFiltersOpen ? 'Hide' : 'Show'}
              </span>
            </button>
          </div>

          {/* Left Filter Sidebar */}
          <aside
            id="search-filter-sidebar"
            aria-label="Filter search results"
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:col-span-3 lg:block`}
          >
            <div className="rounded-card border border-border bg-surface p-5 shadow-card lg:sticky lg:top-24">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-[15px] font-semibold text-ink">
                  Filter Results
                </h2>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-[12px] font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-none focus-visible:underline"
                >
                  Clear Filters
                </button>
              </div>

              {/* Category */}
              <fieldset className="mt-4">
                <legend className="text-[12.5px] font-semibold text-ink">
                  Category
                </legend>
                <div className="mt-2.5 space-y-1.5">
                  {CATALOG_CATEGORIES.map((category) => (
                    <label
                      key={category.id}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-[13px] text-ink/90 transition-colors hover:bg-background"
                    >
                      <input
                        type="radio"
                        name="search-category"
                        value={category.id}
                        checked={selectedCategory === category.id}
                        onChange={() => handleCategoryChange(category.id)}
                        className="h-4 w-4 accent-primary"
                      />
                      <span
                        className={
                          selectedCategory === category.id
                            ? 'font-medium text-ink'
                            : 'text-muted'
                        }
                      >
                        {category.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Brand */}
              <fieldset className="mt-5 border-t border-border pt-4">
                <legend className="text-[12.5px] font-semibold text-ink">
                  Brand
                </legend>
                <div className="mt-2.5 space-y-1.5">
                  {CATALOG_MANUFACTURERS.map((brand) => {
                    const checked = selectedBrands.includes(brand);
                    return (
                      <label
                        key={brand}
                        className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-[13px] text-ink/90 transition-colors hover:bg-background"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleBrandToggle(brand)}
                          className="h-4 w-4 rounded accent-primary"
                        />
                        <span className={checked ? 'font-medium text-ink' : 'text-muted'}>
                          {brand}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Availability */}
              <fieldset className="mt-5 border-t border-border pt-4">
                <legend className="text-[12.5px] font-semibold text-ink">
                  Availability
                </legend>
                <div className="mt-2.5">
                  <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-[13px] text-ink/90 transition-colors hover:bg-background">
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={handleInStockToggle}
                      className="h-4 w-4 rounded accent-primary"
                    />
                    <span className={inStockOnly ? 'font-medium text-ink' : 'text-muted'}>
                      In-Store Stock (OTC Demo)
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>
          </aside>

          {/* Right Results Grid & Pagination */}
          <div className="flex flex-col gap-5 lg:col-span-9">
            {/* Count + Sort Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3 shadow-card sm:px-5">
              <p className="text-[13px] text-muted">
                {filteredProducts.length > 0 ? (
                  <>
                    Showing <span className="font-semibold text-ink">{startCount}–{endCount}</span> of{' '}
                    <span className="font-semibold text-ink">{filteredProducts.length}</span> demo products
                  </>
                ) : (
                  'Showing 0 demo products'
                )}
              </p>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="search-sort-select"
                  className="text-[12.5px] font-medium text-muted"
                >
                  Sort:
                </label>
                <select
                  id="search-sort-select"
                  value={sortBy}
                  onChange={handleSortChange}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="relevance">Relevance</option>
                  <option value="name-asc">Name (A–Z)</option>
                  <option value="name-desc">Name (Z–A)</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No matching demo products found"
                message="Try a suggested term above or reset your search and filters to see all available demo items."
                action={
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Reset Search &amp; Filters
                  </button>
                }
              />
            )}

            {/* Pagination */}
            {filteredProducts.length > 0 ? (
              <nav
                aria-label="Search results pagination"
                className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3 shadow-card sm:px-5"
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage <= 1}
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3.5 py-1.5 text-[12.5px] font-medium text-ink transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (pageNumber) => {
                      const isActive = pageNumber === currentPage;
                      return (
                        <button
                          key={pageNumber}
                          type="button"
                          onClick={() => handlePageChange(pageNumber)}
                          aria-current={isActive ? 'page' : undefined}
                          aria-label={`Page ${pageNumber}`}
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-[12.5px] font-semibold transition-colors ${
                            isActive
                              ? 'bg-primary text-white shadow-sm'
                              : 'border border-border bg-surface text-ink hover:bg-accent'
                          }`}
                        >
                          {pageNumber}
                        </button>
                      );
                    }
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3.5 py-1.5 text-[12.5px] font-medium text-ink transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
