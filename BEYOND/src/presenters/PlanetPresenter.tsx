import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { PlanetView } from "../views/PlanetView";
import { AppUiState, PlanetItem, PresenterActions } from "../types/ui";

export interface PlanetPresenterProps {
  state: AppUiState;
  actions: PresenterActions;
  onNavigate: (path: string) => void;
  HeroComponent?: React.ComponentType<{ planet: PlanetItem }>;
}

export function PlanetPresenter({
  state,
  actions,
  onNavigate,
  HeroComponent,
}: PlanetPresenterProps) {
  const { planetId } = useParams();
  const planet = state.planets.find((item) => item.id === planetId) ?? null;
  const planetKey = planet?.id ?? null;

  useEffect(() => {
    if (!planetKey) return;
    actions.visitPlanet(planetKey);
    actions.loadPlanetImages(planetKey);
  }, [planetKey, actions]);

  const saved = planet
    ? Boolean(state.savedItems[`planet-${planet.id}`])
    : false;

  return (
    <PlanetView
      planet={planet}
      images={planet ? (state.planetImages[planet.id]?.items ?? []) : []}
      saved={saved}
      temperatureUnit={state.preferences.temperatureUnit}
      onBack={() => onNavigate("/planets")}
      onToggleSave={actions.togglePlanet}
      HeroComponent={HeroComponent}
      onCompare={
        !state.features.compare
          ? undefined
          : (id) => {
              const secondId =
                state.planets.find((item) => item.id !== id)?.id ?? id;
              actions.comparePlanets(id, secondId);
              onNavigate("/compare");
            }
      }
      onOpenImage={actions.openViewer}
    />
  );
}

export default PlanetPresenter;
