import { useMemo, useRef, useState } from "react";
import { useFrame, type RootState } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import { useCursor } from "@react-three/drei";
import { getSunTexture } from "./planetTexture";

type SunProps = {
  selected: boolean;
  onSelect: (id: string, sunGroup: Group) => void;
  reduced?: boolean;
};

export default function Sun({ selected, onSelect, reduced = false }: SunProps) {
  const sunRef = useRef<Group | null>(null);
  const surfaceRef = useRef<Mesh | null>(null);
  const [hovered, setHovered] = useState(false);
  const sunTexture = useMemo(() => getSunTexture(), []);

  function selectSun(event: ThreeEvent<MouseEvent>): void {
    event.stopPropagation();
    if (sunRef.current !== null) onSelect("sun", sunRef.current);
  }

  function startHover(): void {
    setHovered(true);
  }

  function stopHover(): void {
    setHovered(false);
  }

  function rotateSun(_state: RootState, delta: number): void {
    if (surfaceRef.current && !reduced) {
      surfaceRef.current.rotation.y += delta * 0.04;
    }
  }

  useFrame(rotateSun);

  useCursor(hovered);

  return (
    <group ref={sunRef}>
      <pointLight color="#ffd27f" intensity={40} />
      <mesh
        ref={surfaceRef}
        onClick={selectSun}
        onPointerOver={startHover}
        onPointerOut={stopHover}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          map={sunTexture}
          color="#ffb54a"
          emissive="#ff8500"
          emissiveIntensity={selected ? 3 : hovered ? 2.5 : 2}
        />
      </mesh>
    </group>
  );
}
