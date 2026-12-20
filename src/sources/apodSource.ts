import { getJson, stripHtml } from "./http";
import { config } from "../config";

// NASA Science's public APOD JSON feed supports browser requests and needs no API key.
// When VITE_NASA_API_KEY is set in .env, the official api.nasa.gov APOD service is tried first.
const APOD_FEED_URL =
  "https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1";

export interface Apod {
  id: string;
  title: string;
  explanation: string;
  date: string;
  url: string;
  hdUrl: string;
  mediaType: "image" | "video";
  credit: string;
  source: string;
  isFallback: boolean;
}

interface ApodFeedItem {
  date?: unknown;
  title?: unknown;
  media_type?: unknown;
  explanation?: unknown;
  credit?: unknown;
  copyright?: unknown;
  hdurl?: unknown;
  basic_html?: unknown;
  thumbnail_url?: unknown;
}

export const FALLBACK_APOD: Apod = {
  id: "apod-2014-10-01",
  title: "The Butterfly Nebula from Hubble",
  explanation:
    "Hubble images reveal the butterfly-shaped planetary nebula NGC 6302, about 4,000 light-years away.",
  date: "2014-10-01",
  url: "https://assets.science.nasa.gov/content/dam/science/cds/apod/apod/2014/october/butterflyblue_hst_3919.jpg",
  hdUrl:
    "https://assets.science.nasa.gov/content/dam/science/cds/apod/apod/2014/october/butterflyblue_hst_3919.jpg?w=3919&h=3745&fit=clip&crop=faces%2Cfocalpoint",
  mediaType: "image",
  credit: "NASA, ESA, Hubble SM4 ERO Team; reprocessing: Francesco Antonucci",
  source: "NASA APOD archive",
  isFallback: true,
};

export class ApodFetchError extends Error {
  readonly fallback = FALLBACK_APOD;

  constructor(message: string) {
    super(message);
    this.name = "ApodFetchError";
  }
}

function isRecord(value: unknown): value is ApodFeedItem {
  return typeof value === "object" && value !== null;
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}
function getImageFromHtml(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const match = value.match(/<img\b[^>]*\bsrc=["']([^"']+)["']/i);
  return match?.[1]?.replace(/&amp;/gi, "&");
}

function getImageUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

function normalizeApod(item: ApodFeedItem): Apod {
  if (
    !isValidDate(item.date) ||
    typeof item.title !== "string" ||
    !item.title.trim() ||
    typeof item.explanation !== "string" ||
    !item.explanation.trim()
  ) {
    throw new Error("NASA APOD feed returned incomplete data.");
  }

  const isVideo = item.media_type === "video";
  if (item.media_type !== "image" && !isVideo) {
    throw new Error(`Unsupported APOD media type: ${String(item.media_type)}.`);
  }

  const imageUrl = getImageUrl(
    isVideo
      ? (item.thumbnail_url ?? getImageFromHtml(item.basic_html))
      : (getImageFromHtml(item.basic_html) ?? item.hdurl),
  );
  const hdUrl = getImageUrl(item.hdurl) ?? imageUrl;
  if (!imageUrl) {
    throw new Error(
      isVideo
        ? "Today's APOD is a video without a usable thumbnail."
        : "NASA APOD feed did not provide a usable image URL.",
    );
  }

  const credit = stripHtml(
    typeof item.credit === "string" && item.credit.trim()
      ? item.credit
      : typeof item.copyright === "string"
        ? item.copyright
        : "NASA",
  );
  const explanation = stripHtml(item.explanation).replace(
    /^Explanation:\s*/i,
    "",
  );

  return {
    id: `apod-${item.date}`,
    title: item.title.trim(),
    explanation,
    date: item.date,
    url: imageUrl,
    hdUrl: hdUrl ?? imageUrl,
    mediaType: isVideo ? "video" : "image",
    credit: credit || "NASA",
    source: "NASA APOD",
    isFallback: false,
  };
}

// The official APOD API (needs the key from .env). Its fields are close to the feed's, so the same checks are used.
async function fetchApodFromApi(key: string): Promise<Apod> {
  const url = `https://api.nasa.gov/planetary/apod?thumbs=true&api_key=${encodeURIComponent(key)}`;
  const item = await getJson<unknown>(url);
  if (!isRecord(item)) throw new Error("NASA APOD API returned no data.");
  const raw = item as ApodFeedItem & { url?: unknown };
  // Give the API's "url" to the shared normaliser as the image address.
  return normalizeApod({
    ...raw,
    basic_html:
      typeof raw.url === "string" && raw.media_type === "image"
        ? `<img src="${raw.url}">`
        : raw.basic_html,
  });
}

export async function fetchApod(): Promise<Apod> {
  if (config.nasaApiKey) {
    try {
      return await fetchApodFromApi(config.nasaApiKey);
    } catch {
      // Wrong key, rate limit or network problem: fall back to the key-free feed below.
    }
  }
  try {
    const response = await getJson<unknown>(APOD_FEED_URL);
    const item = Array.isArray(response) ? response[0] : response;
    if (!isRecord(item)) {
      throw new Error("NASA APOD feed returned no entries.");
    }

    return normalizeApod(item);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "NASA APOD request failed.";
    throw new ApodFetchError(message);
  }
}
