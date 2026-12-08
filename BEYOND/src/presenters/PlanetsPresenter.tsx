// src/presenters/PlanetsPresenter.tsx
import React from "react";
import { PlanetsView } from "../views/PlanetsView";
import { AppUiState, PresenterActions } from "../types/ui";

export interface PlanetsPresenterProps {
  state: AppUiState;
  actions: PresenterActions;
  onNavigate: (path: string) => void;
}

export function PlanetsPresenter({
  state,
  actions,
  onNavigate,
}: PlanetsPresenterProps) {
  const savedPlanetIds = new Set<string>();
  Object.values(state.savedItems).forEach((entry) => {
    if (entry.objectType === "planet") {
      savedPlanetIds.add(entry.objectId);
    }
  });

  return (
    <PlanetsView
      planets={state.planets}
      savedPlanetIds={savedPlanetIds}
      onOpenPlanet={(planetId) => onNavigate(`/planets/${planetId}`)}
      onToggleSave={actions.togglePlanet}
      onComparePlanets={
        state.features.compare ? () => onNavigate("/compare") : undefined
      }
    />
  );
}

export default PlanetsPresenter;
