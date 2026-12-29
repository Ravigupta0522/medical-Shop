import { ShieldAlert, Tag } from 'lucide-react';

export default function StatusBadge({ label, variant = 'demo', className = '' }) {
  const isRx = variant === 'rx';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none ${
        isRx
          ? 'bg-warning text-white shadow-sm'
          : 'bg-surface/95 text-ink border border-border shadow-sm'
      } ${className}`}
    >
      {isRx ? (
        <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : (
        <Tag className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}
