import { useMemo } from "react";
import { getPlanetTexture } from "./planetTexture";

// A small round planet picture for lists, cards and docks.
// It re-uses Hussein's planet textures (the same ones the 3D scene paints), so the planets look identical everywhere.

const urlCache = new Map<string, string>();

function textureUrl(id: string, color?: string): string | null {
  const cached = urlCache.get(id);
  if (cached) return cached;
  try {
    const texture = getPlanetTexture({ id, color });
    const canvas = texture?.image as HTMLCanvasElement | undefined;
    if (!canvas || typeof canvas.toDataURL !== "function") return null;
    const url = canvas.toDataURL("image/jpeg", 0.85);
    urlCache.set(id, url);
    return url;
  } catch {
    return null;
  }
}

interface PlanetThumbProps {
  id: string;
  color?: string;
  size?: number;
  hasRings?: boolean;
  className?: string;
}

export function PlanetThumb({
  id,
  color = "#8aa0c0",
  size = 40,
  hasRings,
  className = "",
}: PlanetThumbProps) {
  const url = useMemo(() => textureUrl(id, color), [id, color]);
  const ringed = hasRings ?? id === "saturn";
  const ball = ringed ? size * 0.56 : size;
  const offset = (size - ball) / 2;
  const ringSize = size;
  const ringBorder = Math.max(2, size * 0.075);

  return (
    <span
      className={`planet-thumb ${className}`}
      style={{ width: size, height: size, fontSize: size }}
      aria-hidden="true"
    >
      {ringed && (
        <span
          className="planet-thumb-ring back"
          style={{ width: ringSize, height: ringSize, borderWidth: ringBorder }}
        />
      )}
      <span
        className="planet-thumb-ball"
        style={{
          left: offset,
          top: offset,
          width: ball,
          height: ball,
          backgroundColor: color,
          backgroundImage: url ? `url(${url})` : undefined,
          backgroundSize: "auto 100%",
          backgroundPosition: "38% center",
        }}
      />
      {ringed && (
        <span
          className="planet-thumb-ring front"
          style={{ width: ringSize, height: ringSize, borderWidth: ringBorder }}
        />
      )}
    </span>
  );
}

export default PlanetThumb;
