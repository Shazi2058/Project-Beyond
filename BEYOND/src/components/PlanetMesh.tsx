import { useRef } from "react"
import {
    useFrame,
    type RootState,
    type ThreeEvent,
} from "@react-three/fiber"
import type { Mesh } from "three"

type PlanetMeshProps = {
    radius: number
    color: string
    rotationSpeed: number
    onClick?: (event: ThreeEvent<MouseEvent>) => void
    onPointerOver?: () => void
    onPointerOut?: () => void
    reducedMotion: boolean
}

export default function PlanetMesh({
    radius,
    color,
    rotationSpeed,
    onClick,
    onPointerOver,
    onPointerOut,
    reducedMotion,
}: PlanetMeshProps) {
    function rotatePlanet(_state: RootState, delta: number): void {
        if (meshRef.current && !reducedMotion) {
            meshRef.current.rotation.y += delta * rotationSpeed
        }
    }

    const meshRef = useRef<Mesh | null>(null)
    useFrame(rotatePlanet)
    
    return (
        <mesh
            ref={meshRef}
            onClick={onClick}
            onPointerOver={onPointerOver}
            onPointerOut={onPointerOut}
        >
            <sphereGeometry args={[radius, 32, 32]} />
            <meshStandardMaterial color={color} />
        </mesh>
    )
}