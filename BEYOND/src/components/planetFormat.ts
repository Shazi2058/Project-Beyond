import type { PlanetItem, TemperatureUnit } from "../types/ui";

const dash = "—";

export function formatDiameter(p: PlanetItem): string {
  return p.diameterKm ? `${p.diameterKm.toLocaleString("en-US")} km` : dash;
}
export function formatDistance(p: PlanetItem): string {
  return typeof p.distanceAU === "number" ? `${p.distanceAU} AU` : dash;
}
export function formatOrbit(p: PlanetItem): string {
  const d = p.orbitalPeriodDays;
  if (typeof d !== "number") return dash;
  return d >= 700
    ? `${(d / 365.25).toFixed(1)} Earth years`
    : `${d.toLocaleString("en-US")} Earth days`;
}
export function formatRotation(p: PlanetItem): string {
  const h = p.rotationHours;
  if (typeof h !== "number") return dash;
  const abs = Math.abs(h);
  const text =
    abs >= 48 ? `${(abs / 24).toFixed(1)} Earth days` : `${abs} hours`;
  return h < 0 ? `${text} (retrograde)` : text;
}
export function formatTemperature(
  p: PlanetItem,
  unit: TemperatureUnit,
): string {
  if (typeof p.meanTempC !== "number") return dash;
  const v = unit === "F" ? Math.round((p.meanTempC * 9) / 5 + 32) : p.meanTempC;
  return `${v.toString().replace("-", "−")} °${unit}`;
}
export function formatMoons(p: PlanetItem): string {
  return typeof p.moons === "number" ? String(p.moons) : dash;
}

// "Saturn 9.5×" style note for comparing two numbers; null when they are about equal.
export function formatRatioNote(
  leftName: string,
  leftVal: number,
  rightName: string,
  rightVal: number,
): string | null {
  if (leftVal <= 0 || rightVal <= 0) return null;
  const ratio = Math.max(leftVal, rightVal) / Math.min(leftVal, rightVal);
  if (ratio < 1.05) return null;
  const leader = rightVal >= leftVal ? rightName : leftName;
  return `${leader} ${ratio.toFixed(1)}×`;
}
