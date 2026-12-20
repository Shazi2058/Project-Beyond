import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { DiscoveryItem } from "../types/ui";
import { SaveButton } from "./SaveButton";

export interface ImageViewerProps {
  item: DiscoveryItem | null;
  saved?: boolean;
  onClose: () => void;
  onToggleSave: (item: DiscoveryItem) => void;
}

export function ImageViewer({
  item,
  saved = false,
  onClose,
  onToggleSave,
}: ImageViewerProps) {
  const [highResolution, setHighResolution] = useState(false);
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const onCloseRef = useRef(onClose);
  const isOpen = item !== null;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setHighResolution(false);
    setFailedImageUrl(null);
  }, [item?.id, item?.imageUrl, item?.hdUrl]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const imageUrl = item
    ? ((highResolution && item.hdUrl ? item.hdUrl : item.imageUrl) ||
      item.hdUrl)
    : undefined;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="image-viewer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-viewer-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="image-viewer-dialog"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="panel-close"
              onClick={onClose}
              aria-label="Close image viewer"
            >
              ×
            </button>
            <div className="image-viewer-media">
              {imageUrl && failedImageUrl !== imageUrl ? (
                <img
                  src={imageUrl}
                  alt={item.title}
                  onError={() => {
                    setFailedImageUrl(imageUrl);
                    if (
                      highResolution &&
                      item.imageUrl &&
                      item.imageUrl !== imageUrl
                    ) {
                      setHighResolution(false);
                    }
                  }}
                />
              ) : (
                <div
                  className="placeholder-visual img-fallback"
                  role="img"
                  aria-label={`Image unavailable: ${item.title}`}
                >
                  Image unavailable
                </div>
              )}
            </div>
            <div className="image-viewer-meta">
              <p className="eyebrow">{item.category || "NASA IMAGE"}</p>
              <h2 id="image-viewer-title">{item.title}</h2>
              {(item.description || item.explanation) && (
                <p>{item.description || item.explanation}</p>
              )}
              {item.date && (
                <p>
                  Date:{" "}
                  <time dateTime={item.date}>{item.date}</time>
                </p>
              )}
              {item.credit && <small>Credit: {item.credit}</small>}
              {item.source && <p>Source: {item.source}</p>}
              <div className="discovery-card-actions">
                <SaveButton
                  saved={saved}
                  onToggle={() => onToggleSave(item)}
                />
                {item.hdUrl &&
                  item.imageUrl &&
                  item.hdUrl !== item.imageUrl && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      aria-pressed={highResolution}
                      onClick={() => setHighResolution((current) => !current)}
                    >
                      {highResolution
                        ? "View standard image"
                        : "View high-resolution image"}
                    </button>
                  )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ImageViewer;
