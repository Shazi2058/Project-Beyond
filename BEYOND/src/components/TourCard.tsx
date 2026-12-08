import React from "react";
import { TourCardModel } from "../types/ui";

export interface TourCardProps {
  tour: TourCardModel | null;
  onNext: () => void;
  onPrevious: () => void;
  onExit: () => void;
  onOpenPlanet: (planetId: string) => void;
}

export function TourCard({
  tour,
  onNext,
  onPrevious,
  onExit,
  onOpenPlanet,
}: TourCardProps) {
  if (!tour) return null;

  return (
    <aside className="tour-card" aria-label="Grand Tour">
      <div className="tour-card-heading">
        <p className="eyebrow">GRAND TOUR</p>
        <span>
          {tour.step + 1} / {tour.total}
        </span>
      </div>
      <h2>{tour.title}</h2>
      <p>{tour.description}</p>
      <div className="tour-card-actions">
        <button
          type="button"
          className="icon-button"
          onClick={onPrevious}
          aria-label="Previous stop"
        >
          ←
        </button>
        {tour.planetId && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onOpenPlanet(tour.planetId as string)}
          >
            Open planet
          </button>
        )}
        <button
          type="button"
          className="icon-button"
          onClick={onNext}
          aria-label="Next stop"
        >
          →
        </button>
        <button type="button" className="btn btn-link" onClick={onExit}>
          Exit
        </button>
      </div>
    </aside>
  );
}

export default TourCard;
