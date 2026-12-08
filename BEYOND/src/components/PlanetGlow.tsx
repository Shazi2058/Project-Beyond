import { useRef } from "react";
import { useFrame, type RootState } from "@react-three/fiber";
import {
  AdditiveBlending,
  BackSide,
  MathUtils,
  type MeshBasicMaterial,
} from "three";

type PlanetGlowProps = {
  radius: number;
  strength: number;
  reducedMotion: boolean;
};

export default function PlanetGlow({
  radius,
  strength,
  reducedMotion,
}: PlanetGlowProps) {
  const materialRef = useRef<MeshBasicMaterial | null>(null);

  function fadeGlow(_state: RootState, delta: number): void {
    if (materialRef.current === null) return;

    const targetOpacity = strength * 0.35;
    materialRef.current.opacity = reducedMotion
      ? targetOpacity
      : MathUtils.damp(materialRef.current.opacity, targetOpacity, 8, delta);
  }

  useFrame(fadeGlow);

  function ignoreRaycast(): void {}

  return (
    <mesh scale={1.35} raycast={ignoreRaycast}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshBasicMaterial
        ref={materialRef}
        color="#8585ff"
        transparent
        opacity={0}
        blending={AdditiveBlending}
        side={BackSide}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
