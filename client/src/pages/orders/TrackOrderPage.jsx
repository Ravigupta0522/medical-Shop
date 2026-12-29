import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  CircleDot,
  Headphones,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import FormField from '../../components/forms/FormField';

const ORDER_STORAGE_KEY = 'medicare_last_demo_order_v1';

const BASE_TIMELINE_STAGES = [
  { id: 'received', label: 'Request Received' },
  { id: 'under-review', label: 'Under Review' },
  { id: 'rx-verification', label: 'Prescription Verification' },
  { id: 'confirmed', label: 'Order Confirmed' },
  { id: 'preparing', label: 'Preparing Order' },
  { id: 'ready', label: 'Ready for Pickup / Dispatched' },
  { id: 'completed', label: 'Delivered / Collected' },
];

const DEMO_TRACKING_RECORDS = [
  {
    presetKey: 'rx-review',
    presetLabel: 'Rx Review',
    reference: 'MC-REQ-DEMO-4821',
    mobile: '9876543210',
    orderDate: 'Demo Preview',
    updatedAt: 'Demo Timeline • 04:10 PM',
    currentStatusLabel: 'Prescription Verification',
    latestNote: 'Prescription queued for pharmacist verification.',
    fulfilmentLabel: 'In-Store Pickup (Pending Rx)',
    activeStageIndex: 2,
    isCancelled: false,
    items: [
      { name: 'Paracetamol 500mg Caplets', quantity: 2 },
      { name: 'Vitamin D3 + K2 2000 IU', quantity: 1 },
      { name: 'Amoxicillin 500mg (Reference)', quantity: 1 },
    ],
  },
  {
    presetKey: 'ready',
    presetLabel: 'Ready for Pickup',
    reference: 'MC-REQ-DEMO-5104',
    mobile: '9876543211',
    orderDate: 'Demo Preview',
    updatedAt: 'Demo Timeline • 05:35 PM',
    currentStatusLabel: 'Ready for Pickup',
    latestNote: 'OTC items verified and packed at the pickup counter.',
    fulfilmentLabel: 'In-Store Counter Pickup',
    activeStageIndex: 5,
    isCancelled: false,
    items: [
      { name: 'Smart Arm Blood Pressure Monitor', quantity: 1 },
      { name: 'Ceramide Barrier Repair Lotion', quantity: 1 },
    ],
  },
  {
    presetKey: 'cancelled',
    presetLabel: 'Cancelled',
    reference: 'MC-REQ-DEMO-3092',
    mobile: '9876543212',
    orderDate: 'Demo Preview',
    updatedAt: 'Demo Timeline • 02:15 PM',
    currentStatusLabel: 'Cancelled',
    latestNote: 'Request cancelled because prescription verification expired.',
    fulfilmentLabel: 'Cancelled',
    activeStageIndex: 2,
    isCancelled: true,
    items: [{ name: 'Salbutamol Inhaler (Reference)', quantity: 1 }],
  },
];

function normalizeMobile(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits;
}

function readStoredSessionOrder() {
  try {
    const raw = window.sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.reference || !parsed?.mobile) return null;
    return {
      reference: parsed.reference,
      mobile: parsed.mobile,
      orderDate: parsed.submittedAt || 'Current Session',
      updatedAt: `${parsed.submittedAt || 'Current Session'}`,
      currentStatusLabel: parsed.status || 'Pending Confirmation',
      latestNote: 'Order request received; awaiting pharmacy desk review.',
      fulfilmentLabel: parsed.methodLabel || 'Store Pickup',
      activeStageIndex: 1,
      isCancelled: false,
      isSessionOrder: true,
      items: Array.isArray(parsed.items) ? parsed.items : [],
    };
  } catch {
    return null;
  }
}

function buildTimelineSteps(record) {
  if (record.isCancelled) {
    return [
      { id: 'received', label: 'Request Received', state: 'completed' },
      { id: 'under-review', label: 'Under Review', state: 'completed' },
      { id: 'cancelled', label: 'Request Cancelled', state: 'cancelled' },
    ];
  }

  return BASE_TIMELINE_STAGES.map((stage, index) => {
    let state = 'pending';
    if (index < record.activeStageIndex) state = 'completed';
    else if (index === record.activeStageIndex) state = 'current';
    return { ...stage, state };
  });
}

export default function TrackOrderPage() {
  const [searchParams] = useSearchParams();
  const initialRef = searchParams.get('ref') || '';

  const [referenceInput, setReferenceInput] = useState(initialRef);
  const [mobileInput, setMobileInput] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [lookupError, setLookupError] = useState('');
  const [verifiedRecord, setVerifiedRecord] = useState(null);

  const availableRecords = useMemo(() => {
    const sessionOrder = readStoredSessionOrder();
    return sessionOrder
      ? [sessionOrder, ...DEMO_TRACKING_RECORDS]
      : DEMO_TRACKING_RECORDS;
  }, []);

  const handleLookupSubmit = (event) => {
    event.preventDefault();
    const cleanedRef = referenceInput.trim().toUpperCase();
    const cleanedMobile = normalizeMobile(mobileInput);
    const errors = {};

    if (!cleanedRef) {
      errors.reference = 'Please enter your order reference.';
    }
    if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      errors.mobile = 'Enter a valid 10-digit registered mobile number.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setLookupError('');
      return;
    }

    setFormErrors({});
    const match = availableRecords.find(
      (entry) =>
        entry.reference.toUpperCase() === cleanedRef &&
        normalizeMobile(entry.mobile) === cleanedMobile
    );

    if (!match) {
      setVerifiedRecord(null);
      setLookupError(
        'No matching order request was found for that reference and mobile number. Please check both fields or use a Demo Lookup preset.'
      );
      return;
    }

    setLookupError('');
    setVerifiedRecord(match);
  };

  const handleDemoPreset = (preset) => {
    setReferenceInput(preset.reference);
    setMobileInput(preset.mobile);
    setFormErrors({});
    setLookupError('');
    setVerifiedRecord(preset);
  };

  const timelineSteps = useMemo(
    () => (verifiedRecord ? buildTimelineSteps(verifiedRecord) : []),
    [verifiedRecord]
  );

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Track Order' },
          ]}
        />

        {/* Top Verification Lookup Card */}
        <section
          aria-labelledby="track-order-heading"
          className="mt-3 rounded-hero border border-border bg-surface p-5 shadow-card sm:p-8"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
                Verified Order Tracking
              </span>

              <h1
                id="track-order-heading"
                className="mt-2.5 text-[28px] font-bold tracking-tight text-ink sm:text-[34px]"
              >
                Track Your Order Request
              </h1>

              <p className="mt-1 text-[13.5px] text-muted">
                Enter your order reference and registered mobile number to view
                verified status updates.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span className="text-muted">Demo Lookup:</span>
              {DEMO_TRACKING_RECORDS.map((preset) => {
                const isActive =
                  verifiedRecord?.reference === preset.reference;
                return (
                  <button
                    key={preset.presetKey}
                    type="button"
                    onClick={() => handleDemoPreset(preset)}
                    className={`rounded-full border px-3 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'border-primary/40 bg-accent text-primary-dark'
                        : 'border-border bg-background text-ink hover:border-primary/40 hover:bg-accent'
                    }`}
                  >
                    {preset.presetLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleLookupSubmit}
            noValidate
            className="mt-6 grid grid-cols-1 items-start gap-4 md:grid-cols-12"
          >
            <FormField
              id="reference"
              label="Order Reference"
              value={referenceInput}
              onChange={(e) => {
                setReferenceInput(e.target.value);
                if (formErrors.reference) {
                  setFormErrors((prev) => {
                    const next = { ...prev };
                    delete next.reference;
                    return next;
                  });
                }
              }}
              placeholder="e.g. MC-REQ-DEMO-4821"
              error={formErrors.reference}
              className="md:col-span-5"
            />

            <FormField
              id="mobile"
              label="Registered Mobile Number"
              type="tel"
              inputMode="tel"
              value={mobileInput}
              onChange={(e) => {
                setMobileInput(e.target.value);
                if (formErrors.mobile) {
                  setFormErrors((prev) => {
                    const next = { ...prev };
                    delete next.mobile;
                    return next;
                  });
                }
              }}
              placeholder="e.g. 9876543210"
              error={formErrors.mobile}
              className="md:col-span-4"
            />

            <div className="md:col-span-3 md:pt-[23px]">
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Track Order</span>
              </button>
            </div>
          </form>

          {lookupError ? (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-danger/25 bg-danger/5 px-4 py-3 text-[13px] font-medium text-danger"
            >
              {lookupError}
            </p>
          ) : null}
        </section>

        {/* Results or Verification Prompt */}
        {verifiedRecord ? (
          <div className="mt-6 grid grid-cols-1 items-start gap-6 pb-14 lg:grid-cols-12">
            {/* Left Progress Timeline */}
            <section
              aria-labelledby="timeline-heading"
              className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6 lg:col-span-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                <div>
                  <h2
                    id="timeline-heading"
                    className="text-[16px] font-semibold text-ink"
                  >
                    Order Progress Timeline
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-muted">
                    Latest update: {verifiedRecord.updatedAt} —{' '}
                    {verifiedRecord.latestNote}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-[11.5px] font-semibold ${
                    verifiedRecord.isCancelled
                      ? 'border-danger/30 bg-danger/10 text-danger'
                      : 'border-border bg-background text-ink'
                  }`}
                >
                  {verifiedRecord.currentStatusLabel}
                </span>
              </div>

              <ol className="mt-5 space-y-2.5">
                {timelineSteps.map((step) => {
                  const isCompleted = step.state === 'completed';
                  const isCurrent = step.state === 'current';
                  const isCancelled = step.state === 'cancelled';

                  return (
                    <li
                      key={step.id}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-[13.5px] ${
                        isCompleted
                          ? 'border-primary/35 bg-accent/45 text-ink font-medium'
                          : isCurrent
                          ? 'border-primary bg-surface text-ink font-semibold ring-1 ring-primary/20'
                          : isCancelled
                          ? 'border-danger/35 bg-danger/5 text-danger font-semibold'
                          : 'border-border bg-background/50 text-muted'
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        {isCompleted ? (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                        ) : isCurrent ? (
                          <CircleDot
                            className="h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                        ) : isCancelled ? (
                          <XCircle
                            className="h-4 w-4 shrink-0 text-danger"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="h-4 w-4 shrink-0 text-muted/60"
                            aria-hidden="true"
                          />
                        )}
                        <span>{step.label}</span>
                      </span>

                      <span
                        className={`text-[12px] font-semibold ${
                          isCompleted
                            ? 'text-primary'
                            : isCurrent
                            ? 'text-primary-dark'
                            : isCancelled
                            ? 'text-danger'
                            : 'text-muted'
                        }`}
                      >
                        {isCompleted
                          ? 'Completed'
                          : isCurrent
                          ? 'Current Stage'
                          : isCancelled
                          ? 'Cancelled'
                          : 'Pending'}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Right Sidebar: Order Details & Support */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6">
                <h2 className="border-b border-border pb-3.5 text-[16px] font-semibold text-ink">
                  Order Details
                </h2>

                <dl className="mt-4 space-y-2.5 border-b border-border pb-4 text-[13px]">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted">Order Reference</dt>
                    <dd className="font-bold text-ink">
                      {verifiedRecord.reference}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted">Order Date</dt>
                    <dd className="font-medium text-ink">
                      {verifiedRecord.orderDate}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted">Current Status</dt>
                    <dd
                      className={`font-semibold ${
                        verifiedRecord.isCancelled ? 'text-danger' : 'text-ink'
                      }`}
                    >
                      {verifiedRecord.currentStatusLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted">Fulfilment</dt>
                    <dd className="text-right font-medium text-ink">
                      {verifiedRecord.fulfilmentLabel}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4">
                  <h3 className="text-[13px] font-semibold text-ink">
                    Product Summary
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[12.5px] text-muted">
                    {verifiedRecord.items.map((item, idx) => (
                      <li key={`${item.name}-${idx}`}>
                        • {item.name} × {item.quantity}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-hero border border-primary/15 bg-accent/55 p-5 sm:p-6">
                <h2 className="text-[15px] font-semibold text-ink">
                  Need Assistance?
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                  Questions about your order verification or pickup window?
                  Reach our pharmacy desk directly.
                </p>

                <Link
                  to="/contact"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Support</span>
                </Link>
              </div>
            </aside>
          </div>
        ) : (
          <div className="mt-6 pb-14">
            <div className="rounded-hero border border-border bg-surface p-6 text-center shadow-card sm:p-8">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3 text-[16px] font-semibold text-ink">
                Verification Required Before Showing Order Details
              </h2>
              <p className="mx-auto mt-1.5 max-w-lg text-[13px] leading-relaxed text-muted">
                To protect customer privacy, order timelines are only displayed
                after matching both the order reference and registered mobile
                number. Use a <span className="font-semibold text-ink">Demo Lookup</span> preset above to preview sample states.
              </p>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
