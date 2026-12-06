import { Canvas } from "@react-three/fiber"
import { Html, OrbitControls } from "@react-three/drei"
import { useState } from "react"
import * as THREE from "three"

export default function MoonOrbits({ planet, moons = [], reduced = false }) {
  const [selectedId, setSelectedId] = useState(null)
  const selectedMoon =
    moons.find((moon) => moon.id === selectedId) || moons[0] || null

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
          const distance = 2 + index * 0.9
          const angle = (index / Math.max(moons.length, 1)) * Math.PI * 2
          return (
            <group
              key={moon.id || moon.name || index}
              position={[
                Math.cos(angle) * distance,
                0,
                Math.sin(angle) * distance,
              ]}
            >
              <mesh
                onClick={(event) => {
                  event.stopPropagation()
                  setSelectedId(moon.id || moon.name)
                }}
              >
                <sphereGeometry args={[0.09 + index * 0.012, 16, 16]} />
                <meshStandardMaterial
                  color={moon.color || "#aeb5c2"}
                  emissive={selectedId === (moon.id || moon.name) ? "#747cff" : "#000000"}
                  emissiveIntensity={0.6}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[distance - 0.01, distance + 0.01, 64]} />
                <meshBasicMaterial
                  color="#62719a"
                  transparent
                  opacity={0.22}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          )
        })}
        {selectedMoon && (
          <Html position={[0, 2.2, 0]} center>
            <div className="scene-label is-selected">
              {selectedMoon.name || selectedMoon.id}
            </div>
          </Html>
        )}
        <OrbitControls
          enablePan={false}
          enableDamping={!reduced}
          minDistance={5}
          maxDistance={16}
        />
      </Canvas>
      {selectedMoon?.description && <p>{selectedMoon.description}</p>}
    </div>
  )
}
