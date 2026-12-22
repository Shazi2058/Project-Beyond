import type { CanvasTexture } from "three";

export function getPlanetTexture(
  planet: string | { id?: string; color?: string },
): CanvasTexture | null;
export function getEarthCloudTexture(): CanvasTexture | null;
export function getRingTexture(seed?: string): CanvasTexture | null;
export function getGlowTexture(): CanvasTexture | null;
export function getSunTexture(): CanvasTexture | null;
