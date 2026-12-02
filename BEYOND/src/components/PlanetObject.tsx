import { useRef, useState } from "react"
import {
  useFrame,
  type RootState,
  type ThreeEvent,
} from "@react-three/fiber"
import { DoubleSide, type Group } from "three"
import { useCursor, Html } from "@react-three/drei"
import type { Planet } from "../data/planets"
import PlanetMesh from "./PlanetMesh"
import PlanetGlow from "./PlanetGlow"

type PlanetObjectProps = {
  planet: Planet
  selected: boolean
  onSelect: (planetId: string, planetGroup: Group) => void
  showLabels: boolean
  viewMode: "visual" | "scale"
  reducedMotion: boolean
}

const LARGEST_PLANET_DIAMETER_KM = 139820
const LARGEST_DISPLAY_RADIUS = 0.8

export default function PlanetObject({
  planet,
  selected,
  onSelect,
  showLabels,
  viewMode,
  reducedMotion,
}: PlanetObjectProps) {
  const orbitRef = useRef<Group | null>(null)
  const planetPositionRef = useRef<Group | null>(null)
  const [hovered, setHovered] = useState(false)

  function orbitPlanet(_state: RootState, delta: number): void {
    if (orbitRef.current === null || reducedMotion) return
    orbitRef.current.rotation.y += planet.orbitSpeed * delta
  }

  function selectPlanet(event: ThreeEvent<MouseEvent>): void {
    event.stopPropagation()
    if (planetPositionRef.current != null) onSelect(planet.id, planetPositionRef.current);
  }

  function startHover(): void {
    setHovered(true)
  }

  function stopHover(): void {
    setHovered(false)
  }

  useFrame(orbitPlanet)
  useCursor(hovered)

  const displayRadius =
    viewMode === "visual"
      ? planet.radius
      : (planet.diameterKm / LARGEST_PLANET_DIAMETER_KM) *
        LARGEST_DISPLAY_RADIUS

  return (
    <group ref={orbitRef} >
      <group ref={planetPositionRef} position={[planet.orbitRadius, 0, 0]}>
        {showLabels && (
          <Html
            position={[0, displayRadius + 0.3, 0]}
            center
            style={{ pointerEvents: "none" }}
          >
            {planet.name}
          </Html>
        )}
        <PlanetGlow
          radius={displayRadius}
          strength={selected ? 1 : hovered ? 0.45 : 0}
          reducedMotion={reducedMotion}
        />
        {planet.hasRings && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry
              args={[displayRadius * 1.3, displayRadius * 2.5, 64]}
            />
            <meshStandardMaterial
              color="#c7ad7b"
              side={DoubleSide}
              transparent
              opacity={0.75}
              roughness={0.85}
            />
          </mesh>
        )}
        <PlanetMesh
          radius={displayRadius}
          color={planet.color}
          rotationSpeed={planet.rotationSpeed}
          onClick={selectPlanet}
          onPointerOver={startHover}
          onPointerOut={stopHover}
          reducedMotion={reducedMotion}
        />
      </group>
    </group>
  )
}