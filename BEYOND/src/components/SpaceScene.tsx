import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Planet } from "../data/scenePlanets";
import PlanetObject from "./PlanetObject";
import Sun from "./Sun";
import Starfield from "./Starfield";
import { CameraRig } from "./CameraRig";
import { useState, useRef, useEffect } from "react";
import type { Group } from "three";

type SpaceSceneProps = {
  planets: Planet[];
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
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  function renderPlanet(planet: Planet) {
    return (
      <PlanetObject
        key={planet.id}
        planet={planet}
        selected={selectedId === planet.id}
        onSelect={handlePlanetSelect}
        showLabels={showLabels}
        viewMode={viewMode}
        reducedMotion={reducedValue}
        tracker={tracker.current}
      />
    );
  }

  function handlePlanetSelect(planetId: string, planetGroup: Group): void {
    onSelect(planetId);
    setFocusObject(planetGroup);
  }

  const [focusObject, setFocusObject] = useState<Group | null>(null);

  // "Reset view" (nonce changes) forgets the Sun focus so the camera flies back to the overview.
  useEffect(
    function resetFocusOnNonce() {
      setFocusObject(null);
    },
    [nonce],
  );

  function clearSelection(): void {
    onSelect(null);
    setFocusObject(null);
  }

  return (
    <Canvas
      camera={{ position: [12, 14, 24], fov: 50 }}
      onPointerMissed={clearSelection}
      dpr={[1, 1.75]}
      className="scene-canvas"
    >
      <CameraRig
        focusObject={selectedId ? null : focusObject}
        reducedMotion={reducedValue}
        tracker={tracker.current}
        selectedId={selectedId}
        intro={intro}
        nonce={nonce}
        controls={controlsRef}
      />
      <color attach="background" args={["#050816"]} />
      <Starfield reduced={reducedValue} />
      <Sun
        selected={selectedId === "sun"}
        onSelect={handlePlanetSelect}
        reduced={reducedValue}
      />
      <ambientLight intensity={0.4} />
      {planets.map(renderPlanet)}
      <OrbitControls
        ref={controlsRef}
        enableDamping
        minDistance={4}
        maxDistance={30}
      />
    </Canvas>
  );
}
