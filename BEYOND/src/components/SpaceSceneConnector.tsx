/*
  SpaceSceneConnector.tsx — plugs Hussein's 3D SpaceScene into the app.
  The Explore view hands over its simple props; this adapts them to the scene's props
  (names, reduced motion, labels, intro camera) using the store's preferences.
*/
import React from "react";
import SpaceScene from "./SpaceScene";
import type { Planet as ScenePlanet } from "../data/scenePlanets";
import type { SpaceSceneProps } from "../views/ExploreView";
import { useAppSelector } from "../model/hooks";
import { selectIntroSeen, selectPreferences } from "../model/selectors";
import { useReducedMotion } from "../app/useReducedMotion";

export function SpaceSceneConnector({
  planets,
  selectedId,
  cameraNonce = 0,
  viewMode,
  onSelectPlanet,
}: SpaceSceneProps) {
  const showLabels = useAppSelector(selectPreferences).showLabels;
  const introSeen = useAppSelector(selectIntroSeen);
  const reducedMotion = useReducedMotion();

  return (
    <SpaceScene
      planets={planets as unknown as ScenePlanet[]}
      selectedId={selectedId}
      // The Sun is only focused by the camera; it is not a planet page, so it clears the selection.
      onSelect={(id) => onSelectPlanet(id === "sun" ? null : id)}
      showLabels={showLabels}
      viewMode={viewMode}
      reducedMotion={reducedMotion}
      intro={!introSeen && !selectedId}
      nonce={cameraNonce}
    />
  );
}

export default SpaceSceneConnector;
