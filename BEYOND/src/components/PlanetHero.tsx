import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import PlanetMesh from "./PlanetMesh";
import type { PlanetData } from "./planetTypes";

type PlanetHeroProps = {
  planet: PlanetData;
  reducedMotion: boolean;
  height?: string;
};

export default function PlanetHero({
  planet,
  reducedMotion,
  height = "clamp(280px, 42vw, 460px)",
}: PlanetHeroProps) {
  const heroRadius = 1.4;
  const rotationSpeed = reducedMotion ? 0 : 0.12;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ width: "100%", height }}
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
        hasRings={planet.hasRings}
        rotationSpeed={rotationSpeed}
        reducedMotion={reducedMotion}
      />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping={!reducedMotion}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.82}
      />
    </Canvas>
  );
}
