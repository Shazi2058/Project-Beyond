import React from "react";

export interface LoadingStateProps {
  label?: string;
  compact?: boolean;
}

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  compact?: boolean;
}

export interface EmptyStateProps {
  title?: string;
  message?: string;
  action?: React.ReactNode;
}

export function LoadingState({
  label = "Loading...",
  compact = false,
}: LoadingStateProps) {
  return (
    <section
      className={`state-wrap${compact ? " state-compact" : ""}`}
      role="status"
      aria-live="polite"
      style={compact ? { minHeight: "auto", padding: "12px" } : undefined}
    >
      <span className="state-spinner" aria-hidden="true" />
      <p>{label}</p>
    </section>
  );
}

export function ErrorState({
  title,
  message = "Something went wrong.",
  onRetry,
  compact = false,
}: ErrorStateProps) {
  return (
    <section
      className={`state-wrap error-state${compact ? " state-compact" : ""}`}
      role="alert"
      aria-live="assertive"
      style={compact ? { minHeight: "auto", padding: "12px" } : undefined}
    >
      {title && <h2>{title}</h2>}
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Try again
        </button>
      )}
    </section>
  );
}

export function EmptyState({
  title,
  message = "Nothing to show yet.",
  action,
}: EmptyStateProps) {
  return (
    <section className="state-wrap empty-state">
      {title && <h2>{title}</h2>}
      <p>{message}</p>
      {action != null && <div className="state-action">{action}</div>}
    </section>
  );
}

export default EmptyState;
