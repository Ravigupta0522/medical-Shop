import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Info,
  ShieldAlert,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import FormField from '../../components/forms/FormField';
import EmptyState from '../../components/common/EmptyState';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatCurrency';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  houseNumber: '',
  street: '',
  area: '',
  city: '',
  state: '',
  pinCode: '',
};

function validateCheckoutForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const normalizedMobile = values.mobile.replace(/[\s-]/g, '');
  if (!/^(?:\+91)?[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile =
      'Enter a valid 10-digit Indian mobile number (with optional +91).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.houseNumber.trim()) {
    errors.houseNumber = 'Please enter your house, flat, or building number.';
  }

  if (!values.street.trim()) {
    errors.street = 'Please enter your street or road name.';
  }

  if (!values.area.trim()) {
    errors.area = 'Please enter your area or locality.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter your city.';
  }

  if (!values.state.trim()) {
    errors.state = 'Please enter your state.';
  }

  if (!/^[1-9]\d{5}$/.test(values.pinCode.trim())) {
    errors.pinCode = 'Enter a valid 6-digit PIN code.';
  }

  return errors;
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, verificationItems, subtotal, clearOtcItems } = useCart();
  const store = useStore();

  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [deliveryMethod, setDeliveryMethod] = useState(
    store.pickupAvailable ? 'pickup' : 'delivery-enquiry'
  );

  const handlingRate = store.demoCharges?.handlingRate ?? 0.05;
  const handlingCharge =
    items.length > 0 ? Number((subtotal * handlingRate).toFixed(2)) : 0;
  const totalEstimate = Number((subtotal + handlingCharge).toFixed(2));

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: nextValue }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateCheckoutForm(formValues);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const firstErrorField = Object.keys(errors)[0];
      const el = document.getElementById(firstErrorField);
      if (el) el.focus();
      return;
    }

    const demoRef = `MC-REQ-DEMO-${Date.now().toString().slice(-4)}`;
    const submittedAt = new Date().toLocaleString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const snapshot = {
      isDemoPreview: true,
      reference: demoRef,
      submittedAt,
      status: 'Pending Confirmation',
      customerName: formValues.fullName.trim(),
      mobile: formValues.mobile.trim(),
      email: formValues.email.trim(),
      deliveryMethod,
      methodLabel:
        deliveryMethod === 'pickup'
          ? `Store Pickup (${store.address})`
          : `Delivery Enquiry (PIN ${formValues.pinCode.trim()})`,
      subtotal,
      handlingRate,
      handlingCharge,
      deliveryEstimateLabel:
        deliveryMethod === 'pickup' ? 'Free' : 'Pending Confirmation',
      totalEstimate,
      items: items.map((entry) => ({
        id: entry.id,
        name: entry.name,
        manufacturer: entry.manufacturer,
        price: entry.price,
        quantity: entry.quantity,
        image: entry.image,
        imageAlt: entry.imageAlt,
      })),
    };

    try {
      window.sessionStorage.setItem(
        'medicare_last_demo_order_v1',
        JSON.stringify(snapshot)
      );
    } catch {
      // Ignore storage errors cleanly.
    }

    clearOtcItems();
    navigate('/order-confirmation', { state: { orderSnapshot: snapshot } });
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shopping Cart', to: '/cart' },
            { label: 'Order Request Checkout' },
          ]}
        />

        {/* Header Row */}
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
              Order Request • No Online Payment
            </span>

            <h1 className="mt-2.5 text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
              Checkout &amp; Order Request
            </h1>

            <p className="mt-1 text-[13.5px] text-muted">
              Submit your OTC order request for store pickup or delivery enquiry.
              No payment is processed online.
            </p>
          </div>

          <Link
            to="/cart"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-[13px] font-semibold text-ink shadow-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Cart</span>
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="mt-6 pb-14">
            <EmptyState
              title="No eligible OTC items in your cart"
              message="Add over-the-counter demo items in your shopping cart before preparing an order request."
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    to="/cart"
                    className="rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Go to Shopping Cart
                  </Link>
                  <Link
                    to="/products"
                    className="rounded-full border border-border bg-surface px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-accent"
                  >
                    Browse All Medicines
                  </Link>
                </div>
              }
            />
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 grid grid-cols-1 items-start gap-6 pb-14 lg:grid-cols-12"
          >
            {/* Left 3 Form Sections */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              {/* 1. Customer Details */}
              <section
                aria-labelledby="checkout-customer-heading"
                className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6"
              >
                <div className="border-b border-border pb-4">
                  <h2
                    id="checkout-customer-heading"
                    className="text-[16px] font-semibold text-ink"
                  >
                    1. Customer Details
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-muted">
                    Used by our pharmacy desk to confirm availability and pickup
                    timing.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="fullName"
                    label="Full Name"
                    required
                    value={formValues.fullName}
                    onChange={handleFieldChange('fullName')}
                    placeholder="e.g. Aarav Sharma"
                    autoComplete="name"
                    error={formErrors.fullName}
                    className="sm:col-span-2"
                  />

                  <FormField
                    id="mobile"
                    label="Mobile Number (India)"
                    type="tel"
                    inputMode="tel"
                    required
                    value={formValues.mobile}
                    onChange={handleFieldChange('mobile')}
                    placeholder="e.g. 9876543210 or +91 9876543210"
                    autoComplete="tel"
                    error={formErrors.mobile}
                  />

                  <FormField
                    id="email"
                    label="Email Address"
                    type="email"
                    required
                    value={formValues.email}
                    onChange={handleFieldChange('email')}
                    placeholder="e.g. aarav.sharma@example.com"
                    autoComplete="email"
                    error={formErrors.email}
                  />
                </div>
              </section>

              {/* 2. Delivery Address */}
              <section
                aria-labelledby="checkout-address-heading"
                className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6"
              >
                <div className="border-b border-border pb-4">
                  <h2
                    id="checkout-address-heading"
                    className="text-[16px] font-semibold text-ink"
                  >
                    2. Delivery Address
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-muted">
                    Required for delivery enquiry and customer verification
                    records.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="houseNumber"
                    label="House / Flat Number"
                    required
                    value={formValues.houseNumber}
                    onChange={handleFieldChange('houseNumber')}
                    placeholder="e.g. Flat 402, Lotus Residency"
                    autoComplete="address-line1"
                    error={formErrors.houseNumber}
                  />

                  <FormField
                    id="street"
                    label="Street"
                    required
                    value={formValues.street}
                    onChange={handleFieldChange('street')}
                    placeholder="e.g. 12th Main Road"
                    autoComplete="address-line2"
                    error={formErrors.street}
                  />

                  <FormField
                    id="area"
                    label="Area / Locality"
                    required
                    value={formValues.area}
                    onChange={handleFieldChange('area')}
                    placeholder="e.g. Indiranagar"
                    error={formErrors.area}
                  />

                  <FormField
                    id="city"
                    label="City"
                    required
                    value={formValues.city}
                    onChange={handleFieldChange('city')}
                    placeholder="e.g. Bengaluru"
                    autoComplete="address-level2"
                    error={formErrors.city}
                  />

                  <FormField
                    id="state"
                    label="State"
                    required
                    value={formValues.state}
                    onChange={handleFieldChange('state')}
                    placeholder="e.g. Karnataka"
                    autoComplete="address-level1"
                    error={formErrors.state}
                  />

                  <FormField
                    id="pinCode"
                    label="PIN Code"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={formValues.pinCode}
                    onChange={handleFieldChange('pinCode')}
                    placeholder="e.g. 560038"
                    autoComplete="postal-code"
                    error={formErrors.pinCode}
                  />
                </div>
              </section>

              {/* 3. Delivery Method */}
              <section
                aria-labelledby="checkout-delivery-heading"
                className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6"
              >
                <div className="border-b border-border pb-4">
                  <h2
                    id="checkout-delivery-heading"
                    className="text-[16px] font-semibold text-ink"
                  >
                    3. Delivery Method
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-muted">
                    Choose in-store counter pickup or request a local delivery
                    enquiry.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {store.pickupAvailable ? (
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-card border p-4 transition-colors ${
                        deliveryMethod === 'pickup'
                          ? 'border-primary bg-accent/60'
                          : 'border-border bg-background/50 hover:border-primary/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="pickup"
                        checked={deliveryMethod === 'pickup'}
                        onChange={() => setDeliveryMethod('pickup')}
                        className="mt-1 h-4 w-4 accent-primary"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-ink">
                          Store Pickup (Free)
                        </p>
                        <p className="mt-1 text-[12px] leading-relaxed text-muted">
                          Collect at {store.address} after pharmacist
                          confirmation.
                        </p>
                      </div>
                    </label>
                  ) : null}

                  {store.deliveryEnquiryAvailable || store.deliveryAvailable ? (
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-card border p-4 transition-colors ${
                        deliveryMethod === 'delivery-enquiry'
                          ? 'border-primary bg-accent/60'
                          : 'border-border bg-background/50 hover:border-primary/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="delivery-enquiry"
                        checked={deliveryMethod === 'delivery-enquiry'}
                        onChange={() => setDeliveryMethod('delivery-enquiry')}
                        className="mt-1 h-4 w-4 accent-primary"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-ink">
                          Delivery Enquiry
                        </p>
                        <p className="mt-1 text-[12px] leading-relaxed text-muted">
                          Subject to shop serviceability and PIN code
                          confirmation.
                        </p>
                      </div>
                    </label>
                  ) : null}
                </div>
              </section>
            </div>

            {/* Right Sticky Order Summary */}
            <aside className="lg:col-span-4">
              <div className="rounded-hero border border-border bg-surface p-6 shadow-card lg:sticky lg:top-24">
                <h2 className="border-b border-border pb-4 text-[17px] font-semibold text-ink">
                  Order Summary
                </h2>

                <ul className="mt-4 divide-y divide-border/70">
                  {items.map((item) => {
                    const lineTotal =
                      typeof item.price === 'number'
                        ? item.price * item.quantity
                        : 0;
                    return (
                      <li
                        key={item.id}
                        className="flex items-start justify-between gap-3 py-2.5 text-[13px]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink">
                            {item.name}
                          </p>
                          <p className="text-[11.5px] text-muted">
                            Qty: {item.quantity} •{' '}
                            {formatPrice(item.price, store.currencySymbol)}
                          </p>
                        </div>
                        <span className="shrink-0 font-semibold text-ink">
                          {formatPrice(lineTotal, store.currencySymbol)}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-border bg-background/80 p-3.5 text-[12px] leading-relaxed text-muted">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                    aria-hidden="true"
                  />
                  <p>
                    {verificationItems.length > 0
                      ? `${verificationItems.length} Rx item(s) in your cart remain pending pharmacist verification and are excluded from this OTC estimate.`
                      : 'Rx items in your cart remain pending pharmacist verification and are excluded from this OTC estimate.'}
                  </p>
                </div>

                <dl className="mt-4 space-y-2.5 border-t border-border pt-4 text-[13.5px]">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted">OTC Subtotal</dt>
                    <dd className="font-semibold text-ink">
                      {formatPrice(subtotal, store.currencySymbol)}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted">
                      Handling Charge ({Math.round(handlingRate * 100)}%)
                    </dt>
                    <dd className="font-semibold text-ink">
                      {formatPrice(handlingCharge, store.currencySymbol)}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted">Delivery Estimate</dt>
                    <dd className="font-semibold text-primary">
                      {deliveryMethod === 'pickup'
                        ? 'Free'
                        : 'Pending Confirmation'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
                  <span className="text-[15px] font-semibold text-ink">
                    Total Estimate
                  </span>
                  <span className="text-[20px] font-bold tracking-tight text-ink">
                    {formatPrice(totalEstimate, store.currencySymbol)}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-background/80 p-3.5 text-[12px] leading-relaxed text-muted">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p>
                    This is an order request, not a confirmed sale or payment.
                    Prescription-only medicines are never dispensed without
                    pharmacist verification.
                  </p>
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Submit Order Request</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </form>
        )}
      </div>
    </PageLayout>
  );
}
