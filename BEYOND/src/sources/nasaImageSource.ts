import { getJson, stripHtml } from "./http";

// Types
export interface NasaImage {
  id: string;
  title: string;
  description: string;
  date: string;
  imageUrl: string;
  hdUrl: string;
  credit: string;
  keywords: string[];
  source: string;
}

export interface ImageSearchResult {
  items: NasaImage[];
  total: number;
}

export interface SearchImagesOptions {
  query: string;
  filter?: string;
  page?: number;
}

// NASA API response types
interface NasaLink {
  href: string;
  render?: string;
}

interface NasaMetadata {
  nasa_id?: string;
  title?: string;
  description?: string;
  description_508?: string;
  date_created?: string;
  photographer?: string;
  secondary_creator?: string;
  keywords?: string[];
}

interface NasaItem {
  data?: NasaMetadata[];
  links?: NasaLink[];
}

interface NasaResponse {
  collection?: {
    items?: NasaItem[];
    metadata?: {
      total_hits?: number;
    };
  };
}

// Category filters
export interface ImageFilter {
  id: string;
  label: string;
  term: string;
}

export const FILTERS: ImageFilter[] = [
  {
    id: "all",
    label: "All",
    term: "",
  },
  {
    id: "planets",
    label: "Planets",
    term: "planet",
  },
  {
    id: "galaxies",
    label: "Galaxies",
    term: "galaxy",
  },
  {
    id: "nebulae",
    label: "Nebulae",
    term: "nebula",
  },
  {
    id: "stars",
    label: "Stars",
    term: "star",
  },
  {
    id: "missions",
    label: "Missions",
    term: "mission",
  },
  {
    id: "spacecraft",
    label: "Spacecraft",
    term: "spacecraft",
  },
];

// Suggested searches
export const SUGGESTED_SEARCHES: string[] = [
  "Saturn rings",
  "Pillars of Creation",
  "Andromeda",
  "Mars rover",
  "Black hole",
  "Hubble deep field",
  "Jupiter storm",
  "Aurora from space",
];

// Shared empty result
function createEmptyResult(): ImageSearchResult {
  return {
    items: [],
    total: 0,
  };
}

// Random search suggestion
export function randomTopic(): string {
  const index = Math.floor(Math.random() * SUGGESTED_SEARCHES.length);

  return SUGGESTED_SEARCHES[index];
}

// Safely read a string
function safeString(value: unknown, fallback: string = ""): string {
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }

  return fallback;
}

// Find a usable image URL
function getImageUrls(item: NasaItem): { standard: string; hd: string } {
  if (!item.links || !Array.isArray(item.links)) {
    return { standard: "", hd: "" };
  }
  const imageLinks = item.links.filter(
    (link) =>
      link.render === "image" &&
      typeof link.href === "string" &&
      (link.href.startsWith("https://") ||
        link.href.startsWith("http://")),
  );
  const standard =
    imageLinks.find((link) => /~(thumb|small|medium)\./i.test(link.href))
      ?.href ??
    imageLinks[0]?.href ??
    "";
  const hd =
    imageLinks.find((link) => /~(orig|large)\./i.test(link.href))?.href ??
    standard;
  return { standard, hd };
}

// Normalise NASA metadata
function normalizeImage(item: NasaItem): NasaImage | null {
  if (!item.data || item.data.length === 0) {
    return null;
  }

  const metadata = item.data[0];
  const imageUrls = getImageUrls(item);
  const imageUrl = imageUrls.standard;

  if (!imageUrl) {
    return null;
  }

  const title = safeString(metadata.title, "Untitled NASA image");

  const description = stripHtml(
    safeString(
      metadata.description,
    safeString(metadata.description_508, "No description available."),
    ),
  );

  const photographer = safeString(metadata.photographer);
  const secondaryCreator = safeString(metadata.secondary_creator);

  let credit = "NASA Image Library";

  if (photographer) {
    credit = photographer + " · NASA";
  } else if (secondaryCreator) {
    credit = secondaryCreator + " · NASA";
  }

  let keywords: string[] = [];

  if (metadata.keywords && Array.isArray(metadata.keywords)) {
    keywords = metadata.keywords.filter(function cb(keyword: string): boolean {
      return typeof keyword === "string";
    });
  }

  return {
    id: safeString(metadata.nasa_id, imageUrl),
    title: title,
    description: description,
    date: safeString(metadata.date_created).slice(0, 10),
    imageUrl: imageUrl,
    hdUrl: imageUrls.hd,
    credit: credit,
    keywords: keywords,
    source: "NASA Image Library",
  };
}

// Get the selected category
function getFilterTerm(filter: string): string {
  const selectedFilter = FILTERS.find(function cb(item: ImageFilter): boolean {
    return item.id === filter;
  });

  if (!selectedFilter) {
    return "";
  }

  return selectedFilter.term;
}

// Search NASA images
export async function searchImages(
  options: SearchImagesOptions,
): Promise<ImageSearchResult> {
  const emptyResult = createEmptyResult();

  let query = safeString(options.query);

  // Validate page number
  let page = 1;

  if (
    typeof options.page === "number" &&
    Number.isInteger(options.page) &&
    options.page > 0
  ) {
    page = options.page;
  }

  // Default filter
  let filter = "all";

  if (options.filter) {
    filter = options.filter;
  }

  const filterTerm = getFilterTerm(filter);

  // Category filters must work even when the search box is empty.
  if (!query && filterTerm) {
    query = filterTerm;
  }

  if (!query) {
    return emptyResult;
  }

  // Build final search query
  let finalQuery = query;

  if (
    filterTerm &&
    query.toLowerCase() !== filterTerm.toLowerCase() &&
    !query.toLowerCase().includes(filterTerm.toLowerCase())
  ) {
    finalQuery = query + " " + filterTerm;
  }

  // Construct NASA API URL
  const params = new URLSearchParams();

  params.set("q", finalQuery);
  params.set("media_type", "image");
  params.set("page", String(page));

  const url = "https://images-api.nasa.gov/search?" + params.toString();

  try {
    // Fetch NASA API data
    const response = await getJson<NasaResponse>(url);

    if (!response.collection) {
      return emptyResult;
    }

    const collection = response.collection;

    if (!collection.items || !Array.isArray(collection.items)) {
      return emptyResult;
    }

    const items: NasaImage[] = collection.items
      .map(function cb(item: NasaItem): NasaImage | null {
        return normalizeImage(item);
      })
      .filter(function cb(item: NasaImage | null): item is NasaImage {
        if (!item) {
          return false;
        }

        return true;
      });

    const uniqueItems: NasaImage[] = [];
    const seenIds = new Set<string>();
    for (const item of items) {
      if (!seenIds.has(item.id)) {
        seenIds.add(item.id);
        uniqueItems.push(item);
      }
    }

    let total = 0;

    if (
      collection.metadata &&
      typeof collection.metadata.total_hits === "number"
    ) {
      total = collection.metadata.total_hits;
    }

    return {
      items: uniqueItems,
      total: total,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("NASA image search failed.");
  }
}
