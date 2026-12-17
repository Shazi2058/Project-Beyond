import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useState } from "react"
import { DoubleSide } from "three"

const DEFAULT_RINGS = [
  { id: "c", name: "C Ring", inner: 1.55, outer: 1.78, color: "#8a7a67" },
  { id: "b", name: "B Ring", inner: 1.78, outer: 2.08, color: "#cbb889" },
  { id: "a", name: "A Ring", inner: 2.08, outer: 2.28, color: "#a99774" },
]

export default function RingCloseUp({ planet, rings = DEFAULT_RINGS, reduced = false }) {
  const [selectedId, setSelectedId] = useState(null)
  const selectedRing =
    rings.find((ring) => (ring.id || ring.name) === selectedId) || null

  return (
    <div className="scene-container">
      <Canvas camera={{ position: [0, 6, 6], fov: 42 }} dpr={[1, 1.75]}>
        <color attach="background" args={["#050816"]} />
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 6, 4]} intensity={20} />
        <mesh>
          <sphereGeometry args={[1.35, 48, 48]} />
          <meshStandardMaterial color={planet?.color || "#d6c18a"} />
        </mesh>
        {rings.map((ring) => (
          <mesh
            key={ring.id || ring.name}
            rotation={[Math.PI / 2, 0, 0]}
            onClick={(event) => {
              event.stopPropagation()
              setSelectedId(ring.id || ring.name)
            }}
          >
            <ringGeometry args={[ring.inner, ring.outer, 96]} />
            <meshStandardMaterial
              color={ring.color || "#c8b17d"}
              side={DoubleSide}
              transparent
              opacity={selectedId && selectedId !== (ring.id || ring.name) ? 0.18 : 0.9}
            />
          </mesh>
        ))}
        <OrbitControls
          enablePan={false}
          enableDamping={!reduced}
          minDistance={5}
          maxDistance={14}
        />
      </Canvas>
      {rings.length > 0 && (
        <div className="ring-selector" role="group" aria-label="Choose a ring">
          {rings.map((ring, index) => {
            const id = ring.id || ring.name || String(index)
            return (
              <button
                key={id}
                type="button"
                aria-pressed={selectedId === id}
                onClick={() => setSelectedId(id)}
              >
                {ring.name || `Ring ${index + 1}`}
              </button>
            )
          })}
        </div>
      )}
      {selectedRing && (
        <p className="visualization-caption">
          {selectedRing.name}
          {selectedRing.description ? ` — ${selectedRing.description}` : ""}
        </p>
      )}
    </div>
  )
}
