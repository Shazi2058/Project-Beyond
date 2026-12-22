/*
  tour.ts — the Grand Tour stops: the Explore page (intro), one stop per planet,
  then the other four pages of the site (Planets, Discoveries, My Universe, Profile).
  Planet text is built from the catalogue so it always matches the planet pages.
  planetId null = show the whole solar system. A stop with a path takes the visitor to that page (no path = Explore).
*/
import { PLANETS } from "./catalogue";

export interface TourStopData {
  planetId: string | null;
  title: string;
  text: string;
  path?: string; // The page this stop talks about; the tour goes there.
}

export const TOUR_STOPS: TourStopData[] = [
  {
    planetId: null,
    title: "Explore: the solar system",
    text: "This is Explore, the home of BEYOND. Eight planets orbit our Sun in 3D. Drag to look around, click a planet to open its card, and switch between Visual and Scale views. Let's visit the planets one by one, then tour the rest of the site.",
  },
  ...PLANETS.map((planet) => ({
    planetId: planet.id as string | null,
    title: planet.name,
    text: planet.description ?? "",
  })),
  {
    planetId: null,
    title: "Planets",
    text: "The Planets page lists all eight worlds with quick facts. Open any planet for full statistics, moons and NASA images, or compare two side by side.",
    path: "/planets",
  },
  {
    planetId: null,
    title: "Discoveries",
    text: "Discoveries brings NASA's picture of the day and the NASA image library. Search by topic, save images you like, and take the daily cosmic quiz.",
    path: "/discoveries",
  },
  {
    planetId: null,
    title: "My Universe",
    text: "My Universe is your personal collection: the planets and images you saved, with notes of your own, plus your rank and achievements.",
    path: "/collection",
  },
  {
    planetId: null,
    title: "Profile",
    text: "Your Profile holds your account name, points, history and settings such as temperature units, planet labels and motion. Sign in to keep it all across devices.",
    path: "/profile",
  },
];
