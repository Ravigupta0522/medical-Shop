import { PackageSearch } from 'lucide-react';

export default function EmptyState({
  title = 'No matching items found',
  message = 'Try clearing filters or searching with a different keyword.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-border bg-surface px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary">
        <PackageSearch className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-[16px] font-semibold text-ink">{title}</h3>
      <p className="mt-1 max-w-md text-[14px] text-muted">{message}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
