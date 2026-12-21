// src/views/ExploreView.tsx
import React from "react";
import { Link } from "react-router-dom";
import type {
  DiscoveryItem,
  PlanetItem,
  TemperatureUnit,
  TourCardModel,
  ViewMode,
} from "../types/ui";
import { PlanetInfoPanel } from "../components/PlanetInfoPanel";
import { TourCard } from "../components/TourCard";
import { PlanetThumb } from "../components/PlanetThumb";
import { SunInfoPanel } from "../components/SunInfoPanel";
export type { ViewMode };

export interface SpaceSceneProps {
  planets: PlanetItem[];
  selectedId: string | null;
  cameraNonce?: number;
  viewMode: ViewMode;
  onSelectPlanet: (planetId: string | null) => void;
}

export interface ExploreViewProps {
  planets: PlanetItem[];
  selectedPlanet: PlanetItem | null;
  selectedPlanetImage?: DiscoveryItem | null;
  isSelectedPlanetSaved: boolean;
  viewMode: ViewMode;
  cameraNonce?: number;
  temperatureUnit?: TemperatureUnit;
  reducedMotion?: boolean;
  showIntro: boolean;
  sunSelected?: boolean;
  apod?: DiscoveryItem | null;
  tour: TourCardModel | null;
  SpaceSceneComponent?: React.ComponentType<SpaceSceneProps>;
  onStartExploring: () => void;
  onSelectPlanet: (planetId: string | null) => void;
  onChangeViewMode: (mode: ViewMode) => void;
  onResetView: () => void;
  onStartTour: () => void;
  onNextTour: () => void;
  onPrevTour: () => void;
  onExitTour: () => void;
  onOpenPlanetDetail: (planetId: string) => void;
  onComparePlanet: (planetId: string) => void;
  onToggleSavePlanet: (planet: PlanetItem) => void;
  onOpenDiscovery?: (item: DiscoveryItem) => void;
}

export function ExploreView({
  planets,
  selectedPlanet,
  selectedPlanetImage,
  isSelectedPlanetSaved,
  viewMode,
  cameraNonce,
  temperatureUnit = "C",
  reducedMotion = false,
  showIntro,
  sunSelected = false,
  apod,
  tour,
  SpaceSceneComponent,
  onStartExploring,
  onSelectPlanet,
  onChangeViewMode,
  onResetView,
  onStartTour,
  onNextTour,
  onPrevTour,
  onExitTour,
  onOpenPlanetDetail,
  onComparePlanet,
  onToggleSavePlanet,
  onOpenDiscovery,
}: ExploreViewProps) {
  return (
    <section
      className={`explore-view ${showIntro ? "is-intro" : ""}`}
      aria-label="Solar System Exploration"
    >
      <div className="explore-canvas-wrap">
        <div className="explore-controls-bar" hidden={showIntro}>
          <div className="mode-group">
            <div
              className="segmented-control"
              role="group"
              aria-label="View mode"
            >
              <button
                type="button"
                className={`seg-btn ${viewMode === "visual" ? "is-active" : ""}`}
                onClick={() => onChangeViewMode("visual")}
              >
                Visual
              </button>
              <button
                type="button"
                className={`seg-btn ${viewMode === "scale" ? "is-active" : ""}`}
                onClick={() => onChangeViewMode("scale")}
              >
                Scale
              </button>
            </div>

            <p className="mode-caption">
              {viewMode === "visual"
                ? "Visual mode: sizes and distances are adjusted so every planet is easy to see and navigate. Not to scale."
                : "Scale mode: relative sizes adjusted for scientific comparison."}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onResetView}
          >
            Reset view
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onStartTour}
          >
            Grand Tour
          </button>
        </div>

        {showIntro && (
          <div className="intro-hero-overlay">
            <p className="intro-kicker">AN IMMERSIVE UNIVERSE EXPLORER</p>
            <h1 className="intro-title">BEYOND</h1>
            <p className="intro-subtitle">Your universe is waiting.</p>
            <div className="intro-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={onStartExploring}
              >
                Start exploring →
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={onStartTour}
              >
                Take the Grand Tour
              </button>
            </div>

            {apod && onOpenDiscovery && (
              <button
                type="button"
                className="intro-apod-box"
                onClick={() => onOpenDiscovery(apod)}
              >
                <span className="apod-kicker">DISCOVERY OF THE DAY</span>
                <span className="apod-row">
                  <span className="apod-thumb" aria-hidden="true">
                    {apod.imageUrl && (
                      <img
                        src={apod.imageUrl}
                        alt=""
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </span>
                  <span className="apod-text">
                    <strong>{apod.title}</strong>
                    {apod.credit && <small>{apod.credit}</small>}
                  </span>
                </span>
              </button>
            )}
          </div>
        )}

        {SpaceSceneComponent ? (
          <SpaceSceneComponent
            planets={planets}
            selectedId={selectedPlanet?.id ?? null}
            cameraNonce={cameraNonce}
            viewMode={viewMode}
            onSelectPlanet={onSelectPlanet}
          />
        ) : (
          <div
            className="solar-canvas-fallback"
            role="region"
            aria-label="3D Solar System"
          >
            <p className="fallback-label">3D Solar System Scene</p>
            <div className="fallback-planet-nodes">
              {planets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`planet-node ${selectedPlanet?.id === p.id ? "is-selected" : ""}`}
                  onClick={() => onSelectPlanet(p.id)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <TourCard
          tour={tour}
          onNext={onNextTour}
          onPrevious={onPrevTour}
          onExit={onExitTour}
          onOpenPlanet={onOpenPlanetDetail}
        />

        {sunSelected && <SunInfoPanel onClose={() => onSelectPlanet(null)} />}

        <PlanetInfoPanel
          key={selectedPlanet?.id ?? "none"}
          planet={selectedPlanet}
          image={selectedPlanetImage}
          saved={isSelectedPlanetSaved}
          unit={temperatureUnit}
          reducedMotion={reducedMotion}
          onClose={() => onSelectPlanet(null)}
          onOpen={onOpenPlanetDetail}
          onCompare={onComparePlanet}
          onSave={onToggleSavePlanet}
        />

        {showIntro && (
          <p className="intro-copyright">
            © 2026 BEYOND · Imagery &amp; data courtesy of NASA ·{" "}
            <Link to="/about">Credits</Link>
          </p>
        )}

        <div className="planet-dock" aria-label="Select a planet">
          <div className="dock-buttons">
            <button
              type="button"
              className={`dock-planet-btn ${sunSelected ? "is-active" : ""}`}
              onClick={() => onSelectPlanet("sun")}
              aria-pressed={sunSelected}
            >
              <span className="sun-dot" aria-hidden="true" />
              Sun
            </button>
            {planets.map((planet) => (
              <button
                key={planet.id}
                type="button"
                className={`dock-planet-btn ${selectedPlanet?.id === planet.id ? "is-active" : ""}`}
                onClick={() => onSelectPlanet(planet.id)}
                aria-pressed={selectedPlanet?.id === planet.id}
              >
                <PlanetThumb
                  id={planet.id}
                  color={planet.color}
                  size={30}
                  hasRings={planet.hasRings}
                />
                {planet.name}
              </button>
            ))}
          </div>
          <p className="dock-hint">
            Drag to rotate · scroll or pinch to zoom · click a planet
          </p>
        </div>
      </div>
    </section>
  );
}

export default ExploreView;
