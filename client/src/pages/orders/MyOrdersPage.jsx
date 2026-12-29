import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  FileSearch,
  Package,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import LoadingState from '../../components/common/LoadingState';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatCurrency';
import { fetchMyOrders } from '../../services/orderService';

const STATUS_FILTERS = [
  { id: 'all', label: 'All Orders' },
  { id: 'pending', label: 'Pending' },
  { id: 'under-review', label: 'Under Review' },
  { id: 'confirmed', label: 'Confirmed' },
  { id: 'processing', label: 'Processing' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

const PREVIEW_STATES = [
  { id: 'demo', label: 'Backend Demo List' },
  { id: 'empty', label: 'Empty' },
  { id: 'loading', label: 'Loading' },
  { id: 'error', label: 'Error' },
];

const STATUS_BADGE_MAP = {
  pending: {
    label: 'Pending',
    icon: Clock,
    className: 'border-border bg-background text-muted',
  },
  'under-review': {
    label: 'Under Review',
    icon: FileSearch,
    className: 'border-warning/35 bg-warning/10 text-warning',
  },
  confirmed: {
    label: 'Confirmed',
    icon: CheckCircle2,
    className: 'border-primary/35 bg-accent/70 text-primary-dark',
  },
  processing: {
    label: 'Processing',
    icon: Package,
    className: 'border-border bg-background text-ink',
  },
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    className: 'border-primary/35 bg-accent/70 text-primary-dark',
  },
  cancelled: {
    label: 'Cancelled',
    icon: XCircle,
    className: 'border-danger/35 bg-danger/5 text-danger',
  },
};

const DEMO_ORDERS = [
  {
    id: 'demo-4821',
    reference: 'DEMO-REQ-4821',
    dateLabel: 'Demo Preview',
    fulfilmentSubLabel: 'Store Pickup',
    statusKey: 'confirmed',
    summaryText: 'Vitamin D3 2000 IU x2, Digital Thermometer x1',
    estimatedTotal: 34.99,
    notes: 'OTC order request confirmed for counter pickup verification.',
    items: [
      { name: 'Vitamin D3 + K2 2000 IU', quantity: 2 },
      { name: 'Digital Clinical Thermometer', quantity: 1 },
    ],
  },
  {
    id: 'demo-4799',
    reference: 'DEMO-REQ-4799',
    dateLabel: 'Demo Preview',
    fulfilmentSubLabel: 'Pharmacist Review',
    statusKey: 'under-review',
    summaryText: 'Prescription Verification Request (1 Rx Item)',
    estimatedTotal: null,
    notes: 'Prescription submitted privately; awaiting authorized pharmacist verification.',
    items: [{ name: 'Prescription Verification Document', quantity: 1 }],
  },
  {
    id: 'demo-4765',
    reference: 'DEMO-REQ-4765',
    dateLabel: 'Demo Preview',
    fulfilmentSubLabel: 'Store Pickup',
    statusKey: 'processing',
    summaryText: 'Ceramide Barrier Lotion 100ml x2',
    estimatedTotal: 39.0,
    notes: 'Counter pickup parcel is being prepared by store staff.',
    items: [{ name: 'Ceramide Barrier Repair Lotion', quantity: 2 }],
  },
  {
    id: 'demo-4712',
    reference: 'DEMO-REQ-4712',
    dateLabel: 'Demo Preview',
    fulfilmentSubLabel: 'Collected',
    statusKey: 'completed',
    summaryText: 'First Aid Travel Kit x1, Electrolyte Sachets x2',
    estimatedTotal: 42.5,
    notes: 'Collected in person at the pharmacy pickup counter.',
    items: [
      { name: 'First Aid Travel Emergency Kit', quantity: 1 },
      { name: 'Oral Electrolyte Hydration Sachets', quantity: 2 },
    ],
  },
  {
    id: 'demo-4688',
    reference: 'DEMO-REQ-4688',
    dateLabel: 'Demo Preview',
    fulfilmentSubLabel: 'Store Pickup',
    statusKey: 'pending',
    summaryText: 'Paracetamol 500mg Strip x2',
    estimatedTotal: 9.8,
    notes: 'Request logged and queued for initial store desk check.',
    items: [{ name: 'Paracetamol 500mg Caplets', quantity: 2 }],
  },
  {
    id: 'demo-4610',
    reference: 'DEMO-REQ-4610',
    dateLabel: 'Demo Preview',
    fulfilmentSubLabel: 'Cancelled by Customer',
    statusKey: 'cancelled',
    summaryText: 'Blood Pressure Cuff Monitor x1',
    estimatedTotal: 54.0,
    notes: 'Order request cancelled before pickup confirmation.',
    items: [{ name: 'Smart Arm Blood Pressure Monitor', quantity: 1 }],
  },
];

export default function MyOrdersPage() {
  const store = useStore();
  const { isAuthenticated, user } = useAuth();

  const [previewState, setPreviewState] = useState('demo');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [liveOrders, setLiveOrders] = useState([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadOrders() {
      if (!isAuthenticated || !user) {
        setLiveOrders([]);
        setLiveError('');
        setLiveLoading(false);
        return;
      }

      setLiveLoading(true);
      setLiveError('');
      try {
        const data = await fetchMyOrders();
        if (cancelled) return;
        const ordersList = Array.isArray(data?.orders)
          ? data.orders
          : Array.isArray(data)
          ? data
          : [];
        setLiveOrders(ordersList);
      } catch (error) {
        if (cancelled) return;
        setLiveError(
          error?.message || 'Unable to load orders from the backend service.'
        );
      } finally {
        if (!cancelled) setLiveLoading(false);
      }
    }

    loadOrders();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (!selectedOrder) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedOrder(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedOrder]);

  const effectiveMode = isAuthenticated ? (liveLoading ? 'loading' : liveError ? 'error' : 'live') : previewState;

  const sourceOrders = useMemo(() => {
    if (isAuthenticated) return liveOrders;
    if (previewState === 'demo') return DEMO_ORDERS;
    return [];
  }, [isAuthenticated, liveOrders, previewState]);

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'all') return sourceOrders;
    return sourceOrders.filter((order) => order.statusKey === statusFilter);
  }, [sourceOrders, statusFilter]);

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'My Account', to: '/account' },
            { label: 'My Orders' },
          ]}
        />

        {/* Header Row + Preview State Switcher (unauthenticated demo review) */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[32px]">
            My Orders
          </h1>

          {!isAuthenticated ? (
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Preview UI states"
            >
              <span className="text-[12px] font-medium text-muted">
                Preview State:
              </span>
              {PREVIEW_STATES.map((state) => {
                const isActive = previewState === state.id;
                return (
                  <button
                    key={state.id}
                    type="button"
                    onClick={() => setPreviewState(state.id)}
                    aria-pressed={isActive}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'border border-primary/30 bg-accent text-primary-dark'
                        : 'border border-border bg-surface text-muted hover:bg-background hover:text-ink'
                    }`}
                  >
                    {state.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Customer Scope & Demo Notice Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-accent/55 px-4 py-3 text-[12.5px] text-ink">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>
              Orders are fetched exclusively for the authenticated customer
              session. Records shown below are clearly labelled demo previews
              when the backend is disconnected.
            </span>
          </div>

          <Link
            to="/track-order"
            className="shrink-0 font-semibold text-primary underline decoration-primary/50 underline-offset-2 transition-colors hover:text-primary-dark"
          >
            Track Order by Reference
          </Link>
        </div>

        {/* Status Filter Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-hero border border-border bg-surface p-4 shadow-card">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter orders by status"
          >
            {STATUS_FILTERS.map((filter) => {
              const isActive = statusFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setStatusFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'border border-border bg-background text-muted hover:bg-accent/50 hover:text-ink'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <span className="text-[12.5px] font-medium text-muted">
            {effectiveMode === 'loading' || effectiveMode === 'error'
              ? '0 orders'
              : `${filteredOrders.length} ${
                  filteredOrders.length === 1 ? 'order' : 'orders'
                }`}
          </span>
        </div>

        {/* Content Body */}
        <div className="mt-5 mb-14">
          {effectiveMode === 'loading' ? (
            <LoadingState label="Loading your order requests..." />
          ) : effectiveMode === 'error' ? (
            <ErrorState
              title="Unable to load orders"
              message={
                liveError ||
                'Could not connect to the customer orders endpoint (/api/v1/orders). No fallback fake live orders were substituted.'
              }
              onRetry={() => {
                if (!isAuthenticated) {
                  setPreviewState('demo');
                } else {
                  setLiveError('');
                }
              }}
            />
          ) : filteredOrders.length === 0 ? (
            <EmptyState
              title={
                statusFilter === 'all'
                  ? 'No order requests found'
                  : 'No orders match this status'
              }
              message={
                statusFilter === 'all'
                  ? 'You have not submitted any eligible OTC order requests yet.'
                  : 'Try selecting "All Orders" to view other order request statuses.'
              }
              action={
                statusFilter !== 'all' ? (
                  <button
                    type="button"
                    onClick={() => setStatusFilter('all')}
                    className="rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Show All Orders
                  </button>
                ) : (
                  <Link
                    to="/products"
                    className="rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Browse Products
                  </Link>
                )
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredOrders.map((order) => {
                const badge =
                  STATUS_BADGE_MAP[order.statusKey] || STATUS_BADGE_MAP.pending;
                const StatusIcon = badge.icon;
                const formattedAmount =
                  order.estimatedTotal != null
                    ? formatPrice(order.estimatedTotal, store.currencySymbol)
                    : null;

                return (
                  <article
                    key={order.id}
                    className="flex flex-col justify-between rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h2 className="text-[15.5px] font-bold tracking-tight text-ink">
                            {order.reference}
                          </h2>
                          <p className="mt-1 text-[12px] text-muted">
                            {order.dateLabel} • {order.fulfilmentSubLabel}
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold ${badge.className}`}
                        >
                          <StatusIcon
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{badge.label}</span>
                        </span>
                      </div>

                      <p className="mt-4 border-b border-border pb-4 text-[13px] leading-relaxed text-ink">
                        {order.summaryText}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-medium text-muted">
                          Estimated Amount
                        </p>
                        <p className="mt-0.5 text-[15px] font-bold text-ink">
                          {formattedAmount || 'Pending Review'}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="rounded-full border border-border bg-background px-4 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          View Details
                        </button>

                        <Link
                          to={`/track-order?ref=${encodeURIComponent(
                            order.reference
                          )}`}
                          className="rounded-full bg-primary px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          Track Order
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Order Request Details Modal */}
      {selectedOrder ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[1px]"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-detail-dialog-title"
            className="w-full max-w-lg rounded-hero border border-border bg-surface p-6 shadow-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Order Request Summary
                </p>
                <h2
                  id="order-detail-dialog-title"
                  className="mt-1 text-[18px] font-bold text-ink"
                >
                  {selectedOrder.reference}
                </h2>
                <p className="mt-0.5 text-[12px] text-muted">
                  {selectedOrder.dateLabel} • {selectedOrder.fulfilmentSubLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details dialog"
                className="rounded-lg p-1 text-muted transition-colors hover:bg-background hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-card border border-border bg-background/60 p-4">
                <p className="text-[12px] font-semibold text-ink">
                  Requested Items
                </p>
                <ul className="mt-2 space-y-1.5 text-[13px] text-muted">
                  {(selectedOrder.items || []).map((item, idx) => (
                    <li
                      key={`${item.name}-${idx}`}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-ink">{item.name}</span>
                      <span className="font-medium">x {item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-card border border-border bg-background/60 p-4 text-[12.5px]">
                <p className="font-semibold text-ink">Pharmacy Desk Note</p>
                <p className="mt-1 leading-relaxed text-muted">
                  {selectedOrder.notes}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div>
                  <span className="text-[11.5px] text-muted">
                    Estimated Total
                  </span>
                  <p className="text-[16px] font-bold text-ink">
                    {selectedOrder.estimatedTotal != null
                      ? formatPrice(
                          selectedOrder.estimatedTotal,
                          store.currencySymbol
                        )
                      : 'Pending Review'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(null)}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-[12.5px] font-semibold text-ink hover:bg-background"
                  >
                    Close
                  </button>
                  <Link
                    to={`/track-order?ref=${encodeURIComponent(
                      selectedOrder.reference
                    )}`}
                    className="rounded-full bg-primary px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-primary-dark"
                  >
                    Open Track Order
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </PageLayout>
  );
}
