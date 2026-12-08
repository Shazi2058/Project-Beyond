import React from "react";
import { SaveButton } from "./SaveButton";
import type { DiscoveryItem } from "../types/ui";

export interface DiscoveryCardProps {
  item: DiscoveryItem;
  saved: boolean;
  onOpen: (item: DiscoveryItem) => void;
  onToggleSave: (item: DiscoveryItem) => void;
}

export function DiscoveryCard({
  item,
  saved,
  onOpen,
  onToggleSave,
}: DiscoveryCardProps) {
  return (
    <article className="discovery-card">
      <button
        type="button"
        className="discovery-card-media"
        onClick={() => onOpen(item)}
      >
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.title} />
        ) : (
          <span>No image</span>
        )}
      </button>
      <div className="discovery-card-content">
        <p className="discovery-category">
          {item.category ?? "NASA discovery"}
        </p>
        <h3>{item.title}</h3>
        {item.description && <p>{item.description}</p>}
        {item.credit && <small>{item.credit}</small>}
        <div className="discovery-card-actions">
          <button
            type="button"
            className="btn btn-link"
            onClick={() => onOpen(item)}
          >
            Open image
          </button>
          <SaveButton saved={saved} onToggle={() => onToggleSave(item)} />
        </div>
      </div>
    </article>
  );
}

export default DiscoveryCard;
