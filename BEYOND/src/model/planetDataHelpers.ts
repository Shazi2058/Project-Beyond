import { MOONS } from "../data/moons";
import { getPlanet } from "../data/planets";
import type { Planet } from "../data/planets";

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const isValidNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

export function getPlanetById(id: string): Planet | undefined {
  return getPlanet(id);
}

export function getMoonsForPlanet(id: string) {
  return MOONS[id] ?? [];
}

export function formatNumber(
  value: number | null | undefined,
): string {
  return isValidNumber(value) ? numberFormatter.format(value) : "—";
}

export function formatOrbitalPeriod(
  days: number | null | undefined,
): string {
  if (!isValidNumber(days) || days <= 0) return "—";

  if (days > 365.25) {
    return `${numberFormatter.format(days / 365.25)} Earth years`;
  }

  return `${oneDecimalFormatter.format(days)} Earth days`;
}

export function formatRotation(
  hours: number | null | undefined,
): string {
  if (!isValidNumber(hours) || hours === 0) return "—";

  const isRetrograde = hours < 0;
  const absoluteHours = Math.abs(hours);
  const period =
    absoluteHours < 24
      ? `${oneDecimalFormatter.format(absoluteHours)} hours`
      : `${oneDecimalFormatter.format(absoluteHours / 24)} Earth days`;

  return isRetrograde ? `${period} (retrograde)` : period;
}

export function formatDistance(
  planet: Planet | null | undefined,
): string {
  if (!planet) return "—";

  if (isValidNumber(planet.distanceAU) && planet.distanceAU >= 1) {
    return `${numberFormatter.format(planet.distanceAU)} AU`;
  }

  if (isValidNumber(planet.distanceMkm)) {
    if (planet.distanceMkm >= 1) {
      return `${numberFormatter.format(planet.distanceMkm)} million km`;
    }

    return `${numberFormatter.format(planet.distanceMkm * 1_000_000)} km`;
  }

  return isValidNumber(planet.distanceAU)
    ? `${numberFormatter.format(planet.distanceAU)} AU`
    : "—";
}
