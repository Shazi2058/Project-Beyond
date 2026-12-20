// Facts for the Sun card in the explorer (rounded NASA fact-sheet values).
export const SUN_FACTS = {
  type: "G-type main-sequence star",
  description:
    "The star at the centre of our solar system. Its gravity holds the planets, asteroids and comets in orbit, and its light and heat make life on Earth possible.",
  stats: [
    ["Diameter", "1,392,700 km"],
    ["Mass", "333,000 Earths"],
    ["Surface temperature", "5,500 °C"],
    ["Core temperature", "15 million °C"],
    ["Age", "4.6 billion years"],
    ["Rotation period", "25 Earth days (equator)"],
    ["Distance from Earth", "1 AU · 149.6 million km"],
    ["Light travel time to Earth", "About 8 minutes"],
  ] as Array<[string, string]>,
  facts: [
    "The Sun holds 99.8% of all the mass in the solar system.",
    "About 1.3 million Earths could fit inside the Sun.",
    "Every second the Sun turns about 4 million tonnes of matter into energy.",
  ],
};
