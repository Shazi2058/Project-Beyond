import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

type PlanetTextureInput =
  | string
  | {
      id?: string;
      color?: string;
    }
  | null
  | undefined;

const textureCache = new Map<string, CanvasTexture>();

function createCanvasTexture(
  seed: string,
  painter: (
    context: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
  ) => void,
): CanvasTexture | null {
  const key = String(seed);
  const cachedTexture = textureCache.get(key);
  if (cachedTexture) return cachedTexture;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return null;

  painter(context, canvas);
  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

export function getPlanetTexture(
  planet: PlanetTextureInput,
): CanvasTexture | null {
  const id = typeof planet === "string" ? planet : planet?.id;
  const fallback =
    typeof planet === "object" && planet !== null
      ? planet.color
      : "#8aa1bd";

  return createCanvasTexture(`planet:${id || fallback}`, (context, canvas) => {
    context.fillStyle = fallback || "#8aa1bd";
    context.fillRect(0, 0, canvas.width, canvas.height);

    let seed = [...(id || "planet")].reduce(
      (total, char) => total + char.charCodeAt(0),
      0,
    );
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    if (id === "earth") {
      context.fillStyle = "#315f9f";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#4f8a55";
      for (let i = 0; i < 18; i += 1) {
        context.beginPath();
        context.arc(
          random() * 512,
          random() * 256,
          18 + random() * 42,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
      context.fillStyle = "rgba(255,255,255,.72)";
      for (let i = 0; i < 35; i += 1) {
        context.fillRect(
          random() * 512,
          random() * 256,
          30 + random() * 55,
          2 + random() * 5,
        );
      }
    } else if (
      id === "jupiter" ||
      id === "saturn" ||
      id === "venus" ||
      id === "neptune"
    ) {
      const bands = id === "jupiter" ? 18 : id === "saturn" ? 12 : 14;
      for (let i = 0; i < bands; i += 1) {
        const lightness = 18 + random() * 32;
        context.fillStyle = `hsla(${id === "neptune" ? 220 : id === "jupiter" ? 28 : 38}, ${55 + random() * 20}%, ${lightness}%, .75)`;
        context.fillRect(
          0,
          (i * canvas.height) / bands,
          canvas.width,
          canvas.height / bands + 4,
        );
      }
      if (id === "jupiter") {
        context.fillStyle = "#a84f3a";
        context.beginPath();
        context.ellipse(360, 168, 56, 22, -0.08, 0, Math.PI * 2);
        context.fill();
      }
    } else {
      for (let i = 0; i < 180; i += 1) {
        const shade = 100 + Math.floor(random() * 80);
        context.fillStyle = `rgb(${shade}, ${shade * 0.9}, ${shade * 0.75})`;
        context.beginPath();
        context.arc(
          random() * 512,
          random() * 256,
          1 + random() * 7,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
    }
  });
}

export function getRingTexture(seed = "saturn"): CanvasTexture | null {
  return createCanvasTexture(`ring:${seed}`, (context, canvas) => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#d9c18a";
    context.fillRect(0, 72, canvas.width, 112);
    context.fillStyle = "rgba(120,101,73,.55)";
    context.fillRect(0, 94, canvas.width, 18);
    context.fillStyle = "rgba(238,220,171,.75)";
    context.fillRect(0, 124, canvas.width, 22);
  });
}

export function getGlowTexture(): CanvasTexture | null {
  return createCanvasTexture("glow", (context, canvas) => {
    const gradient = context.createRadialGradient(256, 128, 20, 256, 128, 120);
    gradient.addColorStop(0, "rgba(145,145,255,.8)");
    gradient.addColorStop(0.35, "rgba(112,112,235,.35)");
    gradient.addColorStop(1, "rgba(80,80,180,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
  });
}

export function getSunTexture(): CanvasTexture | null {
  return createCanvasTexture("sun", (context, canvas) => {
    const gradient = context.createRadialGradient(256, 128, 10, 256, 128, 180);
    gradient.addColorStop(0, "#fff2a8");
    gradient.addColorStop(0.45, "#ffc44d");
    gradient.addColorStop(1, "#ef6e20");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);

    let seed = 19;
    for (let i = 0; i < 160; i += 1) {
      seed = (seed * 9301 + 49297) % 233280;
      const x = (seed / 233280) * canvas.width;
      seed = (seed * 9301 + 49297) % 233280;
      const y = (seed / 233280) * canvas.height;
      context.fillStyle = "rgba(255,130,30,.16)";
      context.beginPath();
      context.arc(x, y, 2 + (seed % 8), 0, Math.PI * 2);
      context.fill();
    }
  });
}
