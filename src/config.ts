/*
  config.ts — the one place that reads the ".env" file.
  Copy ".env.example" to ".env" and fill in your own keys. ".env" is git-ignored, so keys never reach GitHub.
  (Vite puts VITE_ values into the browser bundle, so they are hidden from the repository, not from site visitors.)
*/
const env = import.meta.env;

const PLACEHOLDER = /^(your_|changeme|replace|xxx|$)/i;

// A value counts as "set" only when it is not empty and not the placeholder text from .env.example.
function read(value: string | undefined): string | undefined {
  const text = value?.trim();
  return text && !PLACEHOLDER.test(text) ? text : undefined;
}

export const config = {
  // Your NASA API key (https://api.nasa.gov). Without it the app uses NASA's key free public feeds.
  nasaApiKey: read(env.VITE_NASA_API_KEY),
};

export default config;
