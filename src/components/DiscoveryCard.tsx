import { SaveButton } from "./SaveButton";
import type { DiscoveryItem } from "../types/ui";

interface DiscoveryCardProps {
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
  const imageUrl = item.imageUrl ?? item.url;
  return (
    <article className="discovery-card">
      <button
        type="button"
        className="discovery-card-media"
        onClick={() => onOpen(item)}
      >
        {imageUrl ? (
          <img src={imageUrl} alt={item.title} loading="lazy" />
        ) : (
          <span>No image</span>
        )}
      </button>
      <div className="discovery-card-content">
        <p className="discovery-category">
          {item.category ?? "NASA discovery"}
        </p>
        <h3>{item.title}</h3>
        {(item.date || item.credit) && (
          <small>
            {[item.date?.slice(0, 4), item.credit].filter(Boolean).join(" · ")}
          </small>
        )}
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
