/*
  catalogue.ts — builds the planet list the whole app uses.
  Facts come from Samat's data/planets.ts (NASA fact-sheet numbers, descriptions, search terms).
  The 3D look (size, orbit, speed, colour, rings) comes from Hussein's data/scenePlanets.ts.
  Both are joined by planet id, so the model, the views and the 3D scene share ONE list.
*/
import { planets as planetFacts } from "./planets";
import {
  planets as scenePlanets,
  type Planet as ScenePlanet,
} from "./scenePlanets";
import type { PlanetItem } from "../types/ui";

// A catalogue entry = facts for the pages + 3D values for the scene.
export type CataloguePlanet = PlanetItem & ScenePlanet & { searchTerm: string };

// "-65 °C" -> -65 (the pages show the number and convert to °F themselves).
function parseCelsius(text: string): number | undefined {
  const value = parseFloat(text.replace("−", "-"));
  return Number.isFinite(value) ? value : undefined;
}

function joinPlanet(
  facts: (typeof planetFacts)[number],
): CataloguePlanet | null {
  const scene = scenePlanets.find((planet) => planet.id === facts.id);
  if (!scene) return null; // No 3D values for this id: skip it rather than crash the scene.
  return {
    ...scene,
    id: facts.id,
    name: facts.name,
    type: facts.type,
    description: facts.description,
    diameterKm: facts.diameterKm,
    distanceAU: facts.distanceAU,
    orbitalPeriodDays: facts.orbitalPeriodDays,
    rotationHours: facts.rotationHours,
    meanTempC: parseCelsius(facts.temperature.value),
    gravityMs2: facts.gravity,
    moons: facts.moons,
    moonsNote: facts.moonCountNote,
    facts: facts.facts,
    searchTerm: facts.searchTerm,
  };
}

export const PLANETS: CataloguePlanet[] = planetFacts
  .map(joinPlanet)
  .filter((planet): planet is CataloguePlanet => planet !== null);
