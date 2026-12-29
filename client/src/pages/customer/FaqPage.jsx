import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import EmptyState from '../../components/common/EmptyState';

const FAQ_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'general', label: 'General Questions' },
  { id: 'medicines', label: 'Medicines' },
  { id: 'availability', label: 'Product Availability' },
  { id: 'prescriptions', label: 'Prescription Requirements' },
  { id: 'orders', label: 'Orders' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'payments', label: 'Payments' },
  { id: 'refunds', label: 'Refunds and Cancellation' },
];

const FAQ_ITEMS = [
  {
    id: 'what-is-medicare',
    categoryId: 'general',
    categoryLabel: 'General Questions',
    question: 'What is MediCare Pharmacy?',
    answer:
      'MediCare is a local retail pharmacy offering over-the-counter wellness items, personal care, baby care, healthcare devices, and in-store pharmacist verification for prescription items.',
  },
  {
    id: 'medical-advice-online',
    categoryId: 'general',
    categoryLabel: 'General Questions',
    question: 'Do you provide personalized medical advice or diagnosis online?',
    answer:
      'No. MediCare does not provide online medical diagnosis or personalized treatment recommendations. Consult a licensed healthcare practitioner or speak with our counter pharmacist in person for product questions.',
  },
  {
    id: 'otc-vs-rx-labeling',
    categoryId: 'medicines',
    categoryLabel: 'Medicines',
    question: 'How are OTC products and prescription medicines labeled?',
    answer:
      'Every product card and details page states whether an item is Over-the-Counter (OTC) or requires prescription verification by authorized pharmacy staff. Demo catalog data is clearly labelled as illustrative.',
  },
  {
    id: 'medicine-substitution',
    categoryId: 'medicines',
    categoryLabel: 'Medicines',
    question: 'Can I request a medicine substitution online?',
    answer:
      'No. Substitutions cannot be automated through the website and must be evaluated directly by an authorized pharmacist against a valid prescription and applicable pharmacy requirements.',
  },
  {
    id: 'check-stock-availability',
    categoryId: 'availability',
    categoryLabel: 'Product Availability',
    question: 'How can I check if a specific medicine or healthcare item is in stock?',
    answer:
      'Search our catalog or contact our store desk directly via phone, WhatsApp, or the Contact Form during opening hours. Demo stock tags are illustrative until connected to live shop inventory.',
  },
  {
    id: 'item-unavailable-cart',
    categoryId: 'availability',
    categoryLabel: 'Product Availability',
    question: 'What happens if an item in my cart becomes unavailable?',
    answer:
      'Order requests submitted online are reviewed against actual store stock before confirmation. If an item is unavailable, our pharmacy desk notifies you before any pickup or billing step.',
  },
  {
    id: 'submit-prescription-how',
    categoryId: 'prescriptions',
    categoryLabel: 'Prescription Requirements',
    question: 'How do I submit a prescription for verification?',
    answer: (
      <>
        Upload accepted image or PDF documents privately on our{' '}
        <Link
          to="/prescription"
          className="font-semibold text-primary underline hover:text-primary-dark"
        >
          Upload Your Prescription
        </Link>{' '}
        page. Prescription files are kept restricted to you and authorized
        pharmacy staff.
      </>
    ),
    searchText:
      'upload your prescription accepted image pdf privately verification authorized pharmacy staff',
  },
  {
    id: 'auto-approve-rx',
    categoryId: 'prescriptions',
    categoryLabel: 'Prescription Requirements',
    question: 'Are prescription-only medicines approved automatically?',
    answer:
      'Never. MediCare does not auto-approve prescriptions or automatically dispense prescription-only products. Every submission stays under review until verified by authorized pharmacy staff.',
  },
  {
    id: 'order-request-vs-sale',
    categoryId: 'orders',
    categoryLabel: 'Orders',
    question: 'Is submitting an order request an immediate confirmed sale?',
    answer:
      'No. Submitting checkout details logs an order request with our pharmacy counter. An order is only confirmed after staff verify availability and applicable pharmacy requirements.',
  },
  {
    id: 'track-order-status',
    categoryId: 'orders',
    categoryLabel: 'Orders',
    question: 'How do I track my order request status?',
    answer: (
      <>
        Enter your order reference and registered mobile number on the{' '}
        <Link
          to="/track-order"
          className="font-semibold text-primary underline hover:text-primary-dark"
        >
          Track Order
        </Link>{' '}
        page, or sign in to view your own customer-scoped history on{' '}
        <Link
          to="/orders"
          className="font-semibold text-primary underline hover:text-primary-dark"
        >
          My Orders
        </Link>
        .
      </>
    ),
    searchText: 'track order reference registered mobile number customer my orders',
  },
  {
    id: 'fulfillment-options',
    categoryId: 'delivery',
    categoryLabel: 'Delivery',
    question: 'What fulfillment options are available?',
    answer: (
      <>
        In-store counter pickup is available for confirmed requests during
        configured store hours. Area delivery enquiries are offered only where
        configured and confirmed by the shop. See{' '}
        <Link
          to="/shipping-policy"
          className="font-semibold text-primary underline hover:text-primary-dark"
        >
          Shipping Policy
        </Link>{' '}
        details.
      </>
    ),
    searchText: 'store counter pickup delivery enquiry shipping policy hours',
  },
  {
    id: 'collect-store-pickup',
    categoryId: 'delivery',
    categoryLabel: 'Delivery',
    question: 'When can I collect a Store Pickup order?',
    answer: (
      <>
        Counter pickup orders may be collected once marked as Ready for Pickup.
        View current shop hours and directions on our{' '}
        <Link
          to="/location"
          className="font-semibold text-primary underline hover:text-primary-dark"
        >
          Store Location
        </Link>{' '}
        page.
      </>
    ),
    searchText: 'collect counter pickup ready store hours location',
  },
  {
    id: 'payments-handled',
    categoryId: 'payments',
    categoryLabel: 'Payments',
    question: 'How are payments handled for order requests?',
    answer:
      'No live online payment gateway is active in the initial website scope. Payment is handled strictly according to confirmed store billing options after pharmacy verification.',
  },
  {
    id: 'charges-before-submit',
    categoryId: 'payments',
    categoryLabel: 'Payments',
    question: 'Are applicable charges shown before I submit a request?',
    answer:
      'Yes. Cart subtotals, configured demo handling estimates, and pickup fee details are presented clearly in the Cart and Checkout summary before you submit an order request.',
  },
  {
    id: 'cancel-pending-order',
    categoryId: 'refunds',
    categoryLabel: 'Refunds and Cancellation',
    question: 'Can I cancel a pending order request?',
    answer: (
      <>
        Yes, pending requests can be cancelled by contacting our store desk prior
        to confirmation or dispensing. Review our{' '}
        <Link
          to="/refund-policy"
          className="font-semibold text-primary underline hover:text-primary-dark"
        >
          Refund &amp; Cancellation Policy
        </Link>{' '}
        for full terms.
      </>
    ),
    searchText: 'cancel pending order request refund cancellation policy',
  },
  {
    id: 'return-policy-items',
    categoryId: 'refunds',
    categoryLabel: 'Refunds and Cancellation',
    question: 'What is the return policy for pharmacy items?',
    answer:
      'Return eligibility depends on unopened condition, batch integrity, cold-chain rules, and configured store policies. Prescription medicines and opened diagnostic devices follow strict safety restrictions.',
  },
];

export default function FaqPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openIds, setOpenIds] = useState(() => new Set(['what-is-medicare']));

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const plainAnswer =
        typeof item.answer === 'string' ? item.answer : item.searchText || '';
      return (
        item.question.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        plainAnswer.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'FAQ' },
          ]}
        />

        {/* Top Header, Search & Category Pills Card */}
        <section
          aria-labelledby="faq-page-heading"
          className="mt-3 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-muted">
            Configurable Store Policies &amp; Help
          </span>

          <h1
            id="faq-page-heading"
            className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]"
          >
            Frequently Asked Questions
          </h1>

          <p className="mt-2.5 max-w-2xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Find clear answers about our product catalog, prescription
            verification workflow, order requests, store pickup, and
            configurable shop policies.
          </p>

          {/* Search Input + Live Count */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g. prescription, pickup, return, availability)..."
                className="h-11 w-full rounded-full border border-border bg-background/60 pl-10 pr-9 text-[13.5px] text-ink placeholder:text-muted/75 transition-colors focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/15"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear question search"
                  className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <span className="text-[12.5px] font-medium text-muted">
              {filteredFaqs.length}{' '}
              {filteredFaqs.length === 1 ? 'question' : 'questions'}
            </span>
          </div>

          {/* Topic Filter Pills */}
          <div
            className="mt-4 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter questions by topic"
          >
            {FAQ_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'border border-border bg-background text-muted hover:bg-accent/50 hover:text-ink'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Accordion List */}
        <section aria-label="FAQ items" className="mt-5">
          {filteredFaqs.length === 0 ? (
            <EmptyState
              title="No matching questions found"
              message="Try clearing your search keyword or selecting All topics above."
              action={
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  Reset Filters
                </button>
              }
            />
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openIds.has(faq.id);
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-hero border border-border bg-surface shadow-card"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-background/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-muted">
                          {faq.categoryLabel}
                        </p>
                        <h2 className="mt-0.5 text-[15px] font-semibold text-ink sm:text-[15.5px]">
                          {faq.question}
                        </h2>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-primary' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen ? (
                      <div
                        id={panelId}
                        className="border-t border-border/70 px-6 py-4 text-[13.5px] leading-relaxed text-muted"
                      >
                        {faq.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Bottom Still Have a Question CTA Banner */}
        <section
          aria-labelledby="faq-cta-heading"
          className="mt-6 mb-14 flex flex-col justify-between gap-5 rounded-hero bg-primary-dark p-6 text-white shadow-card sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <h2
              id="faq-cta-heading"
              className="text-[22px] font-bold tracking-tight text-white sm:text-[26px]"
            >
              Still Have a Question?
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">
              Reach our store desk for product availability, pickup timing, or
              order request enquiries. Note: We do not provide personalized
              medical advice online.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[13px] font-semibold text-primary-dark transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Contact Support</span>
            </Link>

            <Link
              to="/location"
              className="inline-flex items-center rounded-full border border-white/30 bg-transparent px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Store Location
            </Link>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
