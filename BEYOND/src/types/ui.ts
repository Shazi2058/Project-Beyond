import type { FeatureFlags } from "../app/features";
import type {
  CollectionItem,
  NasaImage,
  Preferences,
  ProgressView,
  RequestStatus as ModelRequestStatus,
} from "../model/types";

// One source of truth: the shared types come from the model (Abbasi) so views and store cannot drift apart.
export type RequestStatus = ModelRequestStatus;

export type ViewMode = "visual" | "scale";

export type TemperatureUnit = "C" | "F";

export type SavedObjectType = "planet" | "image";

export interface PlanetItem {
  id: string;
  name: string;
  type?: string;
  description?: string;
  imageUrl?: string;
  diameterKm?: number;
  distanceAU?: number;
  orbitalPeriodDays?: number;
  rotationHours?: number;
  meanTempC?: number;
  gravityMs2?: number;
  moons?: number;
  moonsNote?: string;
  facts?: string[];
}

export interface DiscoveryItem {
  id: string;
  title: string;
  description?: string;
  explanation?: string;
  imageUrl?: string;
  credit?: string;
  date?: string;
  category?: string;
  hdUrl?: string;
  source?: string;
  isFallback?: boolean;
  mediaType?: "image" | "video";
}

export type SavedItemEntry = CollectionItem;

export interface AchievementItem {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  unlocked: boolean;
}

export interface TourState {
  active: boolean;
  step: number;
}

export interface TourStopInfo {
  planetId: string | null;
  title: string;
  description: string;
}

export interface TourCardModel {
  step: number;
  total: number;
  title: string;
  description: string;
  planetId: string | null;
  planetName?: string;
}

export interface ExplorerProgress {
  points: number;
  comparisons: string[][];
  searches: string[];
  explored: string[];
}

export interface ProgressSummary {
  level: string;
  points: number;
  achievements: AchievementItem[];
}

export type ProgressViewData = ProgressView;

export type ModelPreferences = Preferences;

export type ModelCollectionItem = CollectionItem;

export type ModelNasaImage = NasaImage;

export interface MediaCollectionState {
  status: RequestStatus;
  items: DiscoveryItem[];
  results: DiscoveryItem[];
  data: DiscoveryItem | null;
  error: string | null;
}

export interface AppUiState {
  planets: PlanetItem[];
  selectedPlanetId: string | null;
  visitedPlanetIds: string[];
  comparisonIds: string[];
  savedItems: Record<string, SavedItemEntry>;
  progress?: ExplorerProgress;
  preferences: Preferences;
  viewMode: ViewMode;
  introSeen: boolean;
  tour: TourState;
  apod: MediaCollectionState;
  search: MediaCollectionState;
  planetImages: Record<string, MediaCollectionState>;
  tourStops: TourStopInfo[];
  features: FeatureFlags;
}

export interface PresenterActions {
  visitPlanet: (planetId: string | null) => void;
  loadPlanetImages: (planetId: string) => void;
  togglePlanet: (planet: PlanetItem) => void;
  toggleImage: (item: DiscoveryItem) => void;
  updateSavedNote: (savedId: string, note: string) => void;
  removeSavedItem: (savedId: string) => void;
  comparePlanets: (firstId: string, secondId: string) => void;
  swapComparison: () => void;
  setViewMode: (mode: ViewMode) => void;
  resetView: () => void;
  markIntroSeen?: (seen: boolean) => void;
  startGrandTour: () => void;
  nextTourStop: () => void;
  previousTourStop: () => void;
  leaveGrandTour: () => void;
  openViewer: (item: DiscoveryItem) => void;
  loadApod: () => void;
  loadMoreImages: () => void;
  loadStarterImages: () => void;
  searchImages: (query: string, filter?: string) => void;
  changePreferences: (changes: Partial<Preferences>) => void;
}
