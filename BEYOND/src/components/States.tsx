import React from "react";

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <section className="state-wrap" role="status" aria-live="polite">
      <span className="state-spinner" aria-hidden="true" />
      <p>{label}</p>
    </section>
  );
}

export function EmptyState({
  message = "Nothing to show yet.",
}: {
  message?: string;
}) {
  return (
    <section className="state-wrap empty-state">
      <p>{message}</p>
    </section>
  );
}

export function ErrorState({
  message = "Something went wrong.",
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <section className="state-wrap error-state" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Try again
        </button>
      )}
    </section>
  );
}

export default EmptyState;
