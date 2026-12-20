import { useRef, useState } from "react";
import { useFrame, type RootState, type ThreeEvent } from "@react-three/fiber";
import { DoubleSide, type Group } from "three";
import { useCursor, Html } from "@react-three/drei";
import type { PlanetData } from "./planetTypes";
import PlanetMesh from "./PlanetMesh";
import PlanetGlow from "./PlanetGlow";

type PlanetObjectProps = {
  planet: PlanetData;
  selected: boolean;
  onSelect: (planetId: string) => void;
  showLabels: boolean;
  viewMode: "visual" | "scale";
  reducedMotion: boolean;
  tracker?: Map<string, Group>;
  speedRef?: { multiplier: number };
  trackerKey?: string;
  initialAngle?: number;
  orbitRadius?: number;
  focusedId?: string | null;
};

const LARGEST_PLANET_DIAMETER_KM = 139820;
const LARGEST_DISPLAY_RADIUS = 0.8;
const ORBIT_SPEED_SCALE = 0.55;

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
  initialAngle,
  orbitRadius: suppliedOrbitRadius,
  focusedId = null,
}: PlanetObjectProps) {
  const planetPositionRef = useRef<Group | null>(null);
  const orbitAngleRef = useRef(
    initialAngle ?? planet.orbitRadius * 0.73 + planet.id.length * 0.41,
  );
  const [hovered, setHovered] = useState(false);
  const displayRadius =
    viewMode === "visual"
      ? planet.radius
      : (planet.diameterKm / LARGEST_PLANET_DIAMETER_KM) *
        LARGEST_DISPLAY_RADIUS;
  const orbitRadius = suppliedOrbitRadius ?? planet.orbitRadius;

  // Smooth Visual <-> Scale transition: the size and the orbit glide to their new values instead of jumping.
  const currentRadiusRef = useRef(displayRadius);
  const currentOrbitRef = useRef(orbitRadius);
  const sizeGroupRef = useRef<Group | null>(null);
  const ringGroupRef = useRef<Group | null>(null);

  function orbitPlanet(_state: RootState, delta: number): void {
    if (planetPositionRef.current === null) return;

    if (!reducedMotion) {
      const frameDelta = Math.min(delta, 0.05);
      orbitAngleRef.current +=
        planet.orbitSpeed *
        ORBIT_SPEED_SCALE *
        frameDelta *
        (speedRef?.multiplier ?? 1);
    }

    const ease = reducedMotion ? 1 : 1 - Math.exp(-3.2 * Math.min(delta, 0.05));
    currentRadiusRef.current +=
      (displayRadius - currentRadiusRef.current) * ease;
    currentOrbitRef.current += (orbitRadius - currentOrbitRef.current) * ease;
    if (Math.abs(displayRadius - currentRadiusRef.current) < 0.0005)
      currentRadiusRef.current = displayRadius;
    if (Math.abs(orbitRadius - currentOrbitRef.current) < 0.0005)
      currentOrbitRef.current = orbitRadius;
    sizeGroupRef.current?.scale.setScalar(
      currentRadiusRef.current / displayRadius,
    );
    ringGroupRef.current?.scale.setScalar(
      currentOrbitRef.current / Math.max(orbitRadius, 0.001),
    );

    const angle = orbitAngleRef.current;
    const currentOrbit = currentOrbitRef.current;
    planetPositionRef.current.position.set(
      Math.cos(angle) * currentOrbit,
      0,
      Math.sin(angle) * currentOrbit,
    );

    if (tracker) {
      planetPositionRef.current.userData.radius = currentRadiusRef.current;
      tracker.set(trackerKey ?? planet.id, planetPositionRef.current);
    }
  }

  function selectPlanet(event: ThreeEvent<MouseEvent>): void {
    event.stopPropagation();
    onSelect(planet.id);
  }

  function startHover(): void {
    setHovered(true);
  }

  function stopHover(): void {
    setHovered(false);
  }

  useFrame(orbitPlanet, -1);
  useCursor(hovered);

  const startingAngle = orbitAngleRef.current;
  const isContextPlanet = focusedId !== null && focusedId !== planet.id;
  const focusScale = isContextPlanet ? 0.42 : 1;

  return (
    <group>
      <group ref={ringGroupRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}>
          <ringGeometry
            args={[Math.max(0, orbitRadius - 0.012), orbitRadius + 0.012, 128]}
          />
          <meshBasicMaterial
            color="#647db5"
            transparent
            opacity={selected ? 0.42 : isContextPlanet ? 0.13 : 0.3}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>
      <group
        ref={planetPositionRef}
        position={[
          Math.cos(startingAngle) * orbitRadius,
          0,
          Math.sin(startingAngle) * orbitRadius,
        ]}
      >
        {(selected || hovered || (showLabels && !focusedId)) && (
          <Html
            position={[0, displayRadius + 0.3, 0]}
            center
            className={`scene-label${selected ? " is-selected" : ""}`}
            style={{ pointerEvents: "none" }}
          >
            {planet.name}
          </Html>
        )}
        <group ref={sizeGroupRef}>
          <PlanetGlow
            radius={displayRadius * focusScale}
            strength={isContextPlanet ? 0 : selected ? 1 : hovered ? 0.45 : 0}
            reducedMotion={reducedMotion}
          />
          <mesh
            onClick={selectPlanet}
            onPointerOver={startHover}
            onPointerOut={stopHover}
          >
            <sphereGeometry
              args={[Math.max(displayRadius * focusScale, 0.11), 16, 16]}
            />
            <meshBasicMaterial
              transparent
              opacity={0}
              colorWrite={false}
              depthWrite={false}
            />
          </mesh>
          <PlanetMesh
            radius={displayRadius}
            color={planet.color}
            planetId={planet.id}
            hasRings={planet.hasRings}
            focusScale={focusScale}
            rotationSpeed={planet.rotationSpeed}
            onClick={selectPlanet}
            onPointerOver={startHover}
            onPointerOut={stopHover}
            reducedMotion={reducedMotion}
          />
        </group>
      </group>
    </group>
  );
}
