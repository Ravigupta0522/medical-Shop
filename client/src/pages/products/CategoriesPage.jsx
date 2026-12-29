import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import heroPharmacyImg from '../../assets/hero-pharmacy.webp';
import { DEPARTMENT_CATEGORIES } from '../../data/categoriesData';

export default function CategoriesPage() {
  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Product Categories' },
          ]}
        />

        {/* Hero Banner Card */}
        <section aria-labelledby="categories-page-heading" className="mt-3">
          <div className="grid grid-cols-1 overflow-hidden rounded-hero bg-primary-dark shadow-card lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-12 xl:p-14">
              <div className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-accent">
                Curated Departments • Demo Catalog
              </div>

              <h1
                id="categories-page-heading"
                className="mt-4 text-[30px] font-bold leading-[1.14] tracking-tight text-white sm:text-[38px] lg:text-[42px]"
              >
                Product Categories
              </h1>

              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/85 sm:text-[15px]">
                Explore our six clinical pharmacy departments—from everyday
                vitamins and baby care to home diagnostic devices and first aid
                kits. Select any category to browse filtered demo products.
              </p>

              <div className="mt-6">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 text-[13.5px] font-semibold text-primary-dark transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
                >
                  <span>View All Medicines</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] bg-primary-dark sm:aspect-[16/9] lg:col-span-6 lg:aspect-auto lg:min-h-[300px] xl:min-h-[330px]">
              <img
                src={heroPharmacyImg}
                alt="Modern MediCare retail pharmacy interior and consultation desk"
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
            </div>
          </div>
        </section>

        {/* Department Category Cards Grid */}
        <section aria-label="Pharmacy departments" className="mt-8 pb-14">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENT_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="group flex flex-col overflow-hidden rounded-hero border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-card-hover"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-background">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-accent/80 px-3 py-1 text-[11px] font-semibold text-primary-dark">
                      {category.countBadge}
                    </span>
                    <span className="text-[11.5px] font-medium text-muted">
                      {category.departmentTag}
                    </span>
                  </div>

                  <h2 className="mt-3.5 text-[18px] font-semibold tracking-tight text-ink">
                    {category.title}
                  </h2>

                  <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-muted">
                    {category.description}
                  </p>

                  <Link
                    to={category.to}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <span>Explore Category</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
