type SkeletonVariant = "grid" | "hero" | "rows";

// Grey placeholder shapes that look like the content that is about to load.
function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <span className="skeleton skeleton-media" />
      <span className="skeleton skeleton-line skeleton-line-short" />
      <span className="skeleton skeleton-line" />
      <span className="skeleton skeleton-line skeleton-line-mid" />
    </div>
  );
}

export function LoadingState({
  label = "Loading...",
  variant = "grid",
  count = 6,
}: {
  label?: string;
  variant?: SkeletonVariant;
  count?: number;
}) {
  return (
    <div className="skeleton-wrap" role="status" aria-busy="true">
      <span className="sr-only">{label}</span>
      {variant === "grid" && (
        <div className="skeleton-grid" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}
      {variant === "hero" && (
        <div className="skeleton-hero" aria-hidden="true">
          <span className="skeleton skeleton-hero-media" />
          <div className="skeleton-hero-text">
            <span className="skeleton skeleton-line skeleton-line-short" />
            <span className="skeleton skeleton-title" />
            <span className="skeleton skeleton-line" />
            <span className="skeleton skeleton-line" />
            <span className="skeleton skeleton-line skeleton-line-mid" />
          </div>
        </div>
      )}
      {variant === "rows" && (
        <div className="skeleton-rows" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <div key={i} className="skeleton-row">
              <span className="skeleton skeleton-thumb" />
              <div className="skeleton-row-text">
                <span className="skeleton skeleton-line skeleton-line-mid" />
                <span className="skeleton skeleton-line skeleton-line-short" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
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
