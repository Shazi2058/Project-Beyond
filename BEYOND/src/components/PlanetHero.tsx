import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import type { Planet } from "../data/scenePlanets";
import PlanetMesh from "./PlanetMesh";

type PlanetHeroProps = {
  planet: Planet;
  reducedMotion: boolean;
};

export default function PlanetHero({ planet, reducedMotion }: PlanetHeroProps) {
  const heroRadius = 1.4;
  const rotationSpeed = reducedMotion ? 0 : 0.12;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ height: "400px" }}
    >
      <color attach="background" args={["#050816"]} />
      <Stars
        radius={80}
        depth={40}
        count={1500}
        factor={3}
        fade
        speed={reducedMotion ? 0 : 0.2}
      />
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 2, 4]} intensity={25} color="#dce8ff" />
      <PlanetMesh
        radius={heroRadius}
        color={planet.color}
        planetId={planet.id}
        planet={{ id: planet.id, colors: [planet.color] }}
        hasRings={planet.hasRings}
        rotationSpeed={rotationSpeed}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
