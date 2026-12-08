/*
  tour.ts — the Grand Tour stops (one intro stop, then one stop per planet).
  Built from the catalogue so the text always matches the planet pages.
  planetId null = show the whole solar system.
*/
import { PLANETS } from "./catalogue";

export interface TourStopData {
  planetId: string | null;
  title: string;
  text: string;
}

export const TOUR_STOPS: TourStopData[] = [
  {
    planetId: null,
    title: "Welcome to the Solar System",
    text: "Eight planets orbit our Sun. Let's visit them one by one.",
  },
  ...PLANETS.map((planet) => ({
    planetId: planet.id as string | null,
    title: planet.name,
    text: planet.description ?? "",
  })),
];
