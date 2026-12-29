import { Link } from 'react-router-dom';
import StatusBadge from '../common/StatusBadge';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatCurrency';

export default function ProductCard({ product }) {
  const { currencySymbol } = useStore();
  const formattedPrice = formatPrice(product.price, currencySymbol);

  return (
    <article className="group flex h-full flex-col rounded-card border border-border bg-surface p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card-hover">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-background">
        <StatusBadge
          label={product.badgeLabel || (product.prescriptionRequired ? 'Rx Required' : 'Demo Product')}
          variant={product.prescriptionRequired ? 'rx' : 'demo'}
          className="absolute left-2.5 top-2.5 z-10"
        />
        <img
          src={product.image}
          alt={product.imageAlt || product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-muted">
          {product.brandLine}
        </p>

        <h3 className="mt-1 min-h-[40px] text-[15px] font-semibold leading-snug text-ink">
          {product.name}
        </h3>

        <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-border/70 pt-3">
          <span
            className={`text-[15px] font-bold ${
              product.prescriptionRequired ? 'text-ink' : 'text-ink'
            }`}
          >
            {formattedPrice || product.priceLabel || 'In-Store Rx'}
          </span>
          <span
            className={`text-[11.5px] font-medium ${
              product.prescriptionRequired ? 'text-warning' : 'text-primary'
            }`}
          >
            {product.availability}
          </span>
        </div>

        <Link
          to={`/products/${encodeURIComponent(product.id)}`}
          className="mt-3.5 inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
