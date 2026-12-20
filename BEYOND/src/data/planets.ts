//planet interface(structure)
export interface Planet {
  id: string;
  name: string;
  type: "Terrestrial planet" | "Gas giant" | "Ice giant";

  diameterKm: number;
  distanceAU: number;
  distanceMkm: number;
  orbitalPeriodDays: number;
  rotationHours: number;

  moons: number;
  moonCountNote: string;
  ring: boolean;

  temperature: {
    value: string;
    meaning: string;
  };

  gravity: number;
  description: string;
  facts: string[];
  searchTerm: string;

  colors?: string[];

  visual: {
    orbit: number;
    size: number;
    speed: number;
  };
}

// SUN
export const SUN = {
  id: "sun",
  name: "Sun",
  type: "Star",

  diameterKm: 1392700,

  colors: ["#FDB813", "#FF8C00", "#FFF1A8"],

  visual: {
    size: 4,
  },
};

//All plantets
export const PLANETS: Planet[] = [
  // 1. MERCURY
  {
    id: "mercury",
    name: "Mercury",
    type: "Terrestrial planet",

    diameterKm: 4879,
    distanceAU: 0.387,
    distanceMkm: 57.9,
    orbitalPeriodDays: 87.97,
    rotationHours: 1407.6,

    moons: 0,
    moonCountNote:
      "No known natural moons (NASA Solar System facts, checked 2026-12-20).",
    ring: false,

    temperature: {
      value: "167 °C",
      meaning: "Mean surface temperature; extreme day and night variations",
    },

    gravity: 3.7,

    description:
      "Mercury is the smallest planet in our solar system and the closest to the Sun. Its heavily cratered surface resembles Earth's Moon.",

    facts: [
      "Mercury completes an orbit around the Sun in just 88 Earth days.",
      "Temperatures can reach 430 °C during the day and fall to -180 °C at night.",
      "Despite being closest to the Sun, Mercury is not the hottest planet.",
    ],

    searchTerm: "Mercury planet NASA MESSENGER surface",

    colors: ["#9b9690", "#c0b8aa", "#625f5b"],

    visual: {
      orbit: 5,
      size: 0.25,
      speed: 1.6,
    },
  },

  // 2. VENUS
  {
    id: "venus",
    name: "Venus",
    type: "Terrestrial planet",

    diameterKm: 12104,
    distanceAU: 0.723,
    distanceMkm: 108.2,
    orbitalPeriodDays: 224.7,
    rotationHours: -5832.5,

    moons: 0,
    moonCountNote:
      "No known natural moons (NASA Solar System facts, checked 2026-12-20).",
    ring: false,

    temperature: {
      value: "464 °C",
      meaning: "Mean surface temperature",
    },

    gravity: 8.9,

    description:
      "Venus is the hottest planet in our solar system. Its thick atmosphere traps heat through an extreme greenhouse effect.",

    facts: [
      "Venus rotates in the opposite direction to most planets.",
      "Its surface temperature is hot enough to melt lead.",
      "Venus has an extremely dense atmosphere made mostly of carbon dioxide.",
    ],

    searchTerm: "Venus planet NASA Magellan surface",

    colors: ["#d6a45c", "#e9c58b", "#9b7049"],

    visual: {
      orbit: 8,
      size: 0.62,
      speed: 1.2,
    },
  },

  // 3. EARTH
  {
    id: "earth",
    name: "Earth",
    type: "Terrestrial planet",

    diameterKm: 12756,
    distanceAU: 1,
    distanceMkm: 149.6,
    orbitalPeriodDays: 365.2,
    rotationHours: 23.9,

    moons: 1,
    moonCountNote:
      "One known natural moon (NASA Solar System facts, checked 2026-12-20).",
    ring: false,

    temperature: {
      value: "15 °C",
      meaning: "Mean surface temperature",
    },

    gravity: 9.8,

    description:
      "Earth is our home planet and the only known world to support life. Its surface contains oceans, continents and a protective atmosphere.",

    facts: [
      "Liquid water covers about 71% of Earth's surface.",
      "Earth has one natural moon.",
      "Earth's magnetic field helps protect the planet from the solar wind.",
    ],

    searchTerm: "Earth from space NASA Blue Marble",

    colors: ["#2f6fd0", "#3f9a5a", "#e8f0ff"],

    visual: {
      orbit: 11,
      size: 0.66,
      speed: 1.0,
    },
  },

  // 4. MARS
  {
    id: "mars",
    name: "Mars",
    type: "Terrestrial planet",

    diameterKm: 6792,
    distanceAU: 1.524,
    distanceMkm: 227.9,
    orbitalPeriodDays: 686.98,
    rotationHours: 24.6,

    moons: 2,
    moonCountNote:
      "Two known natural moons (NASA Solar System facts, checked 2026-12-20).",
    ring: false,

    temperature: {
      value: "-65 °C",
      meaning: "Mean surface temperature",
    },

    gravity: 3.7,

    description:
      "Mars is known as the Red Planet because of its iron-rich dusty surface. It has enormous volcanoes, deep canyons and evidence of ancient water.",

    facts: [
      "Mars is home to Olympus Mons, the largest known volcano in the solar system.",
      "Mars has two small moons called Phobos and Deimos.",
      "A day on Mars is only slightly longer than a day on Earth.",
    ],

    searchTerm: "Mars planet NASA Perseverance surface",

    colors: ["#c65b38", "#a9432d", "#e18a58"],

    visual: {
      orbit: 16,
      size: 0.35,
      speed: 0.8,
    },
  },

  // 5. JUPITER
  {
    id: "jupiter",
    name: "Jupiter",
    type: "Gas giant",

    diameterKm: 142984,
    distanceAU: 5.204,
    distanceMkm: 778.6,
    orbitalPeriodDays: 4332.59,
    rotationHours: 9.9,

    moons: 115,
    moonCountNote:
      "115 officially recognized moons (NASA, checked 2026-12-20); the count can change.",
    ring: true,

    temperature: {
      value: "-110 °C",
      meaning: "Mean temperature at the 1-bar atmospheric level",
    },

    gravity: 23.1,

    description:
      "Jupiter is the largest planet in our solar system. This gas giant is famous for its enormous storms, colourful cloud bands and powerful magnetic field.",

    facts: [
      "Jupiter's Great Red Spot is a giant storm that has lasted for centuries.",
      "Jupiter has the shortest day of all eight planets, lasting about 9.9 hours.",
      "Its moon Ganymede is larger than the planet Mercury.",
    ],

    searchTerm: "Jupiter planet NASA Juno Great Red Spot",

    colors: ["#c58b65", "#e0c3a1", "#9c6246"],

    visual: {
      orbit: 30,
      size: 7.4,
      speed: 0.43,
    },
  },

  // 6. SATURN
  {
    id: "saturn",
    name: "Saturn",
    type: "Gas giant",

    diameterKm: 120536,
    distanceAU: 9.58,
    distanceMkm: 1434,
    orbitalPeriodDays: 10759.2,
    rotationHours: 10.7,

    moons: 293,
    moonCountNote:
      "293 confirmed moons as of August 2026 (NASA); the count can change.",
    ring: true,

    temperature: {
      value: "-140 °C",
      meaning: "Mean temperature at the 1-bar atmospheric level",
    },

    gravity: 9.0,

    description:
      "Saturn is a gas giant best known for its spectacular ring system, made mostly of countless pieces of ice and rocky material.",

    facts: [
      "Saturn has the most confirmed moons of any planet in the solar system.",
      "Its rings are made mostly of ice particles, dust and rocky debris.",
      "Saturn is less dense than water on average.",
    ],

    searchTerm: "Saturn planet NASA Cassini rings",

    colors: ["#d6bd8d", "#b99b6c", "#ead9b1"],

    visual: {
      orbit: 40,
      size: 6.2,
      speed: 0.32,
    },
  },

  // 7. URANUS
  {
    id: "uranus",
    name: "Uranus",
    type: "Ice giant",

    diameterKm: 51118,
    distanceAU: 19.2,
    distanceMkm: 2872,
    orbitalPeriodDays: 30688.5,
    rotationHours: -17.2,

    moons: 29,
    moonCountNote:
      "29 officially recognized moons as of August 2026 (NASA).",
    ring: true,

    temperature: {
      value: "-195 °C",
      meaning: "Mean temperature at the 1-bar atmospheric level",
    },

    gravity: 8.7,

    description:
      "Uranus is an ice giant with a pale blue-green atmosphere. Its extreme axial tilt makes it appear to rotate almost on its side.",

    facts: [
      "Uranus rotates almost on its side, with an axial tilt of about 98 degrees.",
      "Its atmosphere contains methane, which contributes to its blue-green colour.",
      "A single orbit around the Sun takes approximately 84 Earth years.",
    ],

    searchTerm: "Uranus planet NASA Voyager 2 blue",

    colors: ["#7bcbd0", "#a2e0df", "#4b9eac"],

    visual: {
      orbit: 50,
      size: 2.7,
      speed: 0.23,
    },
  },

  // 8. NEPTUNE
  {
    id: "neptune",
    name: "Neptune",
    type: "Ice giant",

    diameterKm: 49528,
    distanceAU: 30.05,
    distanceMkm: 4495,
    orbitalPeriodDays: 60182,
    rotationHours: 16.1,

    moons: 16,
    moonCountNote:
      "16 officially recognized moons (NASA, checked 2026-12-20).",
    ring: true,

    temperature: {
      value: "-200 °C",
      meaning: "Mean temperature at the 1-bar atmospheric level",
    },

    gravity: 11.0,

    description:
      "Neptune is the most distant planet from the Sun. It is a cold, dark ice giant known for its deep blue appearance and extremely powerful winds.",

    facts: [
      "Neptune has some of the fastest winds measured in the solar system.",
      "Its largest moon, Triton, orbits Neptune in the opposite direction to the planet's rotation.",
      "Neptune takes approximately 165 Earth years to complete one orbit around the Sun.",
    ],

    searchTerm: "Neptune planet NASA Voyager 2 blue atmosphere",

    colors: ["#3158c9", "#4779e8", "#192e86"],

    visual: {
      orbit: 60,
      size: 2.6,
      speed: 0.18,
    },
  },
];

// Backward-compatible lowercase alias for existing project imports.
export const planets: Planet[] = PLANETS;

//Callback: returns the ID from a planet
function getPlanetIdCB(planet: Planet): string {
  return planet.id;
}

// Generate all planet IDs
export const PLANET_IDS: string[] = planets.map(getPlanetIdCB);

//Callback :checks if a planet matches the ID
function findPlanetCB(planet: Planet, id: string): boolean {
  return planet.id === id;
}

// Find a planet using its ID
export function getPlanet(id: string): Planet | undefined {
  return planets.find(function (planet) {
    return findPlanetCB(planet, id);
  });
}
