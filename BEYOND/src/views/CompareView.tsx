// src/views/CompareView.tsx
import React from "react";
import { PlanetItem } from "../types/ui";
import { EmptyState } from "../components/States";

export interface CompareViewProps {
  planets: PlanetItem[];
  firstId: string | null;
  secondId: string | null;
  onSelectPair: (firstId: string, secondId: string) => void;
  onSwap: () => void;
}

interface MetricSpec {
  label: string;
  firstText: string;
  secondText: string;
  firstRatio: number;
  secondRatio: number;
}

export function CompareView({
  planets,
  firstId,
  secondId,
  onSelectPair,
  onSwap,
}: CompareViewProps) {
  const left = planets.find((p) => p.id === firstId) ?? planets[0] ?? null;
  const right = planets.find((p) => p.id === secondId) ?? planets[1] ?? null;

  if (!left || !right) {
    return <EmptyState message="Select two planets to compare." />;
  }

  const d1 = left.diameterKm ?? 0;
  const d2 = right.diameterKm ?? 0;
  const maxD = Math.max(d1, d2, 1);

  const dist1 = left.distanceAU ?? 0;
  const dist2 = right.distanceAU ?? 0;
  const maxDist = Math.max(dist1, dist2, 1);

  const yr1 = (left.orbitalPeriodDays ?? 0) / 365.25;
  const yr2 = (right.orbitalPeriodDays ?? 0) / 365.25;
  const maxYr = Math.max(yr1, yr2, 0.01);

  const day1 = Math.abs(left.rotationHours ?? 0);
  const day2 = Math.abs(right.rotationHours ?? 0);
  const maxDay = Math.max(day1, day2, 1);

  const g1 = left.gravityMs2 ?? 0;
  const g2 = right.gravityMs2 ?? 0;
  const maxG = Math.max(g1, g2, 1);

  const m1 = left.moons ?? 0;
  const m2 = right.moons ?? 0;
  const maxM = Math.max(m1, m2, 1);

  const metrics: MetricSpec[] = [
    {
      label: "Diameter",
      firstText: `${d1.toLocaleString()} km`,
      secondText: `${d2.toLocaleString()} km`,
      firstRatio: Math.round((d1 / maxD) * 100),
      secondRatio: Math.round((d2 / maxD) * 100),
    },
    {
      label: "Distance from the Sun",
      firstText: `${dist1} AU`,
      secondText: `${dist2} AU`,
      firstRatio: Math.round((dist1 / maxDist) * 100),
      secondRatio: Math.round((dist2 / maxDist) * 100),
    },
    {
      label: "Year length",
      firstText: `${yr1.toFixed(1)} Earth years`,
      secondText: `${yr2.toFixed(1)} Earth years`,
      firstRatio: Math.round((yr1 / maxYr) * 100),
      secondRatio: Math.round((yr2 / maxYr) * 100),
    },
    {
      label: "Day length",
      firstText: `${day1} hours`,
      secondText: `${day2} hours`,
      firstRatio: Math.round((day1 / maxDay) * 100),
      secondRatio: Math.round((day2 / maxDay) * 100),
    },
    {
      label: "Surface gravity",
      firstText: `${g1} m/s²`,
      secondText: `${g2} m/s²`,
      firstRatio: Math.round((g1 / maxG) * 100),
      secondRatio: Math.round((g2 / maxG) * 100),
    },
    {
      label: "Known moons",
      firstText: `${m1}`,
      secondText: `${m2}`,
      firstRatio: Math.round((m1 / maxM) * 100),
      secondRatio: Math.round((m2 / maxM) * 100),
    },
  ];

  const widthRatio =
    d1 > 0 && d2 > 0 ? (Math.max(d1, d2) / Math.min(d1, d2)).toFixed(2) : null;
  const widerName = d2 >= d1 ? right.name : left.name;
  const narrowerName = d2 >= d1 ? left.name : right.name;

  return (
    <section className="page compare-view" aria-label="Planet comparison">
      <div className="section-banner">
        <div>
          <p className="eyebrow">PLANET COMPARISON</p>
          <h1>
            {left.name} vs {right.name}
          </h1>
          {widthRatio && (
            <p className="lead">
              {widerName} is {widthRatio}x wider than {narrowerName}.
            </p>
          )}
        </div>

        <div className="compare-controls">
          <label htmlFor="select-planet-a" className="sr-only">
            First planet
          </label>
          <select
            id="select-planet-a"
            value={left.id}
            onChange={(e) => onSelectPair(e.target.value, right.id)}
          >
            {planets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onSwap}
            aria-label="Swap compared planets"
          >
            ⇅
          </button>

          <label htmlFor="select-planet-b" className="sr-only">
            Second planet
          </label>
          <select
            id="select-planet-b"
            value={right.id}
            onChange={(e) => onSelectPair(left.id, e.target.value)}
          >
            {planets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="scale-stage-card">
        <div className="scale-planet-column">
          {left.imageUrl ? (
            <img src={left.imageUrl} alt={left.name} />
          ) : (
            <div className="placeholder-visual">
              <span>{left.name}</span>
            </div>
          )}
          <strong>{left.name}</strong>
        </div>

        <div className="scale-planet-column">
          {right.imageUrl ? (
            <img src={right.imageUrl} alt={right.name} />
          ) : (
            <div className="placeholder-visual">
              <span>{right.name}</span>
            </div>
          )}
          <strong>{right.name}</strong>
        </div>
      </div>

      <div className="comparison-bars-panel">
        {metrics.map((metric) => (
          <div key={metric.label} className="comparison-metric-block">
            <div className="comparison-metric-header">
              <span>{metric.label}</span>
              <span>
                {left.name}: {metric.firstText} · {right.name}:{" "}
                {metric.secondText}
              </span>
            </div>

            <div className="bar-row">
              <span className="bar-label">{left.name}</span>
              <div className="bar-track">
                <div
                  className="bar-fill is-primary"
                  style={{ width: `${metric.firstRatio}%` }}
                />
              </div>
              <span className="bar-value">{metric.firstText}</span>
            </div>

            <div className="bar-row">
              <span className="bar-label">{right.name}</span>
              <div className="bar-track">
                <div
                  className="bar-fill is-secondary"
                  style={{ width: `${metric.secondRatio}%` }}
                />
              </div>
              <span className="bar-value">{metric.secondText}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CompareView;
