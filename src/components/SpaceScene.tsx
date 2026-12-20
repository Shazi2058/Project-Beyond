import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, type ComponentRef } from "react";
import type { Group } from "three";
import PlanetObject from "./PlanetObject";
import Sun from "./Sun";
import Starfield from "./Starfield";
import { CameraRig } from "./CameraRig";
import type { PlanetData } from "./planetTypes";

type PlanetObjectsProps = {
  planets: PlanetData[];
  selectedId: string | null;
  onSelect: (planetId: string | null) => void;
  showLabels: boolean;
  viewMode: "visual" | "scale";
  reducedMotion: boolean;
  tracker: Map<string, Group>;
  focusedId: string | null;
};

const LARGEST_PLANET_DIAMETER_KM = 139820;
const LARGEST_DISPLAY_RADIUS = 0.8;
const ORBIT_CLEARANCE = 0.24;
const RING_CLEARANCE = 0.5;
const INITIAL_ORBIT_ANGLES: Record<string, number> = {
  mercury: (3 * Math.PI) / 2,
  venus: Math.PI / 2,
  earth: Math.PI,
  mars: (7 * Math.PI) / 4,
  jupiter: Math.PI + Math.PI / 36,
  saturn: Math.PI + Math.PI / 12,
  uranus: (3 * Math.PI) / 2 - Math.PI / 12,
  neptune: Math.PI / 2 + Math.PI / 12,
};

function getPlanetOrbitRadii(
  planets: PlanetData[],
  viewMode: "visual" | "scale",
  orbitScale: number,
): Map<string, number> {
  const orderedPlanets = planets
    .map((planet) => {
      const displayRadius =
        viewMode === "visual"
          ? planet.radius
          : (planet.diameterKm / LARGEST_PLANET_DIAMETER_KM) *
            LARGEST_DISPLAY_RADIUS;
      const orbitRadius =
        viewMode === "scale" && planet.distanceAU !== undefined
          ? 1.6 + (Math.log1p(planet.distanceAU) / Math.log1p(30.05)) * 7.4
          : planet.orbitRadius;

      return {
        planet,
        displayRadius,
        responsiveOrbitRadius:
          orbitRadius * orbitScale + 1.5 * (1 - orbitScale),
      };
    })
    .sort((a, b) => a.responsiveOrbitRadius - b.responsiveOrbitRadius);

  const orbitRadii = new Map<string, number>();
  let previousOrbitRadius = 0;
  let previousOuterExtent = 1;

  for (const {
    planet,
    displayRadius,
    responsiveOrbitRadius,
  } of orderedPlanets) {
    const innerExtent = planet.hasRings ? displayRadius * 1.3 : displayRadius;
    const outerExtent = planet.hasRings ? displayRadius * 2.5 : displayRadius;
    const clearance = planet.hasRings ? RING_CLEARANCE : ORBIT_CLEARANCE;
    const minimumOrbitRadius =
      previousOrbitRadius + previousOuterExtent + innerExtent + clearance;
    const orbitRadius = Math.max(responsiveOrbitRadius, minimumOrbitRadius);

    orbitRadii.set(planet.id, orbitRadius);
    previousOrbitRadius = orbitRadius;
    previousOuterExtent = outerExtent;
  }

  return orbitRadii;
}

function PlanetObjects({
  planets,
  selectedId,
  onSelect,
  showLabels,
  viewMode,
  reducedMotion,
  tracker,
  focusedId,
}: PlanetObjectsProps) {
  const { size } = useThree();
  const aspect = size.height > 0 ? size.width / size.height : 1;
  const orbitScale = Math.min(1, Math.max(0.36, aspect / 1.35));
  const orbitRadii = getPlanetOrbitRadii(planets, viewMode, orbitScale);

  return planets.map((planet, index) => (
    <PlanetObject
      key={planet.id}
      planet={planet}
      selected={selectedId === planet.id}
      onSelect={onSelect}
      showLabels={showLabels}
      viewMode={viewMode}
      reducedMotion={reducedMotion}
      tracker={tracker}
      focusedId={focusedId}
      orbitRadius={orbitRadii.get(planet.id)}
      initialAngle={
        INITIAL_ORBIT_ANGLES[planet.id] ??
        (index / Math.max(planets.length, 1)) * Math.PI * 2
      }
    />
  ));
}

type SpaceSceneProps = {
  planets: PlanetData[];
  selectedId: string | null;
  onSelect: (planetId: string | null) => void;
  showLabels: boolean;
  viewMode: "visual" | "scale";
  reducedMotion?: boolean;
  reduced?: boolean;
  intro?: boolean;
  nonce?: number;
};

export default function SpaceScene({
  planets,
  selectedId,
  onSelect,
  showLabels,
  viewMode,
  reducedMotion = false,
  reduced,
  intro = false,
  nonce = 0,
}: SpaceSceneProps) {
  const reducedValue = reduced ?? reducedMotion;
  const tracker = useRef(new Map<string, Group>());
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const userControlled = useRef(false);

  return (
    <Canvas
      camera={{ position: [0, 31, 31], fov: 45, near: 0.1, far: 300 }}
      onPointerMissed={() => onSelect(null)}
      dpr={[1, 1.75]}
      className="scene-canvas"
      aria-label="Interactive 3D solar system"
      fallback={
        <div className="scene-fallback" role="status">
          This interactive solar system needs WebGL support.
        </div>
      }
    >
      <CameraRig
        reducedMotion={reducedValue}
        tracker={tracker.current}
        selectedId={selectedId}
        intro={intro}
        nonce={nonce}
        controls={controlsRef}
        userControlled={userControlled}
      />
      <color attach="background" args={["#050816"]} />
      <Starfield reduced={reducedValue} />
      <Sun
        selected={selectedId === "sun"}
        onSelect={onSelect}
        reduced={reducedValue}
        tracker={tracker.current}
        focusDimmed={selectedId !== null && selectedId !== "sun"}
        showLabels={showLabels}
        anyFocused={selectedId !== null}
      />
      <ambientLight intensity={0.4} />
      <PlanetObjects
        planets={planets}
        selectedId={selectedId}
        onSelect={onSelect}
        showLabels={showLabels}
        viewMode={viewMode}
        reducedMotion={reducedValue}
        tracker={tracker.current}
        focusedId={selectedId}
      />
      <OrbitControls
        ref={controlsRef}
        enableDamping={!reducedValue}
        minDistance={1.6}
        maxDistance={70}
        enablePan={false}
        rotateSpeed={0.65}
        zoomSpeed={0.8}
        onStart={() => {
          userControlled.current = true;
        }}
      />
    </Canvas>
  );
}
