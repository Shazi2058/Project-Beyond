// Shared HTTP helpers for the NASA source modules.

export interface GetJsonOptions {
  timeoutMs?: number; // default 12 seconds
  cacheMs?: number; // default 10 minutes
  signal?: AbortSignal; // optional cancellation
}

const cache = new Map<string, { expires: number; data: any }>();

export function getJson(
  url: string,
  options: GetJsonOptions = {},
): Promise<any> {
  let timeoutMs = 12000;
  if (options.timeoutMs !== undefined) {
    timeoutMs = options.timeoutMs;
  }

  let cacheMs = 10 * 60 * 1000;
  if (options.cacheMs !== undefined) {
    cacheMs = options.cacheMs;
  }

  // Return cached answer if it is still fresh
  const hit = cache.get(url);
  if (hit && hit.expires > Date.now()) {
    return Promise.resolve(hit.data);
  }

  // Stop after the timeout, or when the caller cancels
  let signal = AbortSignal.timeout(timeoutMs);
  if (options.signal) {
    signal = AbortSignal.any([options.signal, signal]);
  }

  function responseACB(response: Response) {
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }
    return response.json();
  }

  // Only successful requests are cached
  function dataACB(data: any) {
    cache.set(url, { expires: Date.now() + cacheMs, data: data });
    return data;
  }

  function errorACB(error: Error) {
    if (error.name === "TimeoutError") {
      throw new Error("Request timed out.");
    }
    if (error.name === "AbortError") {
      throw new Error("Request was cancelled.");
    }
    if (error.message.startsWith("Request failed")) {
      throw error;
    }
    throw new Error("Network error.");
  }

  return fetch(url, { signal: signal })
    .then(responseACB)
    .then(dataACB)
    .catch(errorACB);
}

export function stripHtml(html: string = ""): string {
  return html.replace(/<[^>]*>/g, "");
}
