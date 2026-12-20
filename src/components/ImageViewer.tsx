import { useEffect } from "react";
import type { DiscoveryItem } from "../types/ui";

interface ImageViewerProps {
  item: DiscoveryItem | null;
  onClose: () => void;
}

export function ImageViewer({ item, onClose }: ImageViewerProps) {
  // Escape closes the viewer.
  useEffect(() => {
    if (!item) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;
  const imageUrl = item.hdUrl ?? item.imageUrl ?? item.url;
  const description = item.description ?? item.explanation;

  return (
    <div
      className="image-viewer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="image-viewer-dialog">
        <button
          type="button"
          className="panel-close"
          onClick={onClose}
          aria-label="Close image viewer"
        >
          ×
        </button>
        {imageUrl ? (
          <img src={imageUrl} alt={item.title} />
        ) : (
          <div className="placeholder-visual">No image</div>
        )}
        <div className="image-viewer-meta">
          <p className="eyebrow">NASA IMAGE</p>
          <h2>{item.title}</h2>
          {description && <p>{description}</p>}
          {item.credit && <small>Credit: {item.credit}</small>}
        </div>
      </div>
    </div>
  );
}

export default ImageViewer;
