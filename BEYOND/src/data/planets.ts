export type Planet = {
    id: string
    name: string
    radius: number
    orbitRadius: number
    orbitSpeed: number
    rotationSpeed: number
    color: string
    diameterKm: number
    hasRings?: boolean
}

export const planets: Planet[] = [
  {
    id: "mercury",
    name: "Mercury",
    radius: 0.18,
    orbitRadius: 2,
    orbitSpeed: 0.8,
    rotationSpeed: 0.7,
    color: "#b5b2aa",
    diameterKm: 4879,
  },
  {
    id: "venus",
    name: "Venus",
    radius: 0.3,
    orbitRadius: 2.8,
    orbitSpeed: 0.62,
    rotationSpeed: 0.5,
    color: "#d7b477",
    diameterKm: 12104,
  },
  {
    id: "earth",
    name: "Earth",
    radius: 0.33,
    orbitRadius: 3.6,
    orbitSpeed: 0.5,
    rotationSpeed: 0.9,
    color: "#4c8bd8",
    diameterKm: 12742,
  },
  {
    id: "mars",
    name: "Mars",
    radius: 0.25,
    orbitRadius: 4.5,
    orbitSpeed: 0.4,
    rotationSpeed: 0.8,
    color: "#c76d4b",
    diameterKm: 6779,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    radius: 0.8,
    orbitRadius: 5.8,
    orbitSpeed: 0.22,
    rotationSpeed: 1.2,
    color: "#c9a27c",
    diameterKm: 139820,
  },
  {
    id: "saturn",
    name: "Saturn",
    radius: 0.7,
    orbitRadius: 7,
    orbitSpeed: 0.16,
    rotationSpeed: 1,
    color: "#d6c18a",
    diameterKm: 116460,
    hasRings: true,
  },
  {
    id: "uranus",
    name: "Uranus",
    radius: 0.5,
    orbitRadius: 8.2,
    orbitSpeed: 0.12,
    rotationSpeed: 0.6,
    color: "#7dcbd0",
    diameterKm: 50724,
  },
  {
    id: "neptune",
    name: "Neptune",
    radius: 0.48,
    orbitRadius: 9.4,
    orbitSpeed: 0.09,
    rotationSpeed: 0.55,
    color: "#527ad1",
    diameterKm: 49244,
  },
]