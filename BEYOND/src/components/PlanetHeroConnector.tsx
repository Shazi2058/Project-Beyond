/*
  PlanetHeroConnector.tsx — shows Hussein's rotating 3D planet on the planet detail page.
*/
import React from "react";
import PlanetHero from "./PlanetHero";
import type { Planet as ScenePlanet } from "../data/scenePlanets";
import type { PlanetItem } from "../types/ui";
import { useReducedMotion } from "../app/useReducedMotion";

export interface PlanetHeroConnectorProps {
  planet: PlanetItem;
}

export function PlanetHeroConnector({ planet }: PlanetHeroConnectorProps) {
  const reducedMotion = useReducedMotion();
  return (
    <PlanetHero
      planet={planet as unknown as ScenePlanet}
      reducedMotion={reducedMotion}
    />
  );
}

export default PlanetHeroConnector;
