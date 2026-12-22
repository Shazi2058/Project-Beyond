import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, useCursor } from "@react-three/drei";
import { useRef, useState } from "react";
import { DoubleSide, type Group } from "three";

export type MoonData = {
  id?: string;
  name?: string;
  color?: string;
  radius?: number;
  orbitRadius?: number;
  orbitSpeed?: number;
  description?: string;
};

type MoonProps = {
  moon: MoonData;
  index: number;
  selected: boolean;
  reduced: boolean;
  onSelect: (id: string) => void;
};

function Moon({ moon, index, selected, reduced, onSelect }: MoonProps) {
  const [hovered, setHovered] = useState(false);
  const id = moon.id || moon.name || String(index);
  const distance = Number(moon.orbitRadius) || 2 + index * 0.9;
  const orbitSpeed = Number(moon.orbitSpeed) || 0.38 / (index + 1);
  const orbitRef = useRef<Group | null>(null);

  useFrame((_state, delta) => {
    if (orbitRef.current && !reduced) {
      orbitRef.current.rotation.y += orbitSpeed * delta;
    }
  });

  useCursor(hovered);

  return (
    <>
      <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}>
        <ringGeometry args={[distance - 0.012, distance + 0.012, 96]} />
        <meshBasicMaterial
          color="#7480a8"
          transparent
          opacity={selected ? 0.42 : 0.2}
          side={DoubleSide}
        />
      </mesh>
      <group ref={orbitRef} rotation={[0, index * 2.399, 0]}>
        <mesh
          position={[distance, 0, 0]}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(id);
          }}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[Number(moon.radius) || 0.1, 20, 20]} />
          <meshStandardMaterial
            color={moon.color || "#b8c2d7"}
            emissive={selected ? "#6978ff" : "#000000"}
            emissiveIntensity={selected ? 0.45 : 0}
          />
        </mesh>
        {selected && (
          <Html position={[distance, 0.22, 0]} center>
            <div className="scene-label is-selected">
              {moon.name || moon.id}
            </div>
          </Html>
        )}
      </group>
    </>
  );
}

type MoonOrbitsProps = {
  planet?: { color?: string };
  moons?: MoonData[];
  reduced?: boolean;
};

export default function MoonOrbits({
  planet,
  moons = [],
  reduced = false,
}: MoonOrbitsProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeId = selectedId ?? (moons[0]?.id || moons[0]?.name);
  const selectedMoon =
    moons.find((moon) => (moon.id || moon.name) === activeId) ||
    moons[0] ||
    null;

  return (
    <div className="scene-container">
      <Canvas camera={{ position: [0, 8, 10], fov: 42 }} dpr={[1, 1.75]}>
        <color attach="background" args={["#050816"]} />
        <ambientLight intensity={0.7} />
        <pointLight position={[4, 6, 5]} intensity={20} />
        <mesh>
          <sphereGeometry args={[1.15, 32, 32]} />
          <meshStandardMaterial color={planet?.color || "#b9c3d2"} />
        </mesh>
        {moons.map((moon, index) => {
          const id = moon.id || moon.name || String(index);
          return (
            <Moon
              key={id}
              moon={moon}
              index={index}
              selected={activeId === id}
              reduced={reduced}
              onSelect={setSelectedId}
            />
          );
        })}
        <OrbitControls
          enablePan={false}
          enableDamping={!reduced}
          minDistance={5}
          maxDistance={16}
        />
      </Canvas>
      {moons.length > 0 ? (
        <div className="moon-selector" role="group" aria-label="Choose a moon">
          {moons.map((moon, index) => {
            const id = moon.id || moon.name || String(index);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={activeId === id}
                onClick={() => setSelectedId(id)}
              >
                {moon.name || moon.id || `Moon ${index + 1}`}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="visualization-caption">
          Moon data is supplied by the parent component.
        </p>
      )}
      {selectedMoon?.description && (
        <p className="visualization-caption">{selectedMoon.description}</p>
      )}
    </div>
  );
}
