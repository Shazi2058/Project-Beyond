import { Stars } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

type StarfieldProps = {
  reduced: boolean;
};

export default function Starfield({ reduced }: StarfieldProps) {
  const groupRef = useRef<Group | null>(null);
  const { pointer } = useThree();

  useFrame((_state, delta) => {
    if (!groupRef.current || reduced) return;
    groupRef.current.rotation.y += delta * 0.002;
    groupRef.current.rotation.x +=
      (pointer.y * 0.025 - groupRef.current.rotation.x) *
      Math.min(delta * 2, 1);
  });

  return (
    <group ref={groupRef}>
      <Stars
        radius={100}
        depth={50}
        count={2500}
        factor={4}
        saturation={0}
        fade
        speed={reduced ? 0 : 1}
      />
    </group>
  );
}
