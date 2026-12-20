import React, { useEffect, useState } from "react";
import { DiscoveryItem, RequestStatus } from "../types/ui";
import { DiscoveryCard } from "../components/DiscoveryCard";
import { EmptyState, ErrorState, LoadingState } from "../components/States";

export interface DiscoveriesViewProps {
  apodStatus: RequestStatus;
  apod: DiscoveryItem | null;
  apodError: string | null;
  searchStatus: RequestStatus;
  searchError: string | null;
  items: DiscoveryItem[];
  savedIds: Set<string>;
  onRetryApod: () => void;
  onSearch: (query: string, filter?: string) => void;
  onOpenItem: (item: DiscoveryItem) => void;
  onToggleSave: (item: DiscoveryItem) => void;
  canLoadMore?: boolean;
  onLoadMore?: () => void;
}

export function DiscoveriesView({
  apodStatus,
  apod,
  apodError,
  searchStatus,
  searchError,
  items,
  savedIds,
  onRetryApod,
  onSearch,
  onOpenItem,
  onToggleSave,
  canLoadMore = false,
  onLoadMore,
}: DiscoveriesViewProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [apodImageFailed, setApodImageFailed] = useState(false);

  useEffect(() => {
    setApodImageFailed(false);
  }, [apod?.id, apod?.imageUrl]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(query, filter);
  };

  const handleFilterClick = (nextFilter: string) => {
    setFilter(nextFilter);
    if (query.trim() || nextFilter !== "all") {
      onSearch(query, nextFilter);
    }
  };

  return (
    <section className="page discoveries-view" aria-label="Discoveries">
      <div className="section-banner">
        <div>
          <p className="eyebrow">NASA ARCHIVE &amp; APOD</p>
          <h1>Discoveries</h1>
          <p className="lead">
            Browse NASA imagery, astronomy highlights, and deep-space views.
          </p>
        </div>
        <form className="discovery-search-form" onSubmit={handleSubmit}>
          <label htmlFor="discovery-query" className="sr-only">
            Search discoveries
          </label>
          <input
            id="discovery-query"
            type="search"
            value={query}
            placeholder="Search NASA images..."
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      <div className="filter-bar" role="group" aria-label="Category filters">
        {["all", "planets", "galaxies", "nebulae", "stars", "missions"].map(
          (tag) => (
            <button
              key={tag}
              type="button"
              className={`filter-chip ${filter === tag ? "is-active" : ""}`}
              onClick={() => handleFilterClick(tag)}
            >
              {tag[0].toUpperCase() + tag.slice(1)}
            </button>
          ),
        )}
      </div>

      <section
        className="featured-apod-panel"
        aria-label="Discovery of the day"
      >
        {apodStatus === "loading" && (
          <LoadingState label="Loading Discovery of the Day..." />
        )}
        {apodStatus === "error" && (
          <ErrorState
            message={apodError || "Could not load Discovery of the Day."}
            onRetry={onRetryApod}
          />
        )}
        {apod && (
          <div className="featured-apod-card">
            <div className="featured-apod-media">
              {apod.imageUrl && !apodImageFailed ? (
                <button
                  type="button"
                  className="featured-apod-image-button"
                  onClick={() => onOpenItem(apod)}
                  aria-label={`Open ${apod.title} in image viewer`}
                >
                  <img
                    className="featured-apod-image"
                    src={apod.imageUrl}
                    alt={apod.title}
                    onError={() => setApodImageFailed(true)}
                  />
                </button>
              ) : (
                <div
                  className="featured-apod-image-fallback img-fallback"
                  role="img"
                  aria-label={`Image unavailable: ${apod.title}`}
                >
                  Image unavailable
                </div>
              )}
            </div>
            <div className="featured-apod-content">
              <span className="eyebrow">
                {apod.isFallback
                  ? "ARCHIVED APOD FALLBACK"
                  : "DISCOVERY OF THE DAY"}
              </span>
              {apod.date && (
                <time className="featured-apod-date" dateTime={apod.date}>
                  {apod.date}
                </time>
              )}
              <h2>{apod.title}</h2>
              {apod.isFallback && (
                <p className="featured-apod-fallback-note" role="status">
                  Live APOD is unavailable. Showing an archived NASA image.
                </p>
              )}
              {(apod.description || apod.explanation) && (
                <p
                  className="featured-apod-description"
                  title={apod.description || apod.explanation}
                >
                  {apod.description || apod.explanation}
                </p>
              )}
              {apod.credit && (
                <p className="muted-text">Credit: {apod.credit}</p>
              )}
              {apod.source && (
                <p className="muted-text">Source: {apod.source}</p>
              )}
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenItem(apod)}
              >
                View image
              </button>
            </div>
          </div>
        )}
      </section>

      {searchStatus === "loading" && (
        <LoadingState label="Searching NASA library..." />
      )}
      {searchStatus === "error" && (
        <ErrorState
          message={searchError || "Search failed."}
          onRetry={() => onSearch(query, filter)}
        />
      )}

      {items.length > 0 ? (
        <div className="discoveries-grid">
          {items.map((item) => (
            <DiscoveryCard
              key={item.id}
              item={item}
              saved={savedIds.has(item.id)}
              onOpen={onOpenItem}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : searchStatus !== "loading" ? (
        <EmptyState message="No discovery images match your filter yet." />
      ) : null}

      {canLoadMore && onLoadMore && (
        <div className="load-more-row">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onLoadMore}
          >
            Load more
          </button>
        </div>
      )}
    </section>
  );
}

export default DiscoveriesView;
