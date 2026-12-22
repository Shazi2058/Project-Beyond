/*
  mappers.ts — tiny pure helpers that turn model data into what the views show.
  No store access here, so they are easy to test.
*/
import type { ApodData } from "../types/modeltypes";
import type { DiscoveryItem } from "../types/ui";

// The picture of the day as a normal discovery item (it needs an id so it can be saved and opened).
export function apodToDiscovery(apod: ApodData): DiscoveryItem {
  return {
    id: `apod-${apod.date ?? apod.title}`,
    title: apod.title,
    imageUrl: apod.imageUrl,
    hdUrl: apod.hdUrl,
    description: apod.explanation,
    credit: apod.credit,
    date: apod.date,
    source: "NASA APOD",
    category: "Discovery of the day",
  };
}
