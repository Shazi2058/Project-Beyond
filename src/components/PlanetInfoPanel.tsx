import { SaveButton } from "./SaveButton";
import PlanetHero from "./PlanetHero";
import PlanetThumb from "./PlanetThumb";
import { CloseIcon } from "./Icons";
import {
  formatDiameter,
  formatDistance,
  formatMoons,
  formatOrbit,
  formatRotation,
  formatTemperature,
} from "./planetFormat";
import type { DiscoveryItem, PlanetItem, TemperatureUnit } from "../types/ui";

interface PlanetInfoPanelProps {
  planet: PlanetItem | null;
  image?: DiscoveryItem | null;
  saved: boolean;
  unit?: TemperatureUnit;
  reducedMotion?: boolean;
  onClose: () => void;
  onOpen: (planetId: string) => void;
  onCompare: (planetId: string) => void;
  onSave: (planet: PlanetItem) => void;
}

export function PlanetInfoPanel({
  planet,
  image,
  saved,
  unit = "C",
  reducedMotion = false,
  onClose,
  onOpen,
  onCompare,
  onSave,
}: PlanetInfoPanelProps) {
  if (!planet) return null;
  const imageUrl = image?.imageUrl ?? image?.url;

  return (
    <aside
      className="planet-info-panel"
      aria-label={`${planet.name} information`}
    >
      <div className="panel-head">
        <PlanetThumb
          id={planet.id}
          color={planet.color}
          size={44}
          hasRings={planet.hasRings}
        />
        <div>
          <h2>{planet.name}</h2>
          <p>{planet.type}</p>
        </div>
        <button
          type="button"
          className="panel-close"
          onClick={onClose}
          aria-label="Close"
        >
          <CloseIcon width={16} height={16} />
        </button>
      </div>
      <div className="panel-planet-art">
        {imageUrl ? (
          <img src={imageUrl} alt={image?.title ?? planet.name} />
        ) : (
          <PlanetHero
            planet={planet}
            reducedMotion={reducedMotion}
            height="170px"
          />
        )}
      </div>
      <p className="panel-description">{planet.description}</p>
      <dl className="panel-stat-grid">
        <div>
          <dt>Diameter</dt>
          <dd>{formatDiameter(planet)}</dd>
        </div>
        <div>
          <dt>Distance from Sun</dt>
          <dd>{formatDistance(planet)}</dd>
        </div>
        <div>
          <dt>Orbital period</dt>
          <dd>{formatOrbit(planet)}</dd>
        </div>
        <div>
          <dt>Rotation period</dt>
          <dd>{formatRotation(planet)}</dd>
        </div>
        <div>
          <dt>Temperature</dt>
          <dd>{formatTemperature(planet, unit)}</dd>
        </div>
        <div>
          <dt>Known moons</dt>
          <dd>{formatMoons(planet)}</dd>
        </div>
      </dl>
      <div className="panel-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onOpen(planet.id)}
        >
          Open details →
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onCompare(planet.id)}
        >
          Compare
        </button>
      </div>
      <div className="panel-save-row">
        <SaveButton
          saved={saved}
          onToggle={() => onSave(planet)}
          labelSaved="Saved to My Universe"
          labelUnsaved="Save to My Universe"
        />
      </div>
    </aside>
  );
}

export default PlanetInfoPanel;
