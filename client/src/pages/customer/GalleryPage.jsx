import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import EmptyState from '../../components/common/EmptyState';
import { useStore } from '../../context/StoreContext';
import heroPharmacyImg from '../../assets/hero-pharmacy.webp';
import pharmacistCareImg from '../../assets/pharmacist-care.webp';
import categoryMedicinesImg from '../../assets/category-medicines.webp';
import productBpMonitorImg from '../../assets/product-bp-monitor.webp';
import productSupplementImg from '../../assets/product-supplement.webp';
import productSkincareImg from '../../assets/product-skincare.webp';
import productFirstAidImg from '../../assets/product-first-aid.webp';

const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'shop-interior', label: 'Shop Interior' },
  { id: 'medicine-shelves', label: 'Medicine Shelves' },
  { id: 'healthcare-products', label: 'Healthcare Products' },
  { id: 'store-environment', label: 'Store Environment' },
  { id: 'shop-exterior', label: 'Shop Exterior' },
];

const GALLERY_ITEMS = [
  {
    id: 'consultation-counter',
    categoryId: 'shop-interior',
    categoryLabel: 'Shop Interior',
    title: 'Main Consultation & Pickup Counter',
    image: heroPharmacyImg,
    alt: 'Illustrative MediCare retail pharmacy consultation counter and shelves',
  },
  {
    id: 'retail-aisles',
    categoryId: 'store-environment',
    categoryLabel: 'Store Environment',
    title: 'Bright Clinical Retail Aisles',
    image: pharmacistCareImg,
    alt: 'Illustrative pharmacist arranging amber glass bottles along bright retail shelves',
  },
  {
    id: 'otc-medicine-section',
    categoryId: 'medicine-shelves',
    categoryLabel: 'Medicine Shelves',
    title: 'OTC Medicine & Relief Section',
    image: categoryMedicinesImg,
    alt: 'Illustrative OTC dropper bottles and tablet blister packs',
  },
  {
    id: 'bp-monitoring-devices',
    categoryId: 'healthcare-products',
    categoryLabel: 'Healthcare Products',
    title: 'Home Blood Pressure & Monitoring Devices',
    image: productBpMonitorImg,
    alt: 'Digital upper-arm blood pressure monitor and cuff on studio counter',
  },
  {
    id: 'vitamins-wall',
    categoryId: 'medicine-shelves',
    categoryLabel: 'Medicine Shelves',
    title: 'Vitamins & Daily Immunity Wall',
    image: productSupplementImg,
    alt: 'Amber glass daily vitamin bottle on pale stone display',
  },
  {
    id: 'skincare-derma',
    categoryId: 'healthcare-products',
    categoryLabel: 'Healthcare Products',
    title: 'Clinical Skincare & Derma Care',
    image: productSkincareImg,
    alt: 'White and emerald skincare pump bottle in bright clinical lighting',
  },
  {
    id: 'first-aid-bay',
    categoryId: 'store-environment',
    categoryLabel: 'Store Environment',
    title: 'First Aid & Emergency Care Bay',
    image: productFirstAidImg,
    alt: 'Compact clinical white first aid kit box with green medical emblem',
  },
  {
    id: 'storefront-preview',
    categoryId: 'shop-exterior',
    categoryLabel: 'Shop Exterior',
    title: 'Storefront & Entrance View',
    image: heroPharmacyImg,
    alt: 'Illustrative MediCare storefront entrance and consultation area',
  },
];

export default function GalleryPage() {
  const store = useStore();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeLightboxId, setActiveLightboxId] = useState(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.categoryId === selectedCategory);
  }, [selectedCategory]);

  const activeLightboxIndex = useMemo(() => {
    if (!activeLightboxId) return -1;
    return filteredItems.findIndex((item) => item.id === activeLightboxId);
  }, [activeLightboxId, filteredItems]);

  const activeItem =
    activeLightboxIndex >= 0 ? filteredItems[activeLightboxIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveLightboxId(null);
      } else if (event.key === 'ArrowRight' && filteredItems.length > 1) {
        const nextIdx = (activeLightboxIndex + 1) % filteredItems.length;
        setActiveLightboxId(filteredItems[nextIdx].id);
      } else if (event.key === 'ArrowLeft' && filteredItems.length > 1) {
        const prevIdx =
          (activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
        setActiveLightboxId(filteredItems[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem, activeLightboxIndex, filteredItems]);

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop Gallery' },
          ]}
        />

        {/* Header & Filter Bar Card */}
        <section
          aria-labelledby="gallery-page-heading"
          className="mt-3 rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                Illustrative Pharmacy Showcase • Replace With Store Photos
              </span>

              <h1
                id="gallery-page-heading"
                className="mt-3 text-[28px] font-bold tracking-tight text-ink sm:text-[34px]"
              >
                {store.shopName} Shop Gallery
              </h1>

              <p className="mt-1.5 max-w-2xl text-[13.5px] text-muted sm:text-[14.5px]">
                Explore our store interior, organized medicine shelves,
                healthcare products, and calm retail environment.
              </p>
            </div>

            <p className="text-[13px] font-medium text-muted">
              {filteredItems.length} demo{' '}
              {filteredItems.length === 1 ? 'photo' : 'photos'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter shop gallery by category"
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setActiveLightboxId(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary text-white shadow-sm'
                      : 'border border-border bg-surface text-ink hover:border-primary/40 hover:bg-accent'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Gallery Grid */}
        <section aria-label="Pharmacy gallery photographs" className="mt-6 pb-14">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <figure
                  key={item.id}
                  className="group overflow-hidden rounded-hero border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-card-hover"
                >
                  <button
                    type="button"
                    onClick={() => setActiveLightboxId(item.id)}
                    aria-label={`Open full view of ${item.title}`}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-background">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="p-4 sm:p-5">
                      <p className="text-[11px] font-medium text-muted">
                        {item.categoryLabel}
                      </p>
                      <p className="mt-1 text-[15px] font-semibold text-ink">
                        {item.title}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No photos in this category"
              message="Select All or another department tab to view pharmacy gallery photos."
              action={
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  Show All Photos
                </button>
              }
            />
          )}
        </section>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activeItem ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveLightboxId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-caption"
            className="relative w-full max-w-3xl overflow-hidden rounded-hero border border-border bg-surface shadow-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveLightboxId(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm transition-colors hover:bg-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] w-full bg-background">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {activeItem.categoryLabel} • Illustrative Demo
                </p>
                <p
                  id="lightbox-caption"
                  className="mt-0.5 text-[16px] font-semibold text-ink"
                >
                  {activeItem.title}
                </p>
              </div>

              {filteredItems.length > 1 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx =
                        (activeLightboxIndex - 1 + filteredItems.length) %
                        filteredItems.length;
                      setActiveLightboxId(filteredItems[prevIdx].id);
                    }}
                    aria-label="Previous photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-ink transition-colors hover:bg-accent"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx =
                        (activeLightboxIndex + 1) % filteredItems.length;
                      setActiveLightboxId(filteredItems[nextIdx].id);
                    }}
                    aria-label="Next photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-ink transition-colors hover:bg-accent"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </PageLayout>
  );
}
