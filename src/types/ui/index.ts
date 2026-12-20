/*
  types/ui — the types the views use. They are the model's own types (model/types.ts), re-exported
  here so views never import from the model folder directly. Change the data shape in ONE place (model/types.ts).
*/
import type {
  Planet,
  NasaImage,
  Preferences,
  ProgressView,
} from "../../model/types";

export type {
  RequestStatus,
  CollectionItem,
  ObjectType,
} from "../../model/types";

export type ViewMode = "visual" | "scale";
export type TemperatureUnit = Preferences["temperatureUnit"];
export type ModelPreferences = Preferences;
export type ProgressViewData = ProgressView;
export type PlanetItem = Planet;

// A NASA image or the picture of the day, as the views show it.
export interface DiscoveryItem extends NasaImage {
  category?: string; // Optional label such as "nebulae".
}

// What the tour card shows.
export interface TourCardModel {
  step: number; // 0-based current stop.
  total: number; // Number of stops.
  title: string;
  description: string;
  planetId?: string | null;
}
