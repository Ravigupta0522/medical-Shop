import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import FormField from '../../components/forms/FormField';
import { useStore } from '../../context/StoreContext';
import {
  getMapsHref,
  getPhoneHref,
  getWhatsAppHref,
} from '../../data/storeConfig';
import pharmacistCareImg from '../../assets/pharmacist-care.webp';

const SUBJECT_OPTIONS = [
  'Product Availability Enquiry',
  'Order Request Status',
  'Store Pickup Timing',
  'General Store Enquiry',
];

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  subject: '',
  message: '',
};

function validateContactForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digitsOnly = values.mobile.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.mobile = 'Please enter a valid contact phone number.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject) {
    errors.subject = 'Please select an enquiry topic.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter at least 10 characters describing your enquiry.';
  }

  return errors;
}

export default function ContactUsPage() {
  const store = useStore();
  const phoneHref = getPhoneHref();
  const whatsappHref = getWhatsAppHref();
  const mapsHref = getMapsHref();

  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);
  const [openFaqIds, setOpenFaqIds] = useState(() => new Set(['resp-time', 'rx-form']));

  const contactFaqs = [
    {
      id: 'resp-time',
      question: 'How quickly does the store desk respond to enquiries?',
      answer: `During configured store hours (${store.dailyHoursBanner}), phone and WhatsApp enquiries are answered promptly by our store desk. Email and web form enquiries are reviewed throughout the day.`,
    },
    {
      id: 'rx-form',
      question: 'Can I submit a prescription through this contact form?',
      answer: (
        <>
          No. Please use our dedicated{' '}
          <Link
            to="/prescription"
            className="font-semibold text-primary underline hover:text-primary-dark"
          >
            Upload Your Prescription
          </Link>{' '}
          page so documents are stored privately for authorized pharmacist review.
        </>
      ),
    },
    {
      id: 'track-status',
      question: 'How do I check the status of an existing order request?',
      answer: (
        <>
          Use the{' '}
          <Link
            to="/track-order"
            className="font-semibold text-primary underline hover:text-primary-dark"
          >
            Track Order
          </Link>{' '}
          page with your order reference and registered mobile number to view
          verified status updates.
        </>
      ),
    },
    {
      id: 'pickup-otc',
      question: 'Is store pickup available for OTC wellness products?',
      answer: store.pickupAvailable
        ? `Yes. Eligible OTC order requests can be prepared for counter pickup at ${store.address} once confirmed by our store team.`
        : 'Please contact our store desk to confirm current counter pickup availability.',
    },
  ];

  const toggleFaq = (id) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: nextValue }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateContactForm(formValues);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const firstKey = Object.keys(errors)[0];
      const target = document.getElementById(firstKey);
      if (target) target.focus();
      return;
    }

    setSubmittedEnquiry({
      reference: `DEMO-ENQ-${Date.now().toString().slice(-6)}`,
      fullName: formValues.fullName.trim(),
      subject: formValues.subject,
      email: formValues.email.trim(),
    });
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Contact Us' },
          ]}
        />

        {/* Hero Split Card */}
        <section
          aria-labelledby="contact-hero-heading"
          className="mt-3 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-9">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                Configurable Pharmacy Store Details
              </span>

              <h1
                id="contact-hero-heading"
                className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]"
              >
                Get in Touch with {store.shopName}
              </h1>

              <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
                Reach our store desk for product availability, store pickup
                assistance, or general pharmacy enquiries. All store contact
                details below are configurable for your live pharmacy
                deployment.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Store Desk</span>
                  </a>
                ) : null}

                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-background aspect-[16/10] lg:col-span-5">
              <img
                src={pharmacistCareImg}
                alt="MediCare pharmacist preparing wellness bottles at the store counter"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 4 Quick Contact Cards */}
        <section
          aria-label="Direct contact channels"
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="flex flex-col justify-between rounded-hero border border-border bg-surface p-5 shadow-card">
            <div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="mt-3.5 text-[15px] font-semibold text-ink">
                Phone Number
              </h2>
              <p className="mt-1 text-[13.5px] font-medium text-ink">
                {store.phone}
              </p>
              <p className="mt-0.5 text-[12px] text-muted">
                Store configurable phone
              </p>
            </div>
            {phoneHref ? (
              <a
                href={phoneHref}
                className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-primary hover:text-primary-dark"
              >
                <span>Click to Call</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="flex flex-col justify-between rounded-hero border border-border bg-surface p-5 shadow-card">
            <div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="mt-3.5 text-[15px] font-semibold text-ink">
                WhatsApp Contact
              </h2>
              <p className="mt-1 text-[13.5px] font-medium text-ink">
                {store.phone}
              </p>
              <p className="mt-0.5 text-[12px] text-muted">
                Availability &amp; pickup queries
              </p>
            </div>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-primary hover:text-primary-dark"
              >
                <span>Message on WhatsApp</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="flex flex-col justify-between rounded-hero border border-border bg-surface p-5 shadow-card">
            <div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="mt-3.5 text-[15px] font-semibold text-ink">
                Email Address
              </h2>
              <p className="mt-1 break-all text-[13.5px] font-medium text-ink">
                {store.email}
              </p>
              <p className="mt-0.5 text-[12px] text-muted">
                Store configurable email
              </p>
            </div>
            {store.email ? (
              <a
                href={`mailto:${store.email}`}
                className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-primary hover:text-primary-dark"
              >
                <span>Click to Email</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="flex flex-col justify-between rounded-hero border border-border bg-surface p-5 shadow-card">
            <div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-primary">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="mt-3.5 text-[15px] font-semibold text-ink">
                Shop Address
              </h2>
              <p className="mt-1 text-[13px] font-medium text-ink">
                {store.address}
              </p>
              <p className="mt-0.5 text-[12px] text-muted">
                Configured storefront location
              </p>
            </div>
            <a
              href="#contact-map-preview"
              className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-primary hover:text-primary-dark"
            >
              <span>View Map Preview</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Contact Form & Hours/Map */}
        <section
          aria-label="Contact enquiry form and store hours"
          className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
        >
          {/* Left Form Card */}
          <div className="rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8 lg:col-span-7">
            <p className="text-[10.5px] font-semibold uppercase tracking-wider text-primary">
              Send An Enquiry
            </p>
            <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink sm:text-[24px]">
              Contact Form
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              Have a question about an order request, product stock, or store
              pickup? Send us a message below.
            </p>

            {submittedEnquiry ? (
              <div className="mt-6 rounded-card border border-primary/25 bg-accent/55 p-5">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-primary-dark">
                  <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                  <span>Demo Enquiry Prepared ({submittedEnquiry.reference})</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/85">
                  Thank you, <span className="font-semibold">{submittedEnquiry.fullName}</span>.
                  Your enquiry regarding <span className="font-semibold">{submittedEnquiry.subject}</span>{' '}
                  has been validated in this frontend demo preview. In production,
                  this submits directly to the store support endpoint (`POST /api/v1/enquiries`).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedEnquiry(null);
                    setFormValues(INITIAL_FORM);
                  }}
                  className="mt-4 rounded-full bg-primary px-5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 border-t border-border pt-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="fullName"
                    label="Full Name"
                    required
                    value={formValues.fullName}
                    onChange={handleFieldChange('fullName')}
                    placeholder="e.g. Aarav Sharma"
                    autoComplete="name"
                    error={formErrors.fullName}
                  />

                  <FormField
                    id="mobile"
                    label="Mobile Number"
                    type="tel"
                    inputMode="tel"
                    required
                    value={formValues.mobile}
                    onChange={handleFieldChange('mobile')}
                    placeholder="e.g. 9876543210 or +1 555 014 2894"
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
                    placeholder="you@example.com"
                    autoComplete="email"
                    error={formErrors.email}
                  />

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-[12.5px] font-semibold text-ink"
                    >
                      <span>Subject</span>
                      <span className="ml-0.5 text-danger" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formValues.subject}
                      onChange={handleFieldChange('subject')}
                      aria-invalid={Boolean(formErrors.subject)}
                      className={`mt-1.5 h-11 w-full rounded-full border bg-background/60 px-4 text-[13.5px] text-ink transition-colors focus:bg-surface focus:outline-none focus:ring-2 ${
                        formErrors.subject
                          ? 'border-danger focus:border-danger focus:ring-danger/20'
                          : 'border-border focus:border-primary focus:ring-primary/15'
                      }`}
                    >
                      <option value="">Select a topic</option>
                      {SUBJECT_OPTIONS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                    {formErrors.subject ? (
                      <p role="alert" className="mt-1.5 pl-2 text-[11.5px] font-medium text-danger">
                        {formErrors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="message"
                      className="block text-[12.5px] font-semibold text-ink"
                    >
                      <span>Message</span>
                      <span className="ml-0.5 text-danger" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formValues.message}
                      onChange={handleFieldChange('message')}
                      aria-invalid={Boolean(formErrors.message)}
                      placeholder="Share your enquiry details (please do not share sensitive medical records here)..."
                      className={`mt-1.5 w-full rounded-2xl border bg-background/60 px-4 py-3 text-[13.5px] text-ink placeholder:text-muted/75 transition-colors focus:bg-surface focus:outline-none focus:ring-2 ${
                        formErrors.message
                          ? 'border-danger focus:border-danger focus:ring-danger/20'
                          : 'border-border focus:border-primary focus:ring-primary/15'
                      }`}
                    />
                    {formErrors.message ? (
                      <p role="alert" className="mt-1.5 pl-1 text-[11.5px] font-medium text-danger">
                        {formErrors.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[12px] text-muted">
                    Enquiries are routed to our store support endpoint.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Submit Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Sidebar: Opening Hours & Map Preview */}
          <aside className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-hero border border-border bg-surface p-6 shadow-card">
              <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5">
                <h2 className="inline-flex items-center gap-2 text-[16px] font-semibold text-ink">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Opening Hours</span>
                </h2>
                <span className="rounded-full bg-accent px-3 py-0.5 text-[11px] font-semibold text-primary-dark">
                  Configured
                </span>
              </div>

              <dl className="mt-4 divide-y divide-border/70 text-[13px]">
                <div className="flex items-center justify-between gap-2 py-2.5">
                  <dt className="text-muted">{store.openingHours.weekdayLabel}</dt>
                  <dd className="font-semibold text-ink">
                    {store.openingHours.weekdayHours}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 py-2.5">
                  <dt className="text-muted">{store.openingHours.weekendLabel}</dt>
                  <dd className="font-semibold text-ink">
                    {store.openingHours.weekendHours}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 py-2.5">
                  <dt className="text-muted">Pharmacist Verification Desk</dt>
                  <dd className="font-semibold text-ink">
                    {store.openingHours.weekdayHours}
                  </dd>
                </div>
              </dl>
            </div>

            <div
              id="contact-map-preview"
              className="rounded-hero border border-border bg-surface p-6 shadow-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-[16px] font-semibold text-ink">
                    Google Maps Preview
                  </h2>
                  <p className="mt-0.5 truncate text-[12px] text-muted">
                    {store.address}
                  </p>
                </div>

                {mapsHref ? (
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:bg-accent"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <div className="mt-4 rounded-2xl border border-primary/15 bg-accent/55 px-5 py-9 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>

                <p className="mt-3 text-[14.5px] font-semibold text-ink">
                  {store.shopName} Retail Pharmacy
                </p>
                <p className="mt-1 text-[12px] text-muted">{store.address}</p>

                <span className="mt-3 inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold text-primary-dark">
                  Configurable Map / Store Area
                </span>
              </div>
            </div>
          </aside>
        </section>

        {/* Bottom Frequently Asked Contact Questions */}
        <section
          aria-labelledby="contact-faq-heading"
          className="mt-6 mb-14 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-primary">
            Support &amp; Store Guidance
          </p>
          <h2
            id="contact-faq-heading"
            className="mt-1 text-[22px] font-semibold tracking-tight text-ink sm:text-[24px]"
          >
            Frequently Asked Contact Questions
          </h2>

          <div className="mt-5 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            {contactFaqs.map((faq) => {
              const isOpen = openFaqIds.has(faq.id);
              return (
                <div
                  key={faq.id}
                  className="rounded-card border border-border bg-background/60 p-4"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 text-left text-[13.5px] font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen ? (
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                      {faq.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
