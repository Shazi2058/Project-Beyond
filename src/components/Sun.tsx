import { useMemo, useRef, useState } from "react";
import { useFrame, type RootState } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { BackSide, type Group, type Mesh } from "three";
import { Html, useCursor } from "@react-three/drei";
import { getSunTexture } from "./planetTexture";

type SunProps = {
  selected: boolean;
  onSelect: (id: string) => void;
  reduced?: boolean;
  tracker?: Map<string, Group>;
  focusDimmed?: boolean;
  showLabels?: boolean;
  anyFocused?: boolean;
};

export default function Sun({
  selected,
  onSelect,
  reduced = false,
  tracker,
  focusDimmed = false,
  showLabels = true,
  anyFocused = false,
}: SunProps) {
  const sunRef = useRef<Group | null>(null);
  const surfaceRef = useRef<Mesh | null>(null);
  const [hovered, setHovered] = useState(false);
  const sunTexture = useMemo(() => getSunTexture(), []);

  function selectSun(event: ThreeEvent<MouseEvent>): void {
    event.stopPropagation();
    onSelect("sun");
  }

  function startHover(): void {
    setHovered(true);
  }

  function stopHover(): void {
    setHovered(false);
  }

  function rotateSun(_state: RootState, delta: number): void {
    if (sunRef.current) {
      sunRef.current.userData.radius = 1;
      tracker?.set("sun", sunRef.current);
    }
    if (surfaceRef.current && !reduced) {
      surfaceRef.current.rotation.y += Math.min(delta, 0.05) * 0.04;
    }
  }

  useFrame(rotateSun);

  useCursor(hovered);

  return (
    <group ref={sunRef}>
      {(selected || hovered || (showLabels && !anyFocused)) && (
        <Html
          position={[0, 1.55, 0]}
          center
          className={`scene-label${selected ? " is-selected" : ""}`}
          style={{ pointerEvents: "none" }}
        >
          Sun
        </Html>
      )}
      <pointLight color="#ffd27f" intensity={40} />
      <mesh
        raycast={() => null}
        scale={focusDimmed ? 1.12 : selected ? 1.22 : 1.18}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#ff9b35"
          transparent
          opacity={selected ? 0.12 : focusDimmed ? 0.03 : 0.07}
          side={BackSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh
        ref={surfaceRef}
        scale={focusDimmed ? 0.42 : 1}
        onClick={selectSun}
        onPointerOver={startHover}
        onPointerOut={stopHover}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          map={sunTexture}
          color="#ffffff"
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
