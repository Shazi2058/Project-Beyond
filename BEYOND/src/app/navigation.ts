import { FEATURES, type FeatureFlags } from "./features";

export interface NavigationItem {
  label: string;
  path: string;
  feature?: keyof FeatureFlags; // Only shown when this feature is switched on.
}

export const navigationItems: NavigationItem[] = [
  { label: "Explore", path: "/" },
  { label: "Discoveries", path: "/discoveries" },
  { label: "Planets", path: "/planets" },
  { label: "Compare", path: "/compare", feature: "compare" },
  { label: "My Universe", path: "/collection" },
  { label: "Profile", path: "/profile" },
];

// The items that are switched on in this build.
export const visibleNavigationItems: NavigationItem[] = navigationItems.filter(
  (item) => !item.feature || FEATURES[item.feature],
);
