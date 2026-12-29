import { AlertCircle } from 'lucide-react';

export default function ErrorState({
  title = 'Something went wrong',
  message = 'Unable to load this section right now. Please try again.',
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-card border border-danger/25 bg-surface px-6 py-10 text-center"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-danger/10 text-danger">
        <AlertCircle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-[16px] font-semibold text-ink">{title}</h3>
      <p className="mt-1 max-w-md text-[14px] text-muted">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-full border border-primary px-4 py-2 text-[13px] font-semibold text-primary transition-colors hover:bg-accent"
        >
          Try Again
        </button>
      ) : null}
    </div>
  );
}
