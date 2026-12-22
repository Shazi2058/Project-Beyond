// Shared HTTP helpers for the NASA source modules.

export interface GetJsonOptions {
  timeoutMs?: number;
  cacheMs?: number;
  signal?: AbortSignal;
}

const cache = new Map<string, { expires: number; data: unknown }>();

export function clearJsonCache(): void {
  cache.clear();
}

function validateUrl(url: string): void {
  if (!url || typeof url !== "string") {
    throw new Error("A valid URL is required.");
  }

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      throw new Error("Invalid URL.");
    }
  } catch {
    throw new Error("Invalid URL.");
  }
}

function getTimeoutMs(timeoutMs: number | undefined): number {
  return typeof timeoutMs === "number" &&
    Number.isFinite(timeoutMs) &&
    timeoutMs > 0
    ? timeoutMs
    : 12000;
}

export async function getJson<T = unknown>(
  url: string,
  options: GetJsonOptions = {},
): Promise<T> {
  validateUrl(url);

  const timeoutMs = getTimeoutMs(options.timeoutMs);
  const cacheMs =
    typeof options.cacheMs === "number" &&
    Number.isFinite(options.cacheMs) &&
    options.cacheMs >= 0
      ? options.cacheMs
      : 10 * 60 * 1000;

  const cached = cache.get(url);
  if (cached && cached.expires > Date.now()) {
    return cached.data as T;
  }
  if (cached) cache.delete(url);

  const timeoutController = new AbortController();
  const timeoutId = globalThis.setTimeout(
    () => timeoutController.abort(),
    timeoutMs,
  );

  let signal = timeoutController.signal;
  let removeSignalListeners = () => {};
  if (options.signal) {
    const combinedController = new AbortController();
    const abortCombined = () => combinedController.abort();
    if (options.signal.aborted) combinedController.abort();
    options.signal.addEventListener("abort", abortCombined, { once: true });
    timeoutController.signal.addEventListener("abort", abortCombined, {
      once: true,
    });
    removeSignalListeners = () => {
      options.signal?.removeEventListener("abort", abortCombined);
      timeoutController.signal.removeEventListener("abort", abortCombined);
    };
    signal = combinedController.signal;
  }

  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(
        `Request failed with status ${response.status}${response.statusText ? ` ${response.statusText}` : ""}.`,
      );
    }

    let data: T;
    try {
      data = (await response.json()) as T;
    } catch {
      throw new Error("Invalid JSON response.");
    }

    if (cacheMs > 0) {
      cache.set(url, { expires: Date.now() + cacheMs, data });
    }
    return data;
  } catch (error) {
    if (options.signal?.aborted) {
      throw new Error("Request was cancelled.");
    }
    if (timeoutController.signal.aborted) {
      throw new Error("Request timed out.");
    }
    if (error instanceof Error) {
      if (
        error.message.startsWith("Request failed") ||
        error.message === "Invalid JSON response."
      ) {
        throw error;
      }
      if (error.name === "AbortError") {
        throw new Error("Request was cancelled.");
      }
    }
    throw new Error("Network error.");
  } finally {
    globalThis.clearTimeout(timeoutId);
    removeSignalListeners();
  }
}

export async function getText(
  url: string,
  options: GetJsonOptions = {},
): Promise<string> {
  validateUrl(url);

  const timeoutMs = getTimeoutMs(options.timeoutMs);
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), timeoutMs);

  let signal = controller.signal;
  let removeSignalListeners = () => {};
  if (options.signal) {
    const combinedController = new AbortController();
    const abortCombined = () => combinedController.abort();
    if (options.signal.aborted) combinedController.abort();
    options.signal.addEventListener("abort", abortCombined, { once: true });
    controller.signal.addEventListener("abort", abortCombined, { once: true });
    removeSignalListeners = () => {
      options.signal?.removeEventListener("abort", abortCombined);
      controller.signal.removeEventListener("abort", abortCombined);
    };
    signal = combinedController.signal;
  }

  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(
        `Request failed with status ${response.status}${response.statusText ? ` ${response.statusText}` : ""}.`,
      );
    }
    return await response.text();
  } catch (error) {
    if (options.signal?.aborted) {
      throw new Error("Request was cancelled.");
    }
    if (controller.signal.aborted) {
      throw new Error("Request timed out.");
    }
    if (error instanceof Error) {
      if (error.message.startsWith("Request failed")) throw error;
      if (error.name === "AbortError") {
        throw new Error("Request was cancelled.");
      }
    }
    throw new Error("Network error.");
  } finally {
    globalThis.clearTimeout(timeoutId);
    removeSignalListeners();
  }
}

export function stripHtml(html: string = ""): string {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&#(\d+);/g, (entity, decimal: string) => {
      const codePoint = Number(decimal);
      return Number.isInteger(codePoint) &&
        codePoint >= 0 &&
        codePoint <= 0x10ffff
        ? String.fromCodePoint(codePoint)
        : entity;
    })
    .replace(/&#x([0-9a-f]+);/gi, (entity, hex: string) => {
      const codePoint = Number.parseInt(hex, 16);
      return Number.isInteger(codePoint) &&
        codePoint >= 0 &&
        codePoint <= 0x10ffff
        ? String.fromCodePoint(codePoint)
        : entity;
    })
    .replace(/&ndash;/gi, "–")
    .replace(/&mdash;/gi, "—")
    .replace(/&rsquo;/gi, "’")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&rdquo;/gi, "”")
    .replace(/&ldquo;/gi, "“")
    .replace(/\s+/g, " ")
    .trim();
}
