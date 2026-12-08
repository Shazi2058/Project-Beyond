// NASA Astronomy Picture of the Day (APOD).
// Endpoint: https://api.nasa.gov/planetary/apod
// Key: set VITE_NASA_API_KEY in .env (never commit it). Without it, DEMO_KEY is used.

import { getJson } from "./http";

export interface Apod {
  id: string;
  title: string;
  explanation: string;
  date: string;
  url: string;
  hdUrl: string;
  mediaType: string;
  credit: string;
  source: string;
  isFallback?: boolean;
}

// Used by the app when fetchApod() fails.
// TODO: fill in url, hdUrl and credit with a verified NASA image.
export const FALLBACK_APOD: Apod = {
  id: "apod-fallback",
  title: "Featured astronomy image",
  explanation: "Today's astronomy image could not be loaded.",
  date: "",
  url: "",
  hdUrl: "",
  mediaType: "image",
  credit: "",
  source: "Featured NASA image",
  isFallback: true,
};

export function fetchApod(): Promise<Apod> {
  let apiKey = "DEMO_KEY";
  const env = (import.meta as any).env;
  if (env && env.VITE_NASA_API_KEY) {
    apiKey = env.VITE_NASA_API_KEY;
  }

  const url =
    "https://api.nasa.gov/planetary/apod?thumbs=true&api_key=" +
    encodeURIComponent(apiKey);

  function apodACB(data: any): Apod {
    if (!data || !data.title || !data.date || !data.url) {
      throw new Error("APOD response is missing data.");
    }

    // Video: use its thumbnail as the image, or give up if there is none
    let imageUrl = data.url;
    if (data.media_type !== "image") {
      if (!data.thumbnail_url) {
        throw new Error("Today's APOD is a video without a thumbnail.");
      }
      imageUrl = data.thumbnail_url;
    }

    let hdUrl = imageUrl;
    if (data.media_type === "image" && data.hdurl) {
      hdUrl = data.hdurl;
    }

    let credit = "NASA";
    if (data.copyright) {
      credit = data.copyright.replace(/\s+/g, " ").trim();
    }

    return {
      id: "apod-" + data.date,
      title: data.title,
      explanation: data.explanation,
      date: data.date,
      url: imageUrl,
      hdUrl: hdUrl,
      mediaType: data.media_type,
      credit: credit,
      source: "NASA APOD",
    };
  }

  return getJson(url).then(apodACB);
}
