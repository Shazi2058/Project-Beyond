//Moon interface
export interface Moon {
  name: string;
  distanceKm: number;
  diameterKm: number;
  periodDays: number;
  note: string;
}

//Moons
export const MOONS: Record<string, Moon[]> = {
  mercury: [],
  venus: [],
  earth: [
    {
      name: "Moon",
      distanceKm: 384400,
      diameterKm: 3474.8,
      periodDays: 27.32,
      note: "Earth's only natural satellite. It causes ocean tides and is the only celestial body beyond Earth visited by humans.",
    },
  ],

  mars: [
    {
      name: "Phobos",
      distanceKm: 9376,
      diameterKm: 22.2,
      periodDays: 0.319,
      note: "The larger and closer of Mars' two moons. It orbits Mars three times a day and is slowly moving closer to the planet.",
    },
    {
      name: "Deimos",
      distanceKm: 23458,
      diameterKm: 12.4,
      periodDays: 1.262,
      note: "The smaller and more distant moon of Mars. It has an irregular shape and a heavily cratered surface.",
    },
  ],

  jupiter: [
    {
      name: "Io",
      distanceKm: 421800,
      diameterKm: 3643,
      periodDays: 1.769,
      note: "The most volcanically active world in the Solar System, with hundreds of active volcanoes.",
    },
    {
      name: "Europa",
      distanceKm: 671100,
      diameterKm: 3122,
      periodDays: 3.551,
      note: "An icy moon believed to have a vast liquid ocean beneath its frozen surface, making it a possible place to search for life.",
    },
    {
      name: "Ganymede",
      distanceKm: 1070400,
      diameterKm: 5262,
      periodDays: 7.155,
      note: "The largest moon in the Solar System. It is even bigger than the planet Mercury and has its own magnetic field.",
    },
    {
      name: "Callisto",
      distanceKm: 1882700,
      diameterKm: 4821,
      periodDays: 16.689,
      note: "A heavily cratered icy moon with one of the oldest surfaces in the Solar System.",
    },
  ],

  saturn: [
    {
      name: "Titan",
      distanceKm: 1221860,
      diameterKm: 5149.5,
      periodDays: 15.945,
      note: "Saturn's largest moon. It has a thick atmosphere and lakes and rivers of liquid methane and ethane.",
    },
    {
      name: "Enceladus",
      distanceKm: 238020,
      diameterKm: 504.2,
      periodDays: 1.37,
      note: "An icy moon that shoots water-rich plumes into space. It is believed to contain a global ocean beneath its surface.",
    },
    {
      name: "Rhea",
      distanceKm: 527040,
      diameterKm: 1527,
      periodDays: 4.518,
      note: "Saturn's second-largest moon. Its icy surface is covered with numerous impact craters.",
    },
    {
      name: "Mimas",
      distanceKm: 185520,
      diameterKm: 396.4,
      periodDays: 0.942,
      note: "Known for its enormous Herschel crater, which makes it resemble the Death Star from Star Wars.",
    },
  ],

  uranus: [
    {
      name: "Miranda",
      distanceKm: 129900,
      diameterKm: 471.6,
      periodDays: 1.413,
      note: "A small icy moon with an unusually varied surface, featuring enormous cliffs, valleys and strange geological formations.",
    },
    {
      name: "Ariel",
      distanceKm: 190900,
      diameterKm: 1157.8,
      periodDays: 2.52,
      note: "One of Uranus' brightest moons, with a surface shaped by ancient geological activity and deep valleys.",
    },
    {
      name: "Titania",
      distanceKm: 436300,
      diameterKm: 1577.8,
      periodDays: 8.706,
      note: "The largest moon of Uranus. Its surface contains large canyons and impact craters.",
    },
    {
      name: "Oberon",
      distanceKm: 583400,
      diameterKm: 1522.8,
      periodDays: 13.463,
      note: "The outermost of Uranus' five major moons. Its ancient surface is covered with impact craters and mysterious dark material.",
    },
  ],

  neptune: [
    {
      name: "Triton",
      distanceKm: 354760,
      diameterKm: 2705.2,
      periodDays: 5.877,
      note: "Neptune's largest moon. It orbits in the opposite direction to Neptune's rotation and has active nitrogen geysers.",
    },
    {
      name: "Nereid",
      distanceKm: 5588600,
      diameterKm: 340,
      periodDays: 360.12,
      note: "One of Neptune's most distant known moons. Its highly elliptical orbit causes its distance from Neptune to vary dramatically.",
    },
  ],
};

//Saturnus
export const SATURN_RADIUS_KM = 60268;

export interface SaturnRing {
  id: string;
  name: string;
  from: number;
  to: number;
  opacity: number;
  note: string;
}

export const SATURN_RINGS: SaturnRing[] = [
  {
    id: "D",
    name: "D Ring",
    from: 66900,
    to: 74491,
    opacity: 0.15,
    note: "The faintest and innermost of Saturn's main rings.",
  },
  {
    id: "C",
    name: "C Ring",
    from: 74491,
    to: 91975,
    opacity: 0.4,
    note: "A relatively faint ring made mostly of icy particles.",
  },
  {
    id: "B",
    name: "B Ring",
    from: 91975,
    to: 117570,
    opacity: 0.95,
    note: "The brightest and densest of Saturn's main rings.",
  },
  {
    id: "A",
    name: "A Ring",
    from: 122050,
    to: 136770,
    opacity: 0.8,
    note: "The outermost of Saturn's three main bright rings.",
  },
  {
    id: "F",
    name: "F Ring",
    from: 140224,
    to: 140724,
    opacity: 0.5,
    note: "A narrow ring just outside the A Ring, shaped by nearby shepherd moons.",
  },
  {
    id: "G",
    name: "G Ring",
    from: 166000,
    to: 174000,
    opacity: 0.2,
    note: "A faint and dusty ring located beyond the F Ring.",
  },
  {
    id: "E",
    name: "E Ring",
    from: 180000,
    to: 480000,
    opacity: 0.12,
    note: "A very wide, faint ring supplied partly by icy particles from Enceladus.",
  },
];
