import React from "react";
import { TourCardModel } from "../types/ui";

export interface TourCardProps {
  tour: TourCardModel | null;
  onNext: () => void;
  onPrevious: () => void;
  onExit: () => void;
  onOpenPlanet: (planetId: string) => void;
  className?: string;
}

export function TourCard({
  tour,
  onNext,
  onPrevious,
  onExit,
  onOpenPlanet,
  className,
}: TourCardProps) {
  if (!tour) return null;

  const totalStops = Math.max(tour.total, 1);
  const currentStop = Math.min(Math.max(tour.step + 1, 1), totalStops);
  const trimmedTitle = tour.title?.trim();
  const isGenericStop = !trimmedTitle || /^stop\s*\d+$/i.test(trimmedTitle);
  const heading = isGenericStop
    ? tour.planetId
      ? tour.planetId.charAt(0).toUpperCase() + tour.planetId.slice(1)
      : `Stop ${currentStop}`
    : trimmedTitle;

  const canGoPrev = currentStop > 1;
  const canGoNext = currentStop < totalStops;

  return (
    <aside className={`tour-card ${className ?? ""}`} aria-label="Grand Tour">
      <div className="tour-card-heading">
        <p className="eyebrow">GRAND TOUR</p>
        <span className="tour-step-counter">
          {currentStop} / {totalStops}
        </span>
      </div>

      <h2 className="tour-card-title">{heading}</h2>
      {tour.description && (
        <p className="tour-card-description">{tour.description}</p>
      )}

      <div className="tour-card-actions">
        <button
          type="button"
          className="icon-button"
          onClick={onPrevious}
          disabled={!canGoPrev}
          aria-label="Previous stop"
        >
          ←
        </button>

        {tour.planetId && (
          <button
            type="button"
            className="btn btn-secondary tour-open-btn"
            onClick={() => onOpenPlanet(tour.planetId as string)}
          >
            Open planet
          </button>
        )}

        <button
          type="button"
          className="icon-button"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label="Next stop"
        >
          →
        </button>

        <button
          type="button"
          className="btn btn-link tour-exit-btn"
          onClick={onExit}
        >
          Exit
        </button>
      </div>
    </aside>
  );
}

export default TourCard;
