export type PlanetData = {
  id: string;
  name: string;
  radius: number;
  orbitRadius: number;
  orbitSpeed: number;
  rotationSpeed: number;
  color: string;
  diameterKm: number;
  distanceAU?: number;
  hasRings?: boolean;
};
