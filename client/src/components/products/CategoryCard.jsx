import { Link } from 'react-router-dom';
import {
  Activity,
  FileCheck2,
  Pill,
  PlusSquare,
  Sparkles,
  Thermometer,
} from 'lucide-react';

const ICON_MAP = {
  Pill,
  Activity,
  Sparkles,
  PlusSquare,
  Thermometer,
  FileCheck2,
};

export default function CategoryCard({ category }) {
  const Icon = ICON_MAP[category.icon] || Pill;

  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.id)}`}
      className="group flex flex-col justify-between rounded-card border border-border bg-surface p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      </div>
      <div className="mt-4">
        <h3 className="text-[14px] font-semibold text-ink leading-snug">
          {category.name}
        </h3>
        <p className="mt-0.5 text-[12px] text-muted">{category.subtitle}</p>
      </div>
    </Link>
  );
}
