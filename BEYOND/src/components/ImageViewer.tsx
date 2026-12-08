import React, { useEffect } from "react";
import type { DiscoveryItem } from "../types/ui";

export interface ImageViewerProps {
  item: DiscoveryItem | null;
  onClose: () => void;
}

export function ImageViewer({ item, onClose }: ImageViewerProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;
  const picture = item.hdUrl || item.imageUrl;

  return (
    <div
      className="image-viewer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="image-viewer-dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="panel-close"
          onClick={onClose}
          aria-label="Close image viewer"
        >
          ×
        </button>
        {picture ? (
          <img src={picture} alt={item.title} />
        ) : (
          <div className="placeholder-visual">No image</div>
        )}
        <div className="image-viewer-meta">
          <p className="eyebrow">NASA IMAGE</p>
          <h2>{item.title}</h2>
          {(item.description || item.explanation) && (
            <p>{item.description || item.explanation}</p>
          )}
          {item.credit && <small>Credit: {item.credit}</small>}
        </div>
      </div>
    </div>
  );
}

export default ImageViewer;
