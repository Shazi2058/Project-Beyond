//Discovery interface
export interface Discovery {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string | null;
  credit: string | null;
  source: string;
  tags: string[];
}

//Discoveries
export const FEATURED_DISCOVERIES: Discovery[] = [
  {
    id: "pillars-of-creation",
    title: "Pillars of Creation",
    category: "nebula",
    description:
      "Enormous towers of gas and dust inside the Eagle Nebula, about 6,500 light-years from Earth. These structures are active star-forming regions where new stars are born inside dense clouds of cosmic material.",
    imageUrl: null,
    credit: "NASA, ESA, and the Hubble Heritage Team (STScI/AURA)",
    source:
      "https://science.nasa.gov/asset/hubble/eagle-nebula-pillars-of-creation/",
    tags: [
      "pillars of creation",
      "eagle nebula",
      "nebula",
      "star formation",
      "gas",
      "dust",
      "Hubble",
      "James Webb",
    ],
  },

  {
    id: "andromeda-galaxy",
    title: "Andromeda Galaxy",
    category: "galaxy",
    description:
      "The nearest major galaxy to the Milky Way, located about 2.5 million light-years away. It is a spiral galaxy containing billions of stars and is expected to eventually merge with our own galaxy.",
    imageUrl: null,
    credit: "NASA, ESA, and the Hubble Space Telescope team",
    source:
      "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/",
    tags: [
      "andromeda",
      "galaxy",
      "spiral galaxy",
      "milky way",
      "stars",
      "deep space",
      "Hubble",
    ],
  },

  {
    id: "crab-nebula",
    title: "Crab Nebula",
    category: "nebula",
    description:
      "The remains of a star that exploded as a supernova in 1054. At its center is a rapidly spinning neutron star called a pulsar, which rotates about 30 times every second.",
    imageUrl: null,
    credit: "NASA, ESA, J. Hester, and A. Loll (ASU)",
    source: "https://science.nasa.gov/missions/hubble/the-crab-nebula/",
    tags: [
      "crab nebula",
      "supernova",
      "neutron star",
      "pulsar",
      "explosion",
      "Hubble",
      "deep space",
    ],
  },

  {
    id: "great-red-spot",
    title: "Jupiter's Great Red Spot",
    category: "planet",
    description:
      "A gigantic and long-lasting storm in Jupiter's atmosphere. It is an enormous anticyclone with powerful winds and has been observed by astronomers for centuries.",
    imageUrl: null,
    credit: "NASA, ESA, and the Hubble Space Telescope team",
    source: "https://science.nasa.gov/asset/hubble/jupiters-great-red-spot-2/",
    tags: [
      "jupiter",
      "great red spot",
      "storm",
      "gas giant",
      "atmosphere",
      "planet",
      "Hubble",
    ],
  },

  {
    id: "saturns-rings",
    title: "Saturn's Rings",
    category: "planet",
    description:
      "Saturn's spectacular ring system consists of countless particles made mostly of water ice, with some dust and rocky material. The particles range from tiny grains to enormous chunks of ice.",
    imageUrl: null,
    credit: "NASA/JPL-Caltech",
    source: "https://science.nasa.gov/mission/cassini/science/rings/",
    tags: [
      "saturn",
      "rings",
      "ice",
      "cassini",
      "planet",
      "solar system",
      "astronomy",
    ],
  },

  {
    id: "hubble-deep-field",
    title: "Hubble Deep Field",
    category: "mission",
    description:
      "An extraordinary image created from observations taken over 10 days in 1995. It revealed approximately 3,000 distant galaxies in a tiny region of the sky, showing just how vast the universe really is.",
    imageUrl: null,
    credit: "NASA, Robert Williams, and the Hubble Deep Field Team (STScI)",
    source:
      "https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubble-deep-fields/",
    tags: [
      "hubble deep field",
      "Hubble",
      "galaxies",
      "deep space",
      "universe",
      "distant galaxies",
      "mission",
    ],
  },

  {
    id: "aurora-from-space",
    title: "Aurora from Space",
    category: "planet",
    description:
      "A breathtaking view of Earth's auroras photographed from the International Space Station. These glowing displays occur when charged particles from space interact with gases in Earth's upper atmosphere.",
    imageUrl: null,
    credit: "NASA/Johnson Space Center/International Space Station",
    source: "https://science.nasa.gov/sun/auroras/",
    tags: [
      "aurora",
      "northern lights",
      "southern lights",
      "earth",
      "ISS",
      "space photography",
      "atmosphere",
    ],
  },
];
