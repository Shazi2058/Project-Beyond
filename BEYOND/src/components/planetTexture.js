import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

const textureCache = new Map();
const PLANET_COLORS = {
  mercury: "#918d85",
  venus: "#d1a96a",
  earth: "#28659b",
  mars: "#a84f3b",
  jupiter: "#c5a17b",
  saturn: "#c9b17d",
  uranus: "#72b7c1",
  neptune: "#315caf",
};

function createCanvasTexture(key, painter, width = 512, height = 256) {
  if (textureCache.has(key)) return textureCache.get(key);
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;

  painter(context, canvas);
  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

function createRandom(seed) {
  let state = seed || 1;
  return function random() {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function addCrater(context, x, y, radius, opacity) {
  const gradient = context.createRadialGradient(
    x - radius * 0.3,
    y - radius * 0.3,
    radius * 0.08,
    x,
    y,
    radius,
  );
  gradient.addColorStop(0, `rgba(255,235,205,${opacity * 0.36})`);
  gradient.addColorStop(0.72, `rgba(30,18,14,${opacity * 0.55})`);
  gradient.addColorStop(1, `rgba(20,15,12,0)`);
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

function paintMercury(context, canvas, random) {
  const surface = context.createLinearGradient(0, 0, 0, canvas.height);
  surface.addColorStop(0, "#aaa49a");
  surface.addColorStop(0.5, "#918b81");
  surface.addColorStop(1, "#a39d92");
  context.fillStyle = surface;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 170; i += 1) {
    const lightPatch = random() > 0.52;
    context.fillStyle = lightPatch
      ? `rgba(224,214,198,${0.018 + random() * 0.045})`
      : `rgba(48,43,38,${0.018 + random() * 0.045})`;
    context.beginPath();
    context.ellipse(
      random() * canvas.width,
      random() * canvas.height,
      6 + random() * 34,
      3 + random() * 14,
      random() * Math.PI,
      0,
      Math.PI * 2,
    );
    context.fill();
  }

  for (let i = 0; i < 78; i += 1) {
    addCrater(
      context,
      random() * canvas.width,
      random() * canvas.height,
      1.5 + random() * 5.5,
      0.08 + random() * 0.12,
    );
  }
}

function paintBands(context, canvas, id, random) {
  const palettes = {
    venus: ["#e6c585", "#b9814c", "#e7d49e", "#c99559"],
    jupiter: ["#ead6b4", "#a97654", "#dcc19b", "#8d6047", "#e5d0aa"],
    saturn: ["#e5d4a3", "#bca173", "#f0e2b9", "#c4ad7e"],
    uranus: ["#a2d9d8", "#62aeb7", "#c1e6df"],
    neptune: ["#3c6ec3", "#214d9e", "#5487d6"],
  };
  const colors = palettes[id];
  const rows = id === "jupiter" ? 22 : id === "saturn" ? 16 : 12;

  for (let row = 0; row < rows; row += 1) {
    const height = canvas.height / rows;
    const baseColor = colors[row % colors.length];
    context.globalAlpha = 0.82 + random() * 0.16;
    context.fillStyle = baseColor;
    context.beginPath();
    context.moveTo(0, row * height);
    for (let x = 0; x <= canvas.width; x += 32) {
      const wave = Math.sin(x * 0.025 + row * 0.9) * (2 + random() * 3);
      context.lineTo(x, row * height + wave);
    }
    for (let x = canvas.width; x >= 0; x -= 32) {
      const wave = Math.sin(x * 0.025 + row * 0.9) * (2 + random() * 3);
      context.lineTo(x, (row + 1) * height + wave);
    }
    context.closePath();
    context.fill();
  }
  context.globalAlpha = 1;

  for (let i = 0; i < 100; i += 1) {
    const x = random() * canvas.width;
    const y = random() * canvas.height;
    const length = 8 + random() * 42;
    const cloud = context.createLinearGradient(
      x - length / 2,
      y,
      x + length / 2,
      y,
    );
    cloud.addColorStop(0, "rgba(255,245,224,0)");
    cloud.addColorStop(0.5, "rgba(255,245,224,0.075)");
    cloud.addColorStop(1, "rgba(255,245,224,0)");
    context.fillStyle = cloud;
    context.beginPath();
    context.ellipse(
      x,
      y,
      length / 2,
      0.8 + random() * 1.8,
      (random() - 0.5) * 0.08,
      0,
      Math.PI * 2,
    );
    context.fill();
  }

  if (id === "jupiter") {
    const storm = context.createRadialGradient(360, 165, 6, 360, 165, 62);
    storm.addColorStop(0, "#bd6c4a");
    storm.addColorStop(0.6, "#a9573e");
    storm.addColorStop(1, "rgba(169,87,62,0)");
    context.fillStyle = storm;
    context.beginPath();
    context.ellipse(360, 165, 62, 26, -0.07, 0, Math.PI * 2);
    context.fill();
  } else if (id === "neptune") {
    context.fillStyle = "rgba(17,45,103,.55)";
    context.beginPath();
    context.ellipse(342, 156, 42, 18, -0.12, 0, Math.PI * 2);
    context.fill();
  }
}

function createNoiseGrid(width, height, random) {
  const values = new Float32Array(width * height);
  for (let i = 0; i < values.length; i += 1) values[i] = random();
  return { width, height, values };
}

function sampleNoiseGrid(grid, u, v) {
  const wrappedU = ((u % 1) + 1) % 1;
  const x = wrappedU * grid.width;
  const x0 = Math.floor(x);
  const x1 = (x0 + 1) % grid.width;
  const y = Math.max(0, Math.min(grid.height - 1, v * (grid.height - 1)));
  const y0 = Math.floor(y);
  const y1 = Math.min(y0 + 1, grid.height - 1);
  const tx = (x - x0) ** 2 * (3 - 2 * (x - x0));
  const ty = (y - y0) ** 2 * (3 - 2 * (y - y0));
  const topLeft = grid.values[y0 * grid.width + x0];
  const topRight = grid.values[y0 * grid.width + x1];
  const bottomLeft = grid.values[y1 * grid.width + x0];
  const bottomRight = grid.values[y1 * grid.width + x1];
  const top = topLeft + (topRight - topLeft) * tx;
  const bottom = bottomLeft + (bottomRight - bottomLeft) * tx;
  return top + (bottom - top) * ty;
}

function paintEarth(context, canvas, random) {
  const width = canvas.width;
  const height = canvas.height;
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = width;
  maskCanvas.height = height;
  const maskContext = maskCanvas.getContext("2d");
  if (!maskContext) throw new Error("Unable to create the Earth terrain mask");

  const continents = [
    [
      [0.015, 0.225],
      [0.04, 0.18],
      [0.085, 0.145],
      [0.135, 0.125],
      [0.185, 0.145],
      [0.22, 0.18],
      [0.265, 0.195],
      [0.295, 0.235],
      [0.31, 0.275],
      [0.295, 0.31],
      [0.27, 0.34],
      [0.285, 0.38],
      [0.26, 0.425],
      [0.245, 0.465],
      [0.265, 0.495],
      [0.295, 0.535],
      [0.3, 0.565],
      [0.28, 0.585],
      [0.255, 0.55],
      [0.235, 0.51],
      [0.22, 0.47],
      [0.19, 0.45],
      [0.17, 0.415],
      [0.14, 0.405],
      [0.12, 0.37],
      [0.095, 0.35],
      [0.075, 0.315],
      [0.045, 0.29],
      [0.025, 0.255],
    ],
    [
      [0.315, 0.145],
      [0.345, 0.105],
      [0.385, 0.115],
      [0.415, 0.15],
      [0.405, 0.195],
      [0.38, 0.235],
      [0.345, 0.245],
      [0.32, 0.215],
    ],
    [
      [0.275, 0.535],
      [0.305, 0.545],
      [0.33, 0.575],
      [0.35, 0.615],
      [0.39, 0.65],
      [0.405, 0.69],
      [0.385, 0.74],
      [0.375, 0.795],
      [0.35, 0.855],
      [0.335, 0.91],
      [0.31, 0.935],
      [0.295, 0.895],
      [0.29, 0.845],
      [0.275, 0.795],
      [0.265, 0.74],
      [0.255, 0.685],
      [0.245, 0.625],
      [0.255, 0.58],
    ],
    [
      [0.445, 0.275],
      [0.465, 0.245],
      [0.495, 0.235],
      [0.525, 0.25],
      [0.545, 0.28],
      [0.535, 0.315],
      [0.51, 0.335],
      [0.48, 0.325],
      [0.455, 0.31],
    ],
    [
      [0.475, 0.33],
      [0.515, 0.32],
      [0.555, 0.34],
      [0.585, 0.38],
      [0.595, 0.425],
      [0.575, 0.475],
      [0.565, 0.53],
      [0.545, 0.59],
      [0.525, 0.65],
      [0.495, 0.705],
      [0.465, 0.685],
      [0.45, 0.635],
      [0.44, 0.58],
      [0.425, 0.525],
      [0.43, 0.465],
      [0.415, 0.415],
      [0.43, 0.37],
    ],
    [
      [0.525, 0.265],
      [0.545, 0.225],
      [0.585, 0.195],
      [0.635, 0.18],
      [0.685, 0.19],
      [0.73, 0.175],
      [0.775, 0.185],
      [0.825, 0.205],
      [0.875, 0.215],
      [0.92, 0.24],
      [0.95, 0.275],
      [0.94, 0.31],
      [0.91, 0.335],
      [0.89, 0.375],
      [0.85, 0.39],
      [0.825, 0.42],
      [0.785, 0.405],
      [0.75, 0.435],
      [0.715, 0.415],
      [0.69, 0.39],
      [0.655, 0.405],
      [0.635, 0.375],
      [0.605, 0.365],
      [0.585, 0.34],
      [0.555, 0.34],
      [0.54, 0.31],
    ],
    [
      [0.765, 0.625],
      [0.79, 0.595],
      [0.835, 0.6],
      [0.875, 0.635],
      [0.885, 0.68],
      [0.86, 0.72],
      [0.825, 0.735],
      [0.79, 0.715],
      [0.765, 0.675],
    ],
    [
      [0.005, 0.915],
      [0.085, 0.89],
      [0.18, 0.905],
      [0.285, 0.895],
      [0.39, 0.91],
      [0.5, 0.895],
      [0.61, 0.91],
      [0.72, 0.89],
      [0.825, 0.905],
      [0.93, 0.89],
      [0.995, 0.915],
      [0.94, 0.96],
      [0.83, 0.975],
      [0.7, 0.965],
      [0.56, 0.98],
      [0.43, 0.965],
      [0.3, 0.98],
      [0.17, 0.96],
      [0.06, 0.97],
    ],
    [
      [0.61, 0.565],
      [0.64, 0.555],
      [0.67, 0.565],
      [0.68, 0.58],
      [0.65, 0.59],
    ],
    [
      [0.69, 0.58],
      [0.72, 0.575],
      [0.745, 0.59],
      [0.73, 0.605],
      [0.7, 0.6],
    ],
    [
      [0.875, 0.365],
      [0.89, 0.38],
      [0.9, 0.42],
      [0.89, 0.45],
      [0.88, 0.415],
    ],
    [
      [0.615, 0.67],
      [0.63, 0.68],
      [0.635, 0.73],
      [0.625, 0.76],
      [0.615, 0.715],
    ],
  ];

  maskContext.fillStyle = "#ffffff";
  for (const shape of continents) {
    maskContext.beginPath();
    shape.forEach(([u, v], index) => {
      const x = u * width + (random() - 0.5) * 1.2;
      const y = v * height + (random() - 0.5) * 1.2;
      if (index === 0) maskContext.moveTo(x, y);
      else maskContext.lineTo(x, y);
    });
    maskContext.closePath();
    maskContext.fill();
  }

  const mask = maskContext.getImageData(0, 0, width, height).data;
  const oceanNoise = createNoiseGrid(56, 28, random);
  const reliefNoise = createNoiseGrid(54, 27, random);
  const detailNoise = createNoiseGrid(144, 72, random);
  const moistureNoise = createNoiseGrid(42, 21, random);
  const image = context.createImageData(width, height);
  const coastOffsets = [-4, -2, 2, 4];

  for (let y = 0; y < height; y += 1) {
    const v = y / Math.max(height - 1, 1);
    const latitude = Math.abs(v * 2 - 1);

    for (let x = 0; x < width; x += 1) {
      const index = (y * width + x) * 4;
      const u = x / width;
      const landAlpha = mask[index + 3] / 255;
      const oceanVariation = sampleNoiseGrid(oceanNoise, u, v);
      let water = [
        4 + oceanVariation * 6,
        32 + oceanVariation * 27,
        70 + oceanVariation * 43,
      ];
      let nearCoast = landAlpha > 0 && landAlpha < 1;

      if (!nearCoast && landAlpha < 0.5) {
        for (const offset of coastOffsets) {
          const nearbyX = (x + offset + width) % width;
          const nearbyY = Math.max(0, Math.min(height - 1, y + offset));
          if (
            mask[(y * width + nearbyX) * 4 + 3] > 127 ||
            mask[(nearbyY * width + x) * 4 + 3] > 127
          ) {
            nearCoast = true;
            break;
          }
        }
      }

      if (nearCoast && landAlpha < 0.5) {
        water = [water[0] + 8, water[1] + 36, water[2] + 39];
      }

      let red = water[0];
      let green = water[1];
      let blue = water[2];

      if (landAlpha > 0) {
        const broadRelief = sampleNoiseGrid(reliefNoise, u, v);
        const terrainDetail = sampleNoiseGrid(detailNoise, u, v);
        const moisture = sampleNoiseGrid(moistureNoise, u, v);
        const elevation =
          broadRelief * 0.58 + terrainDetail * 0.3 + moisture * 0.12;
        let land;

        if (latitude > 0.82) {
          land = [
            35 + terrainDetail * 16,
            68 + terrainDetail * 22,
            58 + terrainDetail * 17,
          ];
        } else if (elevation > 0.77) {
          const rock = 65 + terrainDetail * 34;
          land = [rock - 9, rock + 9, rock - 1];
        } else if (moisture > 0.68 && latitude < 0.7) {
          land = [
            21 + terrainDetail * 26,
            76 + terrainDetail * 43,
            47 + terrainDetail * 27,
          ];
        } else {
          land = [
            39 + terrainDetail * 34,
            83 + terrainDetail * 35,
            47 + terrainDetail * 23,
          ];
        }

        const landAmount = landAlpha;
        red = water[0] * (1 - landAmount) + land[0] * landAmount;
        green = water[1] * (1 - landAmount) + land[1] * landAmount;
        blue = water[2] * (1 - landAmount) + land[2] * landAmount;
      }

      image.data[index] = red;
      image.data[index + 1] = green;
      image.data[index + 2] = blue;
      image.data[index + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);
}

export function getEarthCloudTexture() {
  return createCanvasTexture(
    "earth-clouds",
    (context, canvas) => {
      const random = createRandom(49117);
      const cloudMasses = createNoiseGrid(40, 20, random);
      const cloudDetail = createNoiseGrid(132, 66, random);
      const image = context.createImageData(canvas.width, canvas.height);

      for (let y = 0; y < canvas.height; y += 1) {
        const v = y / Math.max(canvas.height - 1, 1);
        const latitude = Math.abs(v * 2 - 1);

        for (let x = 0; x < canvas.width; x += 1) {
          const u = x / canvas.width;
          const index = (y * canvas.width + x) * 4;
          const mass = sampleNoiseGrid(cloudMasses, u, v);
          const detail = sampleNoiseGrid(cloudDetail, u, v);
          const field = mass * 0.72 + detail * 0.28;
          const threshold = latitude > 0.82 ? 0.75 : 0.64;
          const density = Math.max(
            0,
            Math.min(0.46, (field - threshold) * 2.8),
          );

          if (density > 0.025) {
            const shade = 215 + Math.round(field * 20);
            image.data[index] = shade - 20;
            image.data[index + 1] = shade - 2;
            image.data[index + 2] = Math.min(255, shade + 10);
            image.data[index + 3] = Math.round(density * 255);
          }
        }
      }

      context.putImageData(image, 0, 0);
    },
    1024,
    512,
  );
}

export function getPlanetTexture(planet) {
  const id = typeof planet === "string" ? planet : planet?.id;
  const color =
    (typeof planet === "object" && (planet.color || planet.colors?.[0])) ||
    PLANET_COLORS[id] ||
    "#8aa1bd";
  const cacheKey = `planet:${id || "unknown"}:${color}`;

  return createCanvasTexture(
    cacheKey,
    (context, canvas) => {
      const seed = [...cacheKey].reduce(
        (total, char) => total + char.charCodeAt(0),
        1,
      );
      const random = createRandom(seed);
      context.fillStyle = color;
      context.fillRect(0, 0, canvas.width, canvas.height);

      if (id === "mercury") {
        paintMercury(context, canvas, random);
      } else if (id === "earth") {
        paintEarth(context, canvas, random);
      } else if (
        ["venus", "jupiter", "saturn", "uranus", "neptune"].includes(id)
      ) {
        paintBands(context, canvas, id, random);
      } else {
        for (let i = 0; i < 90; i += 1) {
          addCrater(
            context,
            random() * canvas.width,
            random() * canvas.height,
            2 + random() * 7,
            0.2 + random() * 0.42,
          );
        }
        if (id === "mars") {
          context.fillStyle = "rgba(70,32,28,.26)";
          for (let i = 0; i < 8; i += 1) {
            context.beginPath();
            context.ellipse(
              random() * canvas.width,
              random() * canvas.height,
              20 + random() * 48,
              5 + random() * 16,
              random(),
              0,
              Math.PI * 2,
            );
            context.fill();
          }
        }
      }

      if (id !== "earth") {
        const shade = context.createLinearGradient(0, 0, 0, canvas.height);
        shade.addColorStop(0, "rgba(255,255,255,.12)");
        shade.addColorStop(0.5, "rgba(255,255,255,0)");
        shade.addColorStop(1, "rgba(0,0,0,.08)");
        context.fillStyle = shade;
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
    },
    id === "earth" ? 1024 : 512,
    id === "earth" ? 512 : 256,
  );
}

export function getRingTexture(seed = "saturn") {
  return createCanvasTexture(
    `ring:${seed}`,
    (context, canvas) => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const bands = [
        [132, 140, "rgba(156,139,112,.58)"],
        [140, 153, "rgba(226,214,188,.9)"],
        [153, 165, "rgba(184,164,128,.68)"],
        [165, 181, "rgba(241,230,202,.94)"],
        [181, 194, "rgba(192,173,140,.72)"],
        [194, 201, "rgba(231,218,188,.9)"],
        [201, 205, "rgba(74,65,54,.68)"],
        [205, 217, "rgba(228,216,190,.9)"],
        [217, 226, "rgba(174,155,122,.68)"],
        [226, 239, "rgba(242,230,203,.94)"],
        [239, 247, "rgba(188,169,135,.72)"],
        [247, 254, "rgba(230,217,188,.88)"],
      ];

      context.clearRect(0, 0, canvas.width, canvas.height);
      for (const [innerRadius, outerRadius, color] of bands) {
        context.beginPath();
        context.arc(centerX, centerY, outerRadius, 0, Math.PI * 2);
        context.arc(centerX, centerY, innerRadius, 0, Math.PI * 2, true);
        context.closePath();
        context.fillStyle = color;
        context.fill();
      }

      const randomSeed = [...String(seed)].reduce(
        (total, char) => total + char.charCodeAt(0),
        1,
      );
      const random = createRandom(randomSeed);
      for (let radius = 135; radius < 254; radius += 1.5 + random() * 2.5) {
        if (random() < 0.12) continue;

        const tone = 142 + Math.floor(random() * 98);
        context.beginPath();
        context.arc(centerX, centerY, radius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(${tone},${Math.round(tone * 0.95)},${Math.round(tone * 0.84)},${0.08 + random() * 0.18})`;
        context.lineWidth = 0.5 + random() * 1.4;
        context.stroke();
      }

      context.beginPath();
      context.arc(centerX, centerY, 203, 0, Math.PI * 2);
      context.strokeStyle = "rgba(55,48,40,.65)";
      context.lineWidth = 2.5;
      context.stroke();
    },
    512,
    512,
  );
}

export function getGlowTexture() {
  return createCanvasTexture("glow", (context, canvas) => {
    const gradient = context.createRadialGradient(256, 128, 12, 256, 128, 128);
    gradient.addColorStop(0, "rgba(145,145,255,.72)");
    gradient.addColorStop(0.38, "rgba(112,112,235,.3)");
    gradient.addColorStop(1, "rgba(80,80,180,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
  });
}

export function getSunTexture() {
  return createCanvasTexture("sun", (context, canvas) => {
    const random = createRandom(8191);
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#ffd56f");
    gradient.addColorStop(0.5, "#ffb13e");
    gradient.addColorStop(1, "#f47c28");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);

    const activeRegion = context.createRadialGradient(
      164,
      112,
      8,
      164,
      112,
      68,
    );
    activeRegion.addColorStop(0, "rgba(255,244,166,.16)");
    activeRegion.addColorStop(0.55, "rgba(255,205,76,.07)");
    activeRegion.addColorStop(1, "rgba(255,170,42,0)");
    context.fillStyle = activeRegion;
    context.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 260; i += 1) {
      const x = random() * canvas.width;
      const y = random() * canvas.height;
      const brightCell = random() > 0.28;
      const radiusX = 4 + random() * 11;
      const radiusY = 2 + random() * 4;
      const cell = context.createRadialGradient(x, y, 0, x, y, radiusX);
      cell.addColorStop(
        0,
        brightCell
          ? `rgba(255,245,176,${0.08 + random() * 0.11})`
          : `rgba(151,47,12,${0.045 + random() * 0.07})`,
      );
      cell.addColorStop(1, "rgba(255,170,42,0)");
      context.fillStyle = cell;
      context.beginPath();
      context.ellipse(
        x,
        y,
        radiusX,
        radiusY,
        random() * Math.PI,
        0,
        Math.PI * 2,
      );
      context.fill();
    }
  });
}
