import { useMemo, useRef } from "react"
import {
    useFrame,
    type RootState,
    type ThreeEvent,
} from "@react-three/fiber"
import { DoubleSide, type Mesh } from "three"
import { getPlanetTexture, getRingTexture } from "./planetTexture"

type PlanetMeshProps = {
    radius: number
    color: string
    rotationSpeed: number
    planetId?: string
    planet?: PlanetMeshPlanet
    hasRings?: boolean
    onClick?: (event: ThreeEvent<MouseEvent>) => void
    onPointerOver?: () => void
    onPointerOut?: () => void
    reducedMotion: boolean
}

type PlanetMeshPlanet = {
    id?: string
    colors?: string[]
}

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
}: PlanetMeshProps) {
    const texture = useMemo(
        () => getPlanetTexture(planet ?? planetId ?? color),
        [planet, planetId, color],
    )
    const ringTexture = useMemo(
        () => hasRings ? getRingTexture(planetId ?? "saturn") : null,
        [hasRings, planetId],
    )

    function rotatePlanet(_state: RootState, delta: number): void {
        if (meshRef.current && !reducedMotion) {
            meshRef.current.rotation.y += delta * rotationSpeed
        }
    }

    const meshRef = useRef<Mesh | null>(null)
    useFrame(rotatePlanet)
    
    return (
        <group rotation={[0.08, 0, planetId === "uranus" ? 1.7 : planetId === "saturn" ? 0.35 : 0.18]}>
            <mesh
                ref={meshRef}
                onClick={onClick}
                onPointerOver={onPointerOver}
                onPointerOut={onPointerOut}
            >
                <sphereGeometry args={[radius, 48, 48]} />
                <meshStandardMaterial
                    map={texture}
                    color={texture ? "#ffffff" : color}
                    roughness={0.82}
                    metalness={0.02}
                />
            </mesh>
            {hasRings && (
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[radius * 1.3, radius * 2.5, 96]} />
                    <meshStandardMaterial
                        map={ringTexture}
                        color="#c9b483"
                        side={DoubleSide}
                        transparent
                        opacity={0.82}
                        roughness={0.9}
                        alphaTest={0.05}
                    />
                </mesh>
            )}
        </group>
    )
}