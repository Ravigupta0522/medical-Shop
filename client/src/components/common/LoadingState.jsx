import { Loader2 } from 'lucide-react';

export default function LoadingState({ label = 'Loading content...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-card border border-border bg-surface px-6 py-12 text-center"
    >
      <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
      <p className="mt-3 text-[14px] font-medium text-muted">{label}</p>
    </div>
  );
}
