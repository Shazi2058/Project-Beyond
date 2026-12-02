import { useRef, useState } from "react"
import type { ThreeEvent } from "@react-three/fiber"
import type { Group } from "three"
import { useCursor } from "@react-three/drei"

type SunProps = {
  selected: boolean
  onSelect: (id: string, sunGroup: Group) => void
}

export default function Sun({ selected, onSelect }: SunProps) {
  const sunRef = useRef<Group | null>(null)
  const [hovered, setHovered] = useState(false)

  function selectSun(event: ThreeEvent<MouseEvent>): void {
    event.stopPropagation()
    if (sunRef.current !== null) onSelect("sun", sunRef.current)
  }

  function startHover(): void {
    setHovered(true)
  }

  function stopHover(): void {
    setHovered(false)
  }

  useCursor(hovered)

  return (
    <group ref={sunRef}>
      <pointLight color="#ffd27f" intensity={40} />
      <mesh
        onClick={selectSun}
        onPointerOver={startHover}
        onPointerOut={stopHover}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#ffb54a"
          emissive="#ff8500"
          emissiveIntensity={selected ? 3 : hovered ? 2.5 : 2}
        />
      </mesh>
    </group>
  )
}