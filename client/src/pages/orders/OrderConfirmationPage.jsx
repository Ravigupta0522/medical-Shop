import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Headphones, Search } from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import EmptyState from '../../components/common/EmptyState';
import { useStore } from '../../context/StoreContext';
import { CATALOG_PRODUCTS } from '../../data/catalogData';
import { formatPrice } from '../../utils/formatCurrency';

const ORDER_STORAGE_KEY = 'medicare_last_demo_order_v1';

function readStoredOrder() {
  try {
    const raw = window.sessionStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function buildDemoSampleOrder(store) {
  const sampleItems = [
    CATALOG_PRODUCTS.find((p) => p.id === 'paracetamol-500mg-caplets'),
    CATALOG_PRODUCTS.find((p) => p.id === 'vitamin-d3-k2-2000-iu'),
  ]
    .filter(Boolean)
    .map((item, idx) => ({
      id: item.id,
      name: item.name,
      manufacturer: item.manufacturer,
      price: item.price,
      quantity: idx === 0 ? 2 : 1,
      image: item.image,
      imageAlt: item.imageAlt,
    }));

  const subtotal = sampleItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const handlingRate = store.demoCharges?.handlingRate ?? 0.05;
  const handlingCharge = Number((subtotal * handlingRate).toFixed(2));

  return {
    isDemoPreview: true,
    isSampleFallback: true,
    reference: 'MC-REQ-DEMO-4821',
    submittedAt: 'Demo Layout Preview',
    status: 'Pending Confirmation',
    customerName: 'Demo Customer',
    mobile: 'Not collected in preview',
    email: 'demo-preview@medicare-demo.local',
    methodLabel: `Store Pickup (${store.address})`,
    subtotal,
    handlingRate,
    handlingCharge,
    deliveryEstimateLabel: 'Free',
    totalEstimate: Number((subtotal + handlingCharge).toFixed(2)),
    items: sampleItems,
  };
}

export default function OrderConfirmationPage() {
  const location = useLocation();
  const store = useStore();
  const [samplePreview, setSamplePreview] = useState(null);

  const order = useMemo(() => {
    if (location.state?.orderSnapshot) {
      return location.state.orderSnapshot;
    }
    const stored = readStoredOrder();
    if (stored) return stored;
    return samplePreview;
  }, [location.state, samplePreview]);

  if (!order) {
    return (
      <PageLayout>
        <div className="mx-auto max-w-container px-4 py-12 sm:px-6 lg:px-10 xl:px-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Checkout', to: '/checkout' },
              { label: 'Order Request Confirmation' },
            ]}
          />

          <div className="mt-6">
            <EmptyState
              title="No active order request in this session"
              message="Submit an eligible OTC order request from Checkout, or load an illustrative demo confirmation layout below."
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    to="/checkout"
                    className="rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Go to Checkout
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSamplePreview(buildDemoSampleOrder(store))}
                    className="rounded-full border border-border bg-surface px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-accent"
                  >
                    Load Demo Confirmation Preview
                  </button>
                </div>
              }
            />
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Checkout', to: '/checkout' },
            { label: 'Order Request Confirmation' },
          ]}
        />

        {/* Centered Hero Confirmation Card */}
        <section
          aria-labelledby="order-confirmation-heading"
          className="mt-3 rounded-hero border border-border bg-surface px-5 py-8 text-center shadow-card sm:px-10 sm:py-10"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>

          <span className="mt-5 inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-muted">
            Demo Order Request Confirmation • Not Live Fulfilment
          </span>

          <h1
            id="order-confirmation-heading"
            className="mt-3 text-[26px] font-bold tracking-tight text-ink sm:text-[34px]"
          >
            Your Order Request Has Been Received
          </h1>

          <p className="mx-auto mt-2 max-w-xl text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
            Thank you for submitting your order request. Our pharmacy team will
            verify stock and any prescription requirements before confirming
            pickup or delivery.
          </p>

          {/* 3-Column Reference Strip */}
          <dl className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-4 rounded-2xl border border-border bg-background/70 px-5 py-4 text-left sm:grid-cols-3">
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                Order Reference
              </dt>
              <dd className="mt-1 text-[14px] font-bold text-ink">
                {order.reference}
              </dd>
            </div>

            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                Request Date
              </dt>
              <dd className="mt-1 text-[14px] font-semibold text-ink">
                {order.submittedAt}
              </dd>
            </div>

            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                Request Status
              </dt>
              <dd className="mt-1 text-[14px] font-semibold text-warning">
                {order.status}
              </dd>
            </div>
          </dl>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/track-order?ref=${encodeURIComponent(order.reference)}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Track Order</span>
            </Link>

            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Continue Shopping
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Headphones className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Contact Support</span>
            </Link>
          </div>
        </section>

        {/* Bottom Details Grid */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 pb-14 lg:grid-cols-12">
          {/* Requested Products */}
          <section
            aria-labelledby="requested-products-heading"
            className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6 lg:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <h2
                id="requested-products-heading"
                className="text-[16px] font-semibold text-ink"
              >
                Requested Products
              </h2>
              <span className="text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                Demo Items • Pharmacist Review Applied
              </span>
            </div>

            <ul className="divide-y divide-border">
              {order.items.map((item) => {
                const lineTotal =
                  typeof item.price === 'number'
                    ? item.price * item.quantity
                    : 0;

                return (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-background">
                        <img
                          src={item.image}
                          alt={item.imageAlt || item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[14.5px] font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[12px] text-muted">
                          {item.manufacturer} • Qty: {item.quantity}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-[15px] font-bold text-ink">
                      {formatPrice(lineTotal, store.currencySymbol)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Right Summary Cards */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6">
              <h2 className="border-b border-border pb-3.5 text-[16px] font-semibold text-ink">
                Customer Information
              </h2>

              <dl className="mt-4 space-y-2.5 text-[13px]">
                <div>
                  <dt className="inline font-semibold text-ink">Name: </dt>
                  <dd className="inline text-muted">{order.customerName}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-ink">Mobile: </dt>
                  <dd className="inline text-muted">{order.mobile}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-ink">Email: </dt>
                  <dd className="inline break-all text-muted">{order.email}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-ink">Method: </dt>
                  <dd className="inline text-muted">{order.methodLabel}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6">
              <h2 className="border-b border-border pb-3.5 text-[16px] font-semibold text-ink">
                Estimated Order Summary
              </h2>

              <dl className="mt-4 space-y-2.5 text-[13.5px]">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">OTC Subtotal</dt>
                  <dd className="font-semibold text-ink">
                    {formatPrice(order.subtotal, store.currencySymbol)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">
                    Handling Charge ({Math.round((order.handlingRate ?? 0.05) * 100)}%)
                  </dt>
                  <dd className="font-semibold text-ink">
                    {formatPrice(order.handlingCharge, store.currencySymbol)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">Delivery Estimate</dt>
                  <dd className="font-semibold text-primary">
                    {order.deliveryEstimateLabel}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
                <span className="text-[15px] font-semibold text-ink">
                  Estimated Total
                </span>
                <span className="text-[20px] font-bold tracking-tight text-ink">
                  {formatPrice(order.totalEstimate, store.currencySymbol)}
                </span>
              </div>

              <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
                Final amount is confirmed by the pharmacist at pickup or
                delivery verification.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </PageLayout>
  );
}
