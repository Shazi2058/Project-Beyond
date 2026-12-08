// src/views/PlanetsView.tsx
import React from "react";
import { PlanetItem } from "../types/ui";
import { EmptyState, LoadingState } from "../components/States";
import { SaveButton } from "../components/SaveButton";

export interface PlanetsViewProps {
  planets: PlanetItem[];
  savedPlanetIds: Set<string>;
  loading?: boolean;
  onOpenPlanet: (planetId: string) => void;
  onToggleSave: (planet: PlanetItem) => void;
  onComparePlanets?: () => void;
}

export function PlanetsView({
  planets,
  savedPlanetIds,
  loading = false,
  onOpenPlanet,
  onToggleSave,
  onComparePlanets,
}: PlanetsViewProps) {
  if (loading) return <LoadingState label="Loading planets..." />;
  if (!planets.length) return <EmptyState message="No planets available." />;

  return (
    <section className="page planets-view" aria-label="Planets">
      <div className="section-banner">
        <div>
          <p className="eyebrow">CELESTIAL OBJECTS</p>
          <h1>Planets</h1>
          <p className="lead">
            The eight planets of our solar system. Pick one to dive in, or put
            two side by side.
          </p>
        </div>
        {onComparePlanets && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onComparePlanets}
          >
            Compare planets
          </button>
        )}
      </div>

      <div className="planets-grid">
        {planets.map((planet) => {
          const isSaved = savedPlanetIds.has(planet.id);
          return (
            <article key={planet.id} className="planet-card">
              <button
                type="button"
                className="planet-card-select"
                onClick={() => onOpenPlanet(planet.id)}
              >
                <div className="planet-card-art">
                  {planet.imageUrl ? (
                    <img src={planet.imageUrl} alt={planet.name} />
                  ) : (
                    <div className="placeholder-visual">
                      <span>{planet.name}</span>
                    </div>
                  )}
                </div>
                <div className="planet-card-title-row">
                  <h2>{planet.name}</h2>
                  {isSaved && <span className="saved-pill">Saved</span>}
                </div>
                <p className="planet-card-type">{planet.type}</p>
                <p className="planet-card-meta">
                  {typeof planet.diameterKm === "number"
                    ? `${planet.diameterKm.toLocaleString()} km`
                    : "—"}{" "}
                  ·{" "}
                  {typeof planet.distanceAU === "number"
                    ? `${planet.distanceAU} AU`
                    : "—"}{" "}
                  ·{" "}
                  {typeof planet.orbitalPeriodDays === "number"
                    ? `${planet.orbitalPeriodDays} Earth days`
                    : "—"}
                </p>
              </button>
              <div className="planet-card-footer">
                <SaveButton
                  saved={isSaved}
                  onToggle={() => onToggleSave(planet)}
                  labelSaved="Saved"
                  labelUnsaved="Save"
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default PlanetsView;
