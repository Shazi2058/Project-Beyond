import React from "react";
import { SaveButton } from "./SaveButton";
import type { DiscoveryItem, PlanetItem, TemperatureUnit } from "../types/ui";

export interface PlanetInfoPanelProps {
  planet: PlanetItem | null;
  image?: DiscoveryItem | null;
  saved: boolean;
  unit?: TemperatureUnit;
  onClose: () => void;
  onOpen: (planetId: string) => void;
  onCompare?: (planetId: string) => void;
  onSave: (planet: PlanetItem) => void;
}

export function PlanetInfoPanel({
  planet,
  image,
  saved,
  unit = "C",
  onClose,
  onOpen,
  onCompare,
  onSave,
}: PlanetInfoPanelProps) {
  if (!planet) return null;

  const temperature =
    typeof planet.meanTempC === "number"
      ? unit === "F"
        ? Math.round((planet.meanTempC * 9) / 5 + 32)
        : planet.meanTempC
      : null;

  return (
    <aside
      className="planet-info-panel"
      aria-label={`${planet.name} information`}
    >
      <button
        type="button"
        className="panel-close"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>
      {planet.imageUrl && (
        <div className="panel-planet-art">
          <img src={planet.imageUrl} alt={planet.name} />
        </div>
      )}
      <p className="eyebrow">SELECTED PLANET</p>
      <h2>{planet.name}</h2>
      <p className="panel-description">{planet.description}</p>
      <dl className="panel-stat-grid">
        <div>
          <dt>Diameter</dt>
          <dd>
            {planet.diameterKm
              ? `${planet.diameterKm.toLocaleString()} km`
              : "—"}
          </dd>
        </div>
        <div>
          <dt>Distance</dt>
          <dd>{planet.distanceAU ? `${planet.distanceAU} AU` : "—"}</dd>
        </div>
        <div>
          <dt>Temperature</dt>
          <dd>{temperature !== null ? `${temperature}°${unit}` : "—"}</dd>
        </div>
        <div>
          <dt>Moons</dt>
          <dd>
            {planet.moons ?? "—"}
            {planet.moonsNote && <small>{planet.moonsNote}</small>}
          </dd>
        </div>
      </dl>
      {image?.title && <p className="panel-image-caption">{image.title}</p>}
      <div className="panel-actions">
        <SaveButton saved={saved} onToggle={() => onSave(planet)} />
        {onCompare && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onCompare(planet.id)}
          >
            Compare
          </button>
        )}
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onOpen(planet.id)}
        >
          Open details
        </button>
      </div>
    </aside>
  );
}

export default PlanetInfoPanel;
