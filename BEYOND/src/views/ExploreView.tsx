// src/views/ExploreView.tsx
import React, { Suspense } from "react";
import {
  DiscoveryItem,
  PlanetItem,
  TemperatureUnit,
  TourCardModel,
  ViewMode,
} from "../types/ui";
import { PlanetInfoPanel } from "../components/PlanetInfoPanel";
import { TourCard } from "../components/TourCard";
import { LoadingState } from "../components/States";
import { SceneBoundary } from "../components/SceneBoundary";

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
  showIntro: boolean;
  apod?: DiscoveryItem | null;
  tour: TourCardModel | null;
  SpaceSceneComponent?: React.ComponentType<SpaceSceneProps>;
  onStartExploring: () => void;
  onSelectPlanet: (planetId: string | null) => void;
  onChangeViewMode: (mode: ViewMode) => void;
  onResetView: () => void;
  onStartTour?: () => void;
  onNextTour: () => void;
  onPrevTour: () => void;
  onExitTour: () => void;
  onOpenPlanetDetail: (planetId: string) => void;
  onComparePlanet?: (planetId: string) => void;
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
  showIntro,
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
  // Simple planet buttons: used when there is no 3D scene or when it cannot start (no WebGL).
  const fallbackScene = (
    <div
      className="solar-canvas-fallback"
      role="region"
      aria-label="Solar system planets"
    >
      <p className="fallback-label">Solar system</p>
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
  );

  return (
    <section
      className="page explore-view"
      aria-label="Solar System Exploration"
    >
      <div className="explore-controls-bar">
        <div className="segmented-control" role="group" aria-label="View mode">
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

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onResetView}
        >
          Reset view
        </button>
        {onStartTour && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onStartTour}
          >
            Grand Tour
          </button>
        )}

        <p className="mode-caption">
          {viewMode === "visual"
            ? "Visual mode: sizes and distances are adjusted so every planet is easy to see and navigate. Not to scale."
            : "Scale mode: relative sizes adjusted for scientific comparison."}
        </p>
      </div>

      <div className="explore-canvas-wrap">
        {SpaceSceneComponent ? (
          <SceneBoundary fallback={fallbackScene}>
            <Suspense
              fallback={<LoadingState label="Loading the solar system..." />}
            >
              <SpaceSceneComponent
                planets={planets}
                selectedId={selectedPlanet?.id ?? null}
                cameraNonce={cameraNonce}
                viewMode={viewMode}
                onSelectPlanet={onSelectPlanet}
              />
            </Suspense>
          </SceneBoundary>
        ) : (
          fallbackScene
        )}

        {showIntro && (
          <div className="intro-hero-overlay">
            <p className="intro-kicker">AN IMMERSIVE UNIVERSE EXPLORER</p>
            <h1 className="intro-title">BEYOND</h1>
            <p className="intro-subtitle">Your universe is waiting.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onStartExploring}
            >
              Start exploring →
            </button>

            {apod && onOpenDiscovery && (
              <div className="intro-apod-box">
                <span className="apod-kicker">DISCOVERY OF THE DAY</span>
                <strong>{apod.title}</strong>
                {apod.credit && <small>{apod.credit}</small>}
                <button
                  type="button"
                  className="btn btn-link"
                  onClick={() => onOpenDiscovery(apod)}
                >
                  Inspect
                </button>
              </div>
            )}
          </div>
        )}

        <TourCard
          tour={tour}
          onNext={onNextTour}
          onPrevious={onPrevTour}
          onExit={onExitTour}
          onOpenPlanet={onOpenPlanetDetail}
        />

        <PlanetInfoPanel
          planet={selectedPlanet}
          image={selectedPlanetImage}
          saved={isSelectedPlanetSaved}
          unit={temperatureUnit}
          onClose={() => onSelectPlanet(null)}
          onOpen={onOpenPlanetDetail}
          onCompare={onComparePlanet}
          onSave={onToggleSavePlanet}
        />
      </div>

      <div className="planet-dock" aria-label="Select a planet">
        <p className="dock-hint">
          Drag to rotate · scroll or pinch to zoom · click a planet
        </p>
        <div className="dock-buttons">
          {planets.map((planet) => (
            <button
              key={planet.id}
              type="button"
              className={`dock-planet-btn ${selectedPlanet?.id === planet.id ? "is-active" : ""}`}
              onClick={() => onSelectPlanet(planet.id)}
            >
              {planet.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExploreView;
