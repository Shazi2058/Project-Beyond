import React, { Suspense } from "react";
import { DiscoveryItem, PlanetItem, TemperatureUnit } from "../types/ui";
import { SaveButton } from "../components/SaveButton";
import { SceneBoundary } from "../components/SceneBoundary";

export interface PlanetViewProps {
  planet: PlanetItem | null;
  images: DiscoveryItem[];
  saved: boolean;
  temperatureUnit: TemperatureUnit;
  onBack: () => void;
  onToggleSave: (planet: PlanetItem) => void;
  onCompare?: (planetId: string) => void;
  onOpenImage: (item: DiscoveryItem) => void;
  HeroComponent?: React.ComponentType<{ planet: PlanetItem }>;
}

export function PlanetView({
  planet,
  images,
  saved,
  temperatureUnit,
  onBack,
  onToggleSave,
  onCompare,
  onOpenImage,
  HeroComponent,
}: PlanetViewProps) {
  if (!planet) {
    return (
      <section className="page state-wrap">
        <h1>Planet not found</h1>
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Return to planets
        </button>
      </section>
    );
  }

  const temperature =
    typeof planet.meanTempC === "number"
      ? temperatureUnit === "F"
        ? Math.round((planet.meanTempC * 9) / 5 + 32)
        : planet.meanTempC
      : null;
  const flatArt = planet.imageUrl ? (
    <img src={planet.imageUrl} alt={planet.name} />
  ) : (
    <div className="placeholder-visual">
      <span>{planet.name}</span>
    </div>
  );

  return (
    <section
      className="page planet-detail-view"
      aria-label={`${planet.name} details`}
    >
      <div className="planet-hero">
        <div className="planet-hero-art">
          {HeroComponent ? (
            <SceneBoundary fallback={flatArt}>
              <Suspense fallback={flatArt}>
                <HeroComponent planet={planet} />
              </Suspense>
            </SceneBoundary>
          ) : (
            flatArt
          )}
        </div>
        <div className="planet-hero-copy">
          <p className="eyebrow">{planet.type}</p>
          <h1>{planet.name}</h1>
          <p className="lead">{planet.description}</p>
          <div className="hero-actions">
            <SaveButton
              saved={saved}
              onToggle={() => onToggleSave(planet)}
              labelSaved="Saved"
              labelUnsaved="Save to My Universe"
            />
            {onCompare && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onCompare(planet.id)}
              >
                Compare
              </button>
            )}
            <button type="button" className="btn btn-link" onClick={onBack}>
              Back to planets
            </button>
          </div>
        </div>
      </div>

      <section className="planet-stat-section" aria-label="Planet statistics">
        <h2>Planet statistics</h2>
        <div className="planet-stat-grid">
          <div>
            <span>Diameter</span>
            <strong>
              {planet.diameterKm
                ? `${planet.diameterKm.toLocaleString()} km`
                : "—"}
            </strong>
          </div>
          <div>
            <span>Distance from Sun</span>
            <strong>
              {planet.distanceAU ? `${planet.distanceAU} AU` : "—"}
            </strong>
          </div>
          <div>
            <span>Orbital period</span>
            <strong>
              {planet.orbitalPeriodDays
                ? `${planet.orbitalPeriodDays.toLocaleString()} days`
                : "—"}
            </strong>
          </div>
          <div>
            <span>Rotation period</span>
            <strong>
              {planet.rotationHours ? `${planet.rotationHours} hours` : "—"}
            </strong>
          </div>
          <div>
            <span>Mean temperature</span>
            <strong>
              {temperature !== null ? `${temperature}°${temperatureUnit}` : "—"}
            </strong>
          </div>
          <div>
            <span>Known moons</span>
            <strong>{planet.moons ?? "—"}</strong>
            {planet.moonsNote && <small>{planet.moonsNote}</small>}
          </div>
        </div>
      </section>

      {planet.facts && planet.facts.length > 0 && (
        <section className="planet-facts-section">
          <h2>Interesting facts</h2>
          <div className="planet-facts-grid">
            {planet.facts.map((fact) => (
              <article key={fact}>
                <p>{fact}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {images.length > 0 && (
        <section className="related-images-section">
          <h2>Related images</h2>
          <div className="related-images-grid">
            {images.slice(0, 8).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenImage(item)}
              >
                {item.imageUrl && <img src={item.imageUrl} alt={item.title} />}
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

export default PlanetView;
