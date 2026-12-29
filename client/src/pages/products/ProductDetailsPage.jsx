import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  FileCheck2,
  MessageCircle,
  ShieldAlert,
  ShoppingCart,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import SectionTitle from '../../components/common/SectionTitle';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingState from '../../components/common/LoadingState';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import ProductCard from '../../components/products/ProductCard';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { CATALOG_PRODUCTS, getCategoryLabel } from '../../data/catalogData';
import { getWhatsAppHref } from '../../data/storeConfig';
import { formatPrice } from '../../utils/formatCurrency';

const PREVIEW_STATES = [
  { id: 'in-stock', label: 'OTC In Stock' },
  { id: 'unavailable', label: 'Unavailable (Demo)' },
  { id: 'rx', label: 'Rx Required' },
  { id: 'loading', label: 'Loading State' },
  { id: 'error', label: 'Mock API Error' },
];

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const { currencySymbol } = useStore();

  const product = useMemo(
    () => CATALOG_PRODUCTS.find((entry) => entry.id === id) || null,
    [id]
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [previewState, setPreviewState] = useState('in-stock');
  const [cartFeedback, setCartFeedback] = useState(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setCartFeedback(null);
    if (product) {
      setPreviewState(product.prescriptionRequired ? 'rx' : 'in-stock');
    }
  }, [id, product]);

  const relatedProducts = useMemo(() => {
    if (!product) return CATALOG_PRODUCTS.slice(0, 4);
    return CATALOG_PRODUCTS.filter((entry) => entry.id !== product.id).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <PageLayout>
        <div className="mx-auto max-w-container px-4 py-12 sm:px-6 lg:px-10 xl:px-12">
          <EmptyState
            title="Demo product not found"
            message="The requested item could not be found in the demo pharmacy catalog."
            action={
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Browse All Medicines
              </Link>
            }
          />
        </div>
      </PageLayout>
    );
  }

  const categoryLabel = getCategoryLabel(product.category);
  const galleryImages =
    Array.isArray(product.gallery) && product.gallery.length > 0
      ? product.gallery
      : [product.image];
  const currentImage = galleryImages[activeImageIndex] || product.image;
  const formattedPrice = formatPrice(product.price, currencySymbol);
  const whatsappHref = getWhatsAppHref(
    `Hello MediCare Pharmacy Desk, I would like to enquire about ${product.name} (${product.sku}).`
  );

  const effectiveRx =
    product.prescriptionRequired || previewState === 'rx';
  const effectiveUnavailable =
    !effectiveRx && previewState === 'unavailable';
  const isLoadingPreview = previewState === 'loading';
  const isErrorPreview = previewState === 'error';

  const handleAddToCart = () => {
    if (effectiveRx || effectiveUnavailable) return;
    const result = addItem(product, 1);
    if (result.added) {
      setCartFeedback({
        type: 'success',
        message: `${product.name} added to your demo cart.`,
      });
    } else {
      setCartFeedback({
        type: 'info',
        message: result.reason,
      });
    }
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'All Medicines', to: '/products' },
            {
              label: categoryLabel,
              to: `/products?category=${encodeURIComponent(product.category)}`,
            },
            { label: product.name },
          ]}
        />

        {/* Demo State Preview Toolbar */}
        <div
          aria-label="Demo UI state preview controls"
          className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-2.5 shadow-card sm:px-5"
        >
          <span className="text-[12px] font-medium text-muted">
            Demo State Preview:
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {PREVIEW_STATES.map((stateOption) => {
              const isSelected = previewState === stateOption.id;
              return (
                <button
                  key={stateOption.id}
                  type="button"
                  onClick={() => {
                    setPreviewState(stateOption.id);
                    setCartFeedback(null);
                  }}
                  aria-pressed={isSelected}
                  className={`rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'border-primary/40 bg-accent font-semibold text-primary-dark'
                      : 'border-border bg-background text-muted hover:text-ink'
                  }`}
                >
                  {stateOption.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <section className="mt-6">
          {isLoadingPreview ? (
            <LoadingState label="Loading demo product information..." />
          ) : isErrorPreview ? (
            <ErrorState
              title="Unable to load product details"
              message="Simulated API error state. MediCare does not silently fall back to fake live stock after a failed production request."
              onRetry={() =>
                setPreviewState(product.prescriptionRequired ? 'rx' : 'in-stock')
              }
            />
          ) : (
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 xl:gap-8">
              {/* Left Gallery */}
              <div className="lg:col-span-5">
                <div className="rounded-hero border border-border bg-surface p-4 shadow-card sm:p-5">
                  <div className="aspect-square w-full overflow-hidden rounded-xl bg-background">
                    <img
                      src={currentImage}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="mt-3.5 grid max-w-[320px] grid-cols-3 gap-3">
                  {galleryImages.map((imgSrc, index) => {
                    const isActive = index === activeImageIndex;
                    return (
                      <button
                        key={`${product.id}-thumb-${index}`}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        aria-label={`View image ${index + 1} of ${product.name}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`aspect-[4/3] overflow-hidden rounded-xl border bg-surface p-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isActive
                            ? 'border-primary ring-2 ring-primary/25'
                            : 'border-border hover:border-primary/40'
                        }`}
                      >
                        <img
                          src={imgSrc}
                          alt=""
                          className="h-full w-full rounded-lg object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Details Card */}
              <div className="lg:col-span-7">
                <div className="rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      to={`/products?category=${encodeURIComponent(product.category)}`}
                      className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-primary-dark transition-colors hover:bg-primary hover:text-white"
                    >
                      {categoryLabel}
                    </Link>

                    {effectiveRx ? (
                      <StatusBadge label="Rx Required" variant="rx" />
                    ) : (
                      <StatusBadge label="OTC Demo Product" variant="demo" />
                    )}
                  </div>

                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Manufactured by {product.manufacturer} • {product.brandLine}
                  </p>

                  <h1 className="mt-1.5 text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[34px]">
                    {product.name}
                  </h1>

                  <div className="mt-3.5 flex flex-wrap items-center gap-3 border-b border-border pb-5">
                    <span className="text-[24px] font-bold tracking-tight text-ink">
                      {effectiveRx
                        ? 'In-Store Rx'
                        : formattedPrice || product.priceLabel || 'In-Store Rx'}
                    </span>

                    {effectiveRx ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-warning/15 px-3 py-1 text-[12px] font-semibold text-warning">
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>In-Store Verification Required</span>
                      </span>
                    ) : effectiveUnavailable ? (
                      <span className="inline-flex items-center rounded-full bg-danger/10 px-3 py-1 text-[12px] font-semibold text-danger">
                        Unavailable (Demo)
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[12px] font-semibold text-primary-dark">
                        In Stock (Demo)
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-[14.5px] leading-relaxed text-muted">
                    {product.detailedDescription}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-6 border-b border-border pb-6">
                    <div className="flex flex-wrap items-center gap-3">
                      {effectiveRx ? (
                        <Link
                          to="/prescription"
                          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        >
                          <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                          <span>Submit Rx for In-Store Review</span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={handleAddToCart}
                          disabled={effectiveUnavailable}
                          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        >
                          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {effectiveUnavailable
                              ? 'Currently Unavailable'
                              : 'Add to Demo Cart'}
                          </span>
                        </button>
                      )}

                      {whatsappHref ? (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-[13.5px] font-semibold text-ink transition-colors hover:border-primary/40 hover:bg-accent hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span>Ask on WhatsApp</span>
                        </a>
                      ) : null}
                    </div>

                    {effectiveRx ? (
                      <p className="mt-3 text-[12.5px] text-warning">
                        Prescription-only items are informational online and require valid prescription verification by authorized pharmacy staff before dispensing.
                      </p>
                    ) : null}

                    {effectiveUnavailable ? (
                      <p className="mt-3 text-[12.5px] text-danger">
                        This simulated demo item is marked unavailable. Contact the pharmacy desk via WhatsApp to enquire about local restock.
                      </p>
                    ) : null}

                    {cartFeedback ? (
                      <div
                        role="status"
                        className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/25 bg-accent/60 px-4 py-2.5 text-[13px] text-primary-dark"
                      >
                        <span className="inline-flex items-center gap-2 font-medium">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                          <span>{cartFeedback.message}</span>
                        </span>
                        <Link
                          to="/cart"
                          className="font-semibold underline hover:text-primary"
                        >
                          View Cart
                        </Link>
                      </div>
                    ) : null}
                  </div>

                  {/* Factual Product Information */}
                  <div className="mt-6">
                    <h2 className="text-[14px] font-semibold text-ink">
                      Product Information
                    </h2>

                    <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-border bg-background/60 px-4 py-3">
                        <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                          Pack Size
                        </dt>
                        <dd className="mt-1 text-[13.5px] font-semibold text-ink">
                          {product.packSize}
                        </dd>
                      </div>

                      <div className="rounded-xl border border-border bg-background/60 px-4 py-3">
                        <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                          Demo SKU
                        </dt>
                        <dd className="mt-1 text-[13.5px] font-semibold text-ink">
                          {product.sku}
                        </dd>
                      </div>

                      <div className="rounded-xl border border-border bg-background/60 px-4 py-3">
                        <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                          Storage
                        </dt>
                        <dd className="mt-1 text-[13.5px] font-semibold text-ink">
                          {product.storage}
                        </dd>
                      </div>

                      <div className="rounded-xl border border-border bg-background/60 px-4 py-3">
                        <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                          Workflow
                        </dt>
                        <dd className="mt-1 text-[13.5px] font-semibold text-ink">
                          {effectiveRx
                            ? 'In-Store Pharmacist Verification'
                            : product.workflowNote}
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-4 text-[11.5px] leading-relaxed text-muted">
                      Informational listing only. MediCare does not provide
                      personalized medical advice or recommend medicine
                      substitutions online.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Related Demo Products */}
        <section
          aria-labelledby="related-products-heading"
          className="mt-12 pb-14 sm:mt-14"
        >
          <SectionTitle
            headingId="related-products-heading"
            title="Related Demo Products"
            subtitle="Explore other clearly marked demo items in our pharmacy catalog."
          />

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
