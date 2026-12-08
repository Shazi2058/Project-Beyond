import { useRef, useState } from "react";
import { useFrame, type RootState, type ThreeEvent } from "@react-three/fiber";
import type { Group } from "three";
import { useCursor, Html } from "@react-three/drei";
import type { Planet } from "../data/scenePlanets";
import PlanetMesh from "./PlanetMesh";
import PlanetGlow from "./PlanetGlow";

type PlanetObjectProps = {
  planet: Planet;
  selected: boolean;
  onSelect: (planetId: string, planetGroup: Group) => void;
  showLabels: boolean;
  viewMode: "visual" | "scale";
  reducedMotion: boolean;
  tracker?: Map<string, Group>;
  speedRef?: { multiplier: number };
  trackerKey?: string;
};

const LARGEST_PLANET_DIAMETER_KM = 139820;
const LARGEST_DISPLAY_RADIUS = 0.8;

export default function PlanetObject({
  planet,
  selected,
  onSelect,
  showLabels,
  viewMode,
  reducedMotion,
  tracker,
  speedRef,
  trackerKey,
}: PlanetObjectProps) {
  const planetPositionRef = useRef<Group | null>(null);
  const orbitAngleRef = useRef(
    planet.orbitRadius * 0.73 + planet.id.length * 0.41,
  );
  const [hovered, setHovered] = useState(false);

  function orbitPlanet(_state: RootState, delta: number): void {
    if (planetPositionRef.current === null) return;

    if (!reducedMotion) {
      orbitAngleRef.current +=
        planet.orbitSpeed * delta * (speedRef?.multiplier ?? 1);
    }

    const angle = orbitAngleRef.current;
    planetPositionRef.current.position.set(
      Math.cos(angle) * planet.orbitRadius,
      0,
      Math.sin(angle) * planet.orbitRadius,
    );

    if (tracker)
      tracker.set(trackerKey ?? planet.id, planetPositionRef.current);
  }

  function selectPlanet(event: ThreeEvent<MouseEvent>): void {
    event.stopPropagation();
    if (planetPositionRef.current != null)
      onSelect(planet.id, planetPositionRef.current);
  }

  function startHover(): void {
    setHovered(true);
  }

  function stopHover(): void {
    setHovered(false);
  }

  useFrame(orbitPlanet);
  useCursor(hovered);

  const displayRadius =
    viewMode === "visual"
      ? planet.radius
      : (planet.diameterKm / LARGEST_PLANET_DIAMETER_KM) *
        LARGEST_DISPLAY_RADIUS;

  return (
    <group>
      <group ref={planetPositionRef} position={[planet.orbitRadius, 0, 0]}>
        {showLabels && (
          <Html
            position={[0, displayRadius + 0.3, 0]}
            center
            zIndexRange={[5, 0]}
            className={`scene-label${selected ? " is-selected" : ""}`}
            style={{ pointerEvents: "none" }}
          >
            {planet.name}
          </Html>
        )}
        <PlanetGlow
          radius={displayRadius}
          strength={selected ? 1 : hovered ? 0.45 : 0}
          reducedMotion={reducedMotion}
        />
        <PlanetMesh
          radius={displayRadius}
          color={planet.color}
          planetId={planet.id}
          planet={{ id: planet.id, colors: [planet.color] }}
          hasRings={planet.hasRings}
          rotationSpeed={planet.rotationSpeed}
          onClick={selectPlanet}
          onPointerOver={startHover}
          onPointerOut={stopHover}
          reducedMotion={reducedMotion}
        />
      </group>
    </group>
  );
}
