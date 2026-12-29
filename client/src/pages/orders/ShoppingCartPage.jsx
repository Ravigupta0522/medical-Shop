import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Info,
  Minus,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { CATALOG_PRODUCTS } from '../../data/catalogData';
import { formatPrice } from '../../utils/formatCurrency';

const QUICK_ADD_IDS = [
  'smart-arm-blood-pressure-monitor',
  'infrared-forehead-thermometer',
  'paracetamol-500mg-caplets',
  'amoxicillin-500mg-reference',
];

export default function ShoppingCartPage() {
  const {
    items,
    verificationItems,
    totalCount,
    subtotal,
    addItem,
    addVerificationItem,
    updateQuantity,
    removeItem,
    removeVerificationItem,
    clearCart,
  } = useCart();

  const store = useStore();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const quickDemoProducts = useMemo(
    () =>
      QUICK_ADD_IDS.map((targetId) =>
        CATALOG_PRODUCTS.find((entry) => entry.id === targetId)
      ).filter(Boolean),
    []
  );

  const handlingRate = store.demoCharges?.handlingRate ?? 0.05;
  const handlingCharge =
    items.length > 0 ? Number((subtotal * handlingRate).toFixed(2)) : 0;
  const estimatedTotal = Number((subtotal + handlingCharge).toFixed(2));
  const hasAnyItems = items.length > 0 || verificationItems.length > 0;

  const handleQuickAdd = (product) => {
    if (product.prescriptionRequired) {
      addVerificationItem(product);
    } else {
      addItem(product, 1);
    }
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shopping Cart' },
          ]}
        />

        {/* Top Page Title & Actions */}
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
              Demo Cart • Configurable Workflow
            </span>

            <h1 className="mt-2.5 text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
              Shopping Cart
            </h1>

            <p className="mt-1 text-[13.5px] text-muted">
              {totalCount} OTC {totalCount === 1 ? 'item' : 'items'} ready for order
              request • {verificationItems.length}{' '}
              {verificationItems.length === 1 ? 'item' : 'items'} pending
              verification
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-[13px] font-semibold text-ink shadow-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Continue Shopping</span>
            </Link>

            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              disabled={!hasAnyItems}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-[13px] font-semibold text-ink shadow-sm transition-colors hover:border-danger/40 hover:text-danger disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Cart</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Cart Grid */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 pb-14 lg:grid-cols-12">
          {/* Left Cart Sections */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Eligible OTC & Wellness Items */}
            <section
              aria-labelledby="otc-cart-heading"
              className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <div>
                  <h2
                    id="otc-cart-heading"
                    className="text-[16px] font-semibold text-ink"
                  >
                    Eligible OTC &amp; Wellness Items
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-muted">
                    Demo store items eligible for order-request summary.
                  </p>
                </div>

                <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[11.5px] font-semibold text-ink">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'}
                </span>
              </div>

              {items.length > 0 ? (
                <ul className="divide-y divide-border">
                  {items.map((item) => {
                    const lineTotal =
                      typeof item.price === 'number'
                        ? item.price * item.quantity
                        : 0;

                    return (
                      <li
                        key={item.id}
                        className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <Link
                            to={`/products/${encodeURIComponent(item.id)}`}
                            className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-background"
                          >
                            <img
                              src={item.image}
                              alt={item.imageAlt || item.name}
                              className="h-full w-full object-cover"
                            />
                          </Link>

                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-muted">
                              {item.manufacturer}
                            </p>
                            <Link
                              to={`/products/${encodeURIComponent(item.id)}`}
                              className="block truncate text-[14.5px] font-semibold text-ink transition-colors hover:text-primary"
                            >
                              {item.name}
                            </Link>
                            <div className="mt-1 flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
                                In Stock (Demo)
                              </span>
                              <span className="text-[12px] text-muted">
                                {formatPrice(item.price, store.currencySymbol)} each
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-5">
                          <div className="inline-flex items-center rounded-full border border-border bg-background p-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-[13px] font-semibold text-ink">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="w-20 text-right text-[15px] font-bold text-ink">
                            {formatPrice(lineTotal, store.currencySymbol)}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name} from cart`}
                            className="rounded-lg p-1.5 text-muted transition-colors hover:bg-danger/10 hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary">
                    <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-[14.5px] font-semibold text-ink">
                    Your demo OTC cart is empty
                  </p>
                  <p className="mt-1 max-w-sm text-[13px] text-muted">
                    Add over-the-counter demo items from the catalog or use Quick Add Demo Items below to preview the workflow.
                  </p>
                  <Link
                    to="/products"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    <span>Browse Demo Catalog</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </section>

            {/* Pending Pharmacist Verification */}
            <section
              aria-labelledby="rx-verification-heading"
              className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warning/10 text-warning">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2
                      id="rx-verification-heading"
                      className="text-[16px] font-semibold text-ink"
                    >
                      Pending Pharmacist Verification
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-muted">
                      Prescription-only items require verified review and cannot
                      be purchased automatically.
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold text-muted">
                  Not Included in Subtotal
                </span>
              </div>

              {verificationItems.length > 0 ? (
                <ul className="divide-y divide-border">
                  {verificationItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <Link
                          to={`/products/${encodeURIComponent(item.id)}`}
                          className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-background"
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt || item.name}
                            className="h-full w-full object-cover"
                          />
                        </Link>

                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-muted">
                            {item.manufacturer}
                          </p>
                          <Link
                            to={`/products/${encodeURIComponent(item.id)}`}
                            className="block truncate text-[14.5px] font-semibold text-ink hover:text-primary"
                          >
                            {item.name}
                          </Link>
                          <span className="mt-1 inline-flex items-center rounded-full border border-warning/30 bg-warning/10 px-2.5 py-0.5 text-[11px] font-semibold text-warning">
                            Pending Pharmacist Verification
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-3">
                        <Link
                          to="/prescription"
                          className="inline-flex items-center justify-center rounded-full border border-border bg-background px-4 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:border-primary/40 hover:bg-accent hover:text-primary-dark"
                        >
                          Verify In-Store
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeVerificationItem(item.id)}
                          aria-label={`Remove ${item.name} from verification list`}
                          className="rounded-lg p-1.5 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pt-4 text-[13px] text-muted">
                  No prescription-only references listed for verification.
                  Regulated medicines are always excluded from automatic OTC
                  checkout until verified by a pharmacist.
                </p>
              )}
            </section>

            {/* Quick Add Demo Items */}
            <section
              aria-labelledby="quick-add-heading"
              className="rounded-hero border border-border bg-accent/45 p-5 sm:p-6"
            >
              <h2
                id="quick-add-heading"
                className="text-[14px] font-semibold text-ink"
              >
                Quick Add Demo Items
              </h2>
              <p className="mt-0.5 text-[12.5px] text-muted">
                Test adding OTC products or placing a prescription item into
                pharmacist verification:
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {quickDemoProducts.map((product) => {
                  const label = product.prescriptionRequired
                    ? `+ ${product.name.replace(' (Reference)', '')} (Rx Review)`
                    : `+ ${product.name.split(' ').slice(0, 3).join(' ')} (${formatPrice(
                        product.price,
                        store.currencySymbol
                      )})`;

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] font-semibold text-ink shadow-sm transition-colors hover:border-primary/40 hover:bg-accent hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Order Summary Column */}
          <aside className="lg:col-span-4">
            <div className="rounded-hero border border-border bg-surface p-6 shadow-card lg:sticky lg:top-24">
              <h2 className="border-b border-border pb-4 text-[17px] font-semibold text-ink">
                Order Summary
              </h2>

              <dl className="mt-4 space-y-3 text-[13.5px]">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">OTC Subtotal</dt>
                  <dd className="font-semibold text-ink">
                    {formatPrice(subtotal, store.currencySymbol)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">
                    Handling Charge (Demo {Math.round(handlingRate * 100)}%)
                  </dt>
                  <dd className="font-semibold text-ink">
                    {formatPrice(handlingCharge, store.currencySymbol)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">Fulfilment Method</dt>
                  <dd className="font-semibold text-primary">
                    {store.deliveryAvailable
                      ? 'Configured at Checkout'
                      : 'Store Pickup (Free)'}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
                <span className="text-[15px] font-semibold text-ink">
                  Estimated Total
                </span>
                <span className="text-[20px] font-bold tracking-tight text-ink">
                  {formatPrice(estimatedTotal, store.currencySymbol)}
                </span>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-background/80 p-3.5 text-[12px] leading-relaxed text-muted">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <p>
                  Demo charges are configurable. Checkout submits an order
                  request only; prescription-only medicines remain pending
                  pharmacist verification and are excluded from automatic
                  checkout.
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                {items.length > 0 ? (
                  <Link
                    to="/checkout"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <span>Proceed to Order Request</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-describedby="empty-checkout-note"
                    className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-muted/35 px-5 py-3 text-[13.5px] font-semibold text-white"
                  >
                    <span>Proceed to Order Request</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                {items.length === 0 ? (
                  <p
                    id="empty-checkout-note"
                    className="text-center text-[11.5px] text-muted"
                  >
                    Add at least one eligible OTC item to submit an order request.
                  </p>
                ) : null}

                <Link
                  to="/products"
                  className="inline-flex w-full items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear Demo Cart?"
        message="This will remove all eligible OTC items and pending pharmacist verification entries from your current demo session."
        confirmLabel="Clear Cart"
        cancelLabel="Keep Items"
        onConfirm={() => {
          clearCart();
          setConfirmClearOpen(false);
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </PageLayout>
  );
}
