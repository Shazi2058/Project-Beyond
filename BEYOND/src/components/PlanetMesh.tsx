import { useMemo, useRef } from "react";
import { useFrame, type RootState, type ThreeEvent } from "@react-three/fiber";
import { BackSide, DoubleSide, MathUtils, type Group, type Mesh } from "three";
import {
  getEarthCloudTexture,
  getPlanetTexture,
  getRingTexture,
  getSunTexture,
} from "./planetTexture";

type PlanetMeshProps = {
  radius: number;
  color: string;
  rotationSpeed: number;
  planetId?: string;
  planet?: PlanetMeshPlanet;
  hasRings?: boolean;
  focusScale?: number;
  onClick?: (event: ThreeEvent<MouseEvent>) => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
  reducedMotion: boolean;
};

type PlanetMeshPlanet = {
  id?: string;
  color?: string;
  colors?: string[];
};

export default function PlanetMesh({
  radius,
  color,
  rotationSpeed,
  onClick,
  onPointerOver,
  onPointerOut,
  reducedMotion,
  planetId,
  planet,
  hasRings = false,
  focusScale = 1,
}: PlanetMeshProps) {
  const meshRef = useRef<Mesh | null>(null);
  const cloudRef = useRef<Mesh | null>(null);
  const tiltedGroupRef = useRef<Group | null>(null);
  const isSun = planetId === "sun";
  const isEarth = planetId === "earth";
  const texture = useMemo(
    () =>
      isSun
        ? getSunTexture()
        : getPlanetTexture(planet ?? { id: planetId, color }),
    [planet, planetId, color, isSun],
  );
  const ringTexture = useMemo(
    () => (hasRings ? getRingTexture(planetId ?? "saturn") : null),
    [hasRings, planetId],
  );
  const cloudTexture = useMemo(
    () => (isEarth ? getEarthCloudTexture() : null),
    [isEarth],
  );

  function animatePlanet(_state: RootState, delta: number): void {
    const frameDelta = Math.min(delta, 0.05);

    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y += frameDelta * rotationSpeed;
    }

    if (cloudRef.current && !reducedMotion) {
      cloudRef.current.rotation.y += frameDelta * rotationSpeed * 0.96;
    }

    if (tiltedGroupRef.current) {
      const scale = reducedMotion
        ? focusScale
        : MathUtils.damp(
            tiltedGroupRef.current.scale.x,
            focusScale,
            5,
            frameDelta,
          );
      tiltedGroupRef.current.scale.setScalar(scale);
    }
  }

  useFrame(animatePlanet);

  return (
    <group
      ref={tiltedGroupRef}
      rotation={[
        0.08,
        0,
        planetId === "uranus" ? 1.7 : planetId === "saturn" ? 0.35 : 0.18,
      ]}
    >
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        <sphereGeometry args={[radius, 48, 48]} />
        {isSun ? (
          <meshBasicMaterial map={texture} color="#ffffff" toneMapped={false} />
        ) : (
          <meshStandardMaterial
            map={texture}
            color={texture ? "#ffffff" : color}
            emissive={isEarth ? "#31566b" : "#000000"}
            emissiveMap={isEarth ? texture : null}
            emissiveIntensity={isEarth ? 0.12 : 0}
            roughness={isEarth ? 0.62 : 0.82}
            metalness={0.02}
          />
        )}
      </mesh>
      {isEarth && cloudTexture && (
        <mesh ref={cloudRef} raycast={() => null} scale={1.012}>
          <sphereGeometry args={[radius, 48, 48]} />
          <meshBasicMaterial
            map={cloudTexture}
            color="#3d7390"
            transparent
            opacity={0.36}
            alphaTest={0.025}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}
      {isEarth && (
        <mesh raycast={() => null} scale={1.04}>
          <sphereGeometry args={[radius, 48, 48]} />
          <meshBasicMaterial
            color="#54aaff"
            side={BackSide}
            transparent
            opacity={0.13}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}
      {hasRings && (
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          onClick={onClick}
          onPointerOver={onPointerOver}
          onPointerOut={onPointerOut}
        >
          <ringGeometry args={[radius * 1.3, radius * 2.5, 192]} />
          <meshStandardMaterial
            map={ringTexture}
            color="#ffffff"
            side={DoubleSide}
            transparent
            opacity={0.92}
            roughness={0.96}
            alphaTest={0.03}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}
