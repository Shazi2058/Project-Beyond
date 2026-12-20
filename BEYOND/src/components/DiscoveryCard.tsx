import React, { useState } from "react";
import { SaveButton } from "./SaveButton";
import type { DiscoveryItem } from "../types/ui";

export interface DiscoveryCardProps {
  item: DiscoveryItem;
  saved?: boolean;
  onOpen: (item: DiscoveryItem) => void;
  onToggleSave: (item: DiscoveryItem) => void;
}

export function DiscoveryCard({
  item,
  saved = false,
  onOpen,
  onToggleSave,
}: DiscoveryCardProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const hasImage = item.imageUrl && failedImageUrl !== item.imageUrl;
  const description = (item.description || item.explanation || "")
    .replace(/\s+/g, " ")
    .trim();
  const needsReadMore = description.length > 180;

  return (
    <article className="d-card discovery-card">
      <button
        type="button"
        className="d-card-img discovery-card-media"
        aria-label={`Open image: ${item.title}`}
        onClick={() => onOpen(item)}
      >
        {hasImage ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            loading="lazy"
            onError={() => setFailedImageUrl(item.imageUrl ?? null)}
          />
        ) : (
          <span className="img-fallback">Image unavailable</span>
        )}
      </button>
      <div className="d-card-body discovery-card-content">
        <p className="discovery-category">
          {item.category ?? "NASA discovery"}
        </p>
        <h3>{item.title}</h3>
        {description && (
          <p className="discovery-card-description" title={description}>
            {description}
          </p>
        )}
        {(item.date || item.credit) && (
          <div className="discovery-card-meta">
            {item.date && (
              <time dateTime={item.date}>{item.date}</time>
            )}
            {item.credit && <small title={item.credit}>{item.credit}</small>}
          </div>
        )}
        <div className="discovery-card-actions">
          {needsReadMore && (
            <button
              type="button"
              className="d-card-save btn btn-link"
              onClick={() => onOpen(item)}
            >
              Read more
            </button>
          )}
          <SaveButton saved={saved} onToggle={() => onToggleSave(item)} />
        </div>
      </div>
    </article>
  );
}

export default DiscoveryCard;
