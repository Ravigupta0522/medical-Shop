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
const VALID_SORTS = new Set(['name-asc', 'name-desc', 'price-asc', 'price-desc']);

export default function AllMedicinesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedCategory = searchParams.get('category') || 'all';
  const selectedBrandsParam = searchParams.get('brand') || '';
  const selectedBrands = useMemo(
    () => (selectedBrandsParam ? selectedBrandsParam.split(',').filter(Boolean) : []),
    [selectedBrandsParam]
  );
  const urlQuery = searchParams.get('q') || '';
  const inStockOnly = searchParams.get('inStock') === 'true';
  const rawSort = searchParams.get('sort') || 'name-asc';
  const sortBy = VALID_SORTS.has(rawSort) ? rawSort : 'name-asc';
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

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const cleaned = searchInput.trim();
    updateParams((next) => {
      if (cleaned) {
        next.set('q', cleaned);
      } else {
        next.delete('q');
      }
      next.delete('page');
    });
  };

  const handleSortChange = (event) => {
    const value = event.target.value;
    updateParams((next) => {
      if (value === 'name-asc') {
        next.delete('sort');
      } else {
        next.set('sort', value);
      }
      next.delete('page');
    });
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

  const handleResetAll = () => {
    setSearchInput('');
    setSearchParams({}, { replace: false });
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
    (inStockOnly ? 1 : 0) +
    (urlQuery.trim() ? 1 : 0);

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'All Medicines' },
          ]}
        />

        {/* Top Page Banner Card */}
        <section
          aria-labelledby="all-medicines-heading"
          className="mt-3 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
                  Demo Catalog
                </span>
                <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                  No Online Rx Dispensing
                </span>
              </div>

              <h1
                id="all-medicines-heading"
                className="mt-3 text-[28px] font-bold tracking-tight text-ink sm:text-[34px]"
              >
                All Medicines
              </h1>

              <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
                Browse our clearly marked demo catalog of over-the-counter
                wellness products, home diagnostics, and informational
                prescription references. Demo availability labels do not
                represent live shop inventory.
              </p>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Filter medicines by keyword"
              className="flex w-full shrink-0 items-center gap-2 rounded-full border border-border bg-background/70 p-1.5 focus-within:border-primary focus-within:bg-surface focus-within:ring-2 focus-within:ring-primary/15 lg:w-[400px] xl:w-[460px]"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <label htmlFor="catalog-search-input" className="sr-only">
                Search medicines or brands
              </label>
              <input
                id="catalog-search-input"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search medicines or brands..."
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
        </section>

        {/* Catalog Main Area */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 pb-14 lg:grid-cols-12">
          {/* Mobile filter toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="catalog-filter-sidebar"
              className="flex w-full items-center justify-between rounded-card border border-border bg-surface px-4 py-3 text-[13.5px] font-semibold text-ink shadow-card"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Filters</span>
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
            id="catalog-filter-sidebar"
            aria-label="Catalog filters"
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:col-span-3 lg:block`}
          >
            <div className="rounded-card border border-border bg-surface p-5 shadow-card lg:sticky lg:top-24">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-[15px] font-semibold text-ink">Filters</h2>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="text-[12px] font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-none focus-visible:underline"
                >
                  Reset All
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
                        name="catalog-category"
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

              {/* Manufacturer */}
              <fieldset className="mt-5 border-t border-border pt-4">
                <legend className="text-[12.5px] font-semibold text-ink">
                  Manufacturer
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

          {/* Right Product Grid & Controls */}
          <div className="flex flex-col gap-5 lg:col-span-9">
            {/* Count + Sort Bar */}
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
                  htmlFor="catalog-sort-select"
                  className="text-[12.5px] font-medium text-muted"
                >
                  Sort by:
                </label>
                <select
                  id="catalog-sort-select"
                  value={sortBy}
                  onChange={handleSortChange}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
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
                message="Try clearing one of the active filters or searching with another medicine or brand name."
                action={
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Reset All Filters
                  </button>
                }
              />
            )}

            {/* Pagination */}
            {filteredProducts.length > 0 ? (
              <nav
                aria-label="Catalog pagination"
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
