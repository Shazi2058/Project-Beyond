// src/presenters/ExplorePresenter.tsx
import React from "react";
import { ExploreView, SpaceSceneProps } from "../views/ExploreView";
import { AppUiState, PresenterActions, TourCardModel } from "../types/ui";

export interface ExplorePresenterProps {
  state: AppUiState;
  actions: PresenterActions;
  onNavigate: (path: string) => void;
  SpaceSceneComponent?: React.ComponentType<SpaceSceneProps>;
  cameraNonce?: number;
}

export function ExplorePresenter({
  state,
  actions,
  onNavigate,
  SpaceSceneComponent,
  cameraNonce,
}: ExplorePresenterProps) {
  const selectedPlanet =
    state.planets.find((p) => p.id === state.selectedPlanetId) ?? null;

  const selectedPlanetImage = selectedPlanet
    ? (state.planetImages[selectedPlanet.id]?.items?.[0] ?? null)
    : null;

  const isSelectedPlanetSaved = selectedPlanet
    ? Boolean(state.savedItems[`planet-${selectedPlanet.id}`])
    : false;

  const stop = state.tourStops[state.tour.step];
  const tour: TourCardModel | null = state.tour.active
    ? {
        step: state.tour.step,
        total: Math.max(state.tourStops.length, 1),
        title:
          stop?.title ?? selectedPlanet?.name ?? `Stop ${state.tour.step + 1}`,
        description:
          stop?.description ??
          selectedPlanet?.description ??
          "Guided tour through the solar system.",
        planetId: stop?.planetId ?? selectedPlanet?.id ?? null,
        planetName: selectedPlanet?.name,
      }
    : null;

  const handleSelectPlanet = (planetId: string | null) => {
    actions.markIntroSeen?.(true);
    actions.visitPlanet(planetId);
    if (planetId) {
      actions.loadPlanetImages(planetId);
    }
  };

  const handleStartExploring = () => {
    actions.markIntroSeen?.(true);
    if (!state.selectedPlanetId && state.planets[0]) {
      handleSelectPlanet(state.planets[0].id);
    }
  };

  const handleCompareFromPanel = (planetId: string) => {
    const secondId =
      state.comparisonIds.find((id) => id !== planetId) ??
      state.planets.find((p) => p.id !== planetId)?.id ??
      planetId;
    actions.comparePlanets(planetId, secondId);
    onNavigate("/compare");
  };

  return (
    <ExploreView
      planets={state.planets}
      selectedPlanet={selectedPlanet}
      selectedPlanetImage={selectedPlanetImage}
      isSelectedPlanetSaved={isSelectedPlanetSaved}
      viewMode={state.viewMode}
      cameraNonce={cameraNonce}
      temperatureUnit={state.preferences.temperatureUnit}
      showIntro={!state.introSeen && !selectedPlanet && !state.tour.active}
      apod={state.apod.data}
      tour={tour}
      SpaceSceneComponent={SpaceSceneComponent}
      onStartExploring={handleStartExploring}
      onSelectPlanet={handleSelectPlanet}
      onChangeViewMode={actions.setViewMode}
      onResetView={actions.resetView}
      onStartTour={
        state.features.grandTour ? actions.startGrandTour : undefined
      }
      onNextTour={actions.nextTourStop}
      onPrevTour={actions.previousTourStop}
      onExitTour={actions.leaveGrandTour}
      onOpenPlanetDetail={(planetId) => onNavigate(`/planets/${planetId}`)}
      onComparePlanet={
        state.features.compare ? handleCompareFromPanel : undefined
      }
      onToggleSavePlanet={actions.togglePlanet}
      onOpenDiscovery={actions.openViewer}
    />
  );
}

export default ExplorePresenter;
