export type Planet = {
  id: string
  name: string
  radius: number
  orbitRadius: number
  distanceAU?: number
  orbitSpeed: number
  rotationSpeed: number
  color: string
  diameterKm: number
  category: string
  description: string
  orbitalPeriod: string
  rotationPeriod: string
  meanTemperature: string
  hasRings?: boolean
}

export const planets: Planet[] = [
  {
    id: "mercury",
    name: "Mercury",
    radius: 0.28,
    orbitRadius: 2,
    distanceAU: 0.39,
    orbitSpeed: 0.8,
    rotationSpeed: 0.7,
    color: "#b5b2aa",
    diameterKm: 4879,
    category: "Terrestrial planet",
    description:
      "A compact, crater-covered world that races around the Sun with almost no atmosphere to hold its heat.",
    orbitalPeriod: "88 Earth days",
    rotationPeriod: "58.6 Earth days",
    meanTemperature: "167°C",
  },
  {
    id: "venus",
    name: "Venus",
    radius: 0.4,
    orbitRadius: 2.8,
    distanceAU: 0.72,
    orbitSpeed: 0.62,
    rotationSpeed: 0.5,
    color: "#d7b477",
    diameterKm: 12104,
    category: "Terrestrial planet",
    description:
      "A dense atmosphere traps heat beneath bright clouds, making Venus the hottest planet in the solar system.",
    orbitalPeriod: "225 Earth days",
    rotationPeriod: "243 Earth days",
    meanTemperature: "464°C",
  },
  {
    id: "earth",
    name: "Earth",
    radius: 0.42,
    orbitRadius: 3.6,
    distanceAU: 1,
    orbitSpeed: 0.5,
    rotationSpeed: 0.9,
    color: "#4c8bd8",
    diameterKm: 12742,
    category: "Terrestrial planet",
    description:
      "Our home world has liquid oceans on its surface and a thin atmosphere that supports a remarkable variety of life.",
    orbitalPeriod: "365.25 days",
    rotationPeriod: "23.9 hours",
    meanTemperature: "15°C",
  },
  {
    id: "mars",
    name: "Mars",
    radius: 0.34,
    orbitRadius: 4.5,
    distanceAU: 1.52,
    orbitSpeed: 0.4,
    rotationSpeed: 0.8,
    color: "#c76d4b",
    diameterKm: 6779,
    category: "Terrestrial planet",
    description:
      "A cold desert world shaped by ancient rivers, volcanoes, and impact craters, with a landscape made for exploration.",
    orbitalPeriod: "687 Earth days",
    rotationPeriod: "24.6 hours",
    meanTemperature: "-65°C",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    radius: 0.8,
    orbitRadius: 5.8,
    distanceAU: 5.2,
    orbitSpeed: 0.22,
    rotationSpeed: 1.2,
    color: "#c9a27c",
    diameterKm: 139820,
    category: "Gas giant",
    description:
      "The largest planet is wrapped in turbulent cloud bands and storms, including the long-lived Great Red Spot.",
    orbitalPeriod: "11.86 Earth years",
    rotationPeriod: "9.9 hours",
    meanTemperature: "-110°C",
  },
  {
    id: "saturn",
    name: "Saturn",
    radius: 0.7,
    orbitRadius: 8.6,
    distanceAU: 9.58,
    orbitSpeed: 0.16,
    rotationSpeed: 1,
    color: "#d6c18a",
    diameterKm: 116460,
    hasRings: true,
    category: "Gas giant",
    description:
      "A giant of gas surrounded by bright rings made from countless pieces of ice and rocky debris.",
    orbitalPeriod: "29.45 Earth years",
    rotationPeriod: "10.7 hours",
    meanTemperature: "-140°C",
  },
  {
    id: "uranus",
    name: "Uranus",
    radius: 0.5,
    orbitRadius: 11.3,
    distanceAU: 19.2,
    orbitSpeed: 0.12,
    rotationSpeed: 0.6,
    color: "#7dcbd0",
    diameterKm: 50724,
    category: "Ice giant",
    description:
      "An icy atmosphere gives Uranus its blue-green color, while its extreme axial tilt makes it spin on its side.",
    orbitalPeriod: "84 Earth years",
    rotationPeriod: "17.2 hours",
    meanTemperature: "-195°C",
  },
  {
    id: "neptune",
    name: "Neptune",
    radius: 0.48,
    orbitRadius: 13.1,
    distanceAU: 30.05,
    orbitSpeed: 0.09,
    rotationSpeed: 0.55,
    color: "#527ad1",
    diameterKm: 49244,
    category: "Ice giant",
    description:
      "A distant, deep-blue world with supersonic winds and a dynamic atmosphere at the edge of the planetary system.",
    orbitalPeriod: "164.8 Earth years",
    rotationPeriod: "16.1 hours",
    meanTemperature: "-200°C",
  },
]