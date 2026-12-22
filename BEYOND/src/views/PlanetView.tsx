import { useState } from "react";
import type { DiscoveryItem, PlanetItem, TemperatureUnit } from "../types/ui";
import { SaveButton } from "../components/SaveButton";
import PlanetHero from "../components/PlanetHero";
import PlanetThumb from "../components/PlanetThumb";
import {
  formatDiameter,
  formatDistance,
  formatMoons,
  formatOrbit,
  formatRotation,
  formatTemperature,
} from "../components/planetFormat";
import type { Moon as MoonInfo } from "../data/moons";
import { MoonDiagram } from "../components/MoonDiagram";

export interface PlanetViewProps {
  planet: PlanetItem | null;
  planets?: PlanetItem[];
  images: DiscoveryItem[];
  saved: boolean;
  temperatureUnit: TemperatureUnit;
  reducedMotion?: boolean;
  onBack: () => void;
  onOpenPlanet?: (planetId: string) => void;
  onToggleSave: (planet: PlanetItem) => void;
  onCompare: (planetId: string) => void;
  onOpenImage: (item: DiscoveryItem) => void;
  moons?: MoonInfo[]; // The moons of this planet.
  ringText?: string; // A short text about the rings (ringed planets only).
}

export function PlanetView({
  planet,
  planets = [],
  images,
  saved,
  temperatureUnit,
  reducedMotion = false,
  onBack,
  onOpenPlanet,
  onToggleSave,
  onCompare,
  onOpenImage,
  moons = [],
  ringText,
}: PlanetViewProps) {
  const [moonName, setMoonName] = useState<string | null>(null);
  const [weight, setWeight] = useState(60);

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

  const activeMoon = moons.find((m) => m.name === moonName) ?? moons[0];
  const index = planets.findIndex((p) => p.id === planet.id);
  const prev = index > 0 ? planets[index - 1] : null;
  const next =
    index >= 0 && index < planets.length - 1 ? planets[index + 1] : null;
  const gravity = planet.gravityMs2 ?? 9.81;
  const onPlanet = (weight * gravity) / 9.81;

  return (
    <section
      className="page planet-detail-view"
      aria-label={`${planet.name} details`}
    >
      <div className="planet-hero">
        <div className="planet-hero-art">
          {planet.imageUrl ? (
            <img src={planet.imageUrl} alt={planet.name} />
          ) : (
            <PlanetHero
              planet={planet}
              reducedMotion={reducedMotion}
              height="400px"
            />
          )}
          <p className="drag-hint">Drag the planet to rotate it.</p>
        </div>
        <div className="planet-hero-copy">
          <p className="eyebrow">{planet.type}</p>
          <h1>{planet.name}</h1>
          <p className="lead">{planet.description}</p>
          <div className="hero-actions">
            <SaveButton
              saved={saved}
              onToggle={() => onToggleSave(planet)}
              labelSaved="Saved to My Universe"
              labelUnsaved="Save to My Universe"
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onCompare(planet.id)}
            >
              Compare
            </button>
          </div>
        </div>
      </div>

      <section aria-label="Planet statistics">
        <h2>Planet statistics</h2>
        <div className="planet-stat-grid">
          <div>
            <span>Diameter</span>
            <strong>{formatDiameter(planet)}</strong>
          </div>
          <div>
            <span>Distance from Sun</span>
            <strong>{formatDistance(planet)}</strong>
          </div>
          <div>
            <span>Orbital period</span>
            <strong>{formatOrbit(planet)}</strong>
          </div>
          <div>
            <span>Rotation period</span>
            <strong>{formatRotation(planet)}</strong>
          </div>
          <div>
            <span>Temperature</span>
            <strong>{formatTemperature(planet, temperatureUnit)}</strong>
          </div>
          <div>
            <span>Known moons</span>
            <strong>{formatMoons(planet)}</strong>
          </div>
        </div>
      </section>

      {planet.facts && planet.facts.length > 0 && (
        <section>
          <h2>Did you know?</h2>
          <div className="facts-list">
            {planet.facts.map((fact) => (
              <div key={fact} className="fact-item">
                <p>{fact}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeMoon && (
        <section aria-label="Moons">
          <h2>Moons</h2>
          <div className="moons-panel">
            <MoonDiagram
              planet={planet}
              moons={moons}
              active={activeMoon.name}
              onPick={setMoonName}
            />
            <div>
              <div className="moon-chips">
                {moons.map((m) => (
                  <button
                    key={m.name}
                    type="button"
                    className={`filter-chip ${m.name === activeMoon.name ? "is-active" : ""}`}
                    onClick={() => setMoonName(m.name)}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
              <div className="moon-detail">
                <h3>{activeMoon.name}</h3>
                <dl>
                  <dt>Distance from {planet.name}</dt>
                  <dd>{activeMoon.distanceKm.toLocaleString("en-US")} km</dd>
                  <dt>Diameter</dt>
                  <dd>{activeMoon.diameterKm.toLocaleString("en-US")} km</dd>
                  <dt>Orbital period</dt>
                  <dd>{activeMoon.periodDays} Earth days</dd>
                </dl>
                {activeMoon.note && (
                  <p
                    className="muted-text"
                    style={{ margin: "12px 0 0", fontSize: 13.5 }}
                  >
                    {activeMoon.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {ringText && (
        <section>
          <h2>Rings</h2>
          <div className="text-panel">
            <p>{ringText}</p>
          </div>
        </section>
      )}

      <section aria-label={`Your weight on ${planet.name}`}>
        <h2>Your weight on {planet.name}</h2>
        <div className="weight-panel">
          <div>
            <label htmlFor="weight-input" className="muted-text">
              Your weight on Earth (kg)
            </label>
            <div className="weight-input">
              <input
                id="weight-input"
                type="number"
                min={1}
                max={500}
                value={weight}
                onChange={(e) =>
                  setWeight(Math.max(0, Number(e.target.value) || 0))
                }
              />
              <span className="muted-text">kg</span>
            </div>
            <p className="weight-result">{onPlanet.toFixed(1)} kg</p>
            <p className="muted-text">
              on {planet.name}, where gravity is {gravity} m/s².
            </p>
          </div>
          <div>
            <div className="weight-track">
              <div
                style={{ width: `${Math.min(100, (gravity / 25) * 100)}%` }}
              />
            </div>
            <p className="muted-text" style={{ marginTop: 8 }}>
              Surface gravity compared with Earth's 9.81 m/s²
            </p>
          </div>
        </div>
      </section>

      {images.length > 0 && (
        <section>
          <h2>Related NASA imagery</h2>
          <div className="related-images-grid">
            {images.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenImage(item)}
              >
                {(item.imageUrl ?? item.url) && (
                  <img
                    src={item.imageUrl ?? item.url}
                    alt={item.title}
                    loading="lazy"
                  />
                )}
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="planet-pager">
        {prev ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onOpenPlanet?.(prev.id)}
          >
            ← {prev.name}
          </button>
        ) : (
          <span />
        )}
        <button type="button" className="btn btn-link" onClick={onBack}>
          All planets
        </button>
        {next ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onOpenPlanet?.(next.id)}
          >
            {next.name} →
          </button>
        ) : (
          <span />
        )}
      </div>
    </section>
  );
}

export default PlanetView;
