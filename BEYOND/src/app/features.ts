/*
  features.ts —> which parts of the site are switched on.
*/
const full = import.meta.env.VITE_FULL_SITE === "true";

export interface FeatureFlags {
  compare: boolean; // The Compare page and every "Compare" button.
  grandTour: boolean; // The guided Grand Tour on Explore.
}

export const FEATURES: FeatureFlags = {
  compare: full,
  grandTour: full,
};
