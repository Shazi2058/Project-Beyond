import type { PlanetItem } from "../types/ui";
import { EmptyState, LoadingState } from "../components/States";
import { SaveButton } from "../components/SaveButton";
import { PlanetThumb } from "../components/PlanetThumb";
import {
  formatDiameter,
  formatDistance,
  formatOrbit,
} from "../components/planetFormat";

export interface PlanetsViewProps {
  planets: PlanetItem[];
  savedPlanetIds: Set<string>;
  loading?: boolean;
  onOpenPlanet: (planetId: string) => void;
  onToggleSave: (planet: PlanetItem) => void;
  onComparePlanets: () => void;
}

export function PlanetsView({
  planets,
  savedPlanetIds,
  loading = false,
  onOpenPlanet,
  onToggleSave,
  onComparePlanets,
}: PlanetsViewProps) {
  if (loading) return <LoadingState label="Loading planets..." count={8} />;
  if (!planets.length) return <EmptyState message="No planets available." />;

  return (
    <section className="page planets-view" aria-label="Planets">
      <div className="section-banner">
        <div>
          <p className="eyebrow">THE SOLAR SYSTEM</p>
          <h1>Planets</h1>
          <p className="lead">
            The eight planets of our solar system. Pick one to dive in, or put
            two side by side.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onComparePlanets}
        >
          Compare planets
        </button>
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
                    <PlanetThumb
                      id={planet.id}
                      color={planet.color}
                      size={150}
                      hasRings={planet.hasRings}
                    />
                  )}
                </div>
                <div className="planet-card-body">
                  <div className="planet-card-title-row">
                    <h2>{planet.name}</h2>
                    {isSaved && <span className="saved-pill">Saved</span>}
                  </div>
                  <p className="planet-card-type">{planet.type}</p>
                  <p className="planet-card-meta">
                    {formatDiameter(planet)} · {formatDistance(planet)} ·{" "}
                    {formatOrbit(planet)}
                  </p>
                </div>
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
