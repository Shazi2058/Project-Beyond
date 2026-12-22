import { useEffect, useMemo, useRef } from "react";
import { useFrame, type RootState } from "@react-three/fiber";
import {
  AdditiveBlending,
  BackSide,
  Color,
  MathUtils,
  ShaderMaterial,
} from "three";

type PlanetGlowProps = {
  radius: number;
  strength: number;
  reducedMotion: boolean;
};

export default function PlanetGlow({
  radius,
  strength,
  reducedMotion,
}: PlanetGlowProps) {
  const materialRef = useRef<ShaderMaterial | null>(null);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: {
          glowOpacity: { value: 0 },
          glowColor: { value: new Color("#3295ff") },
        },
        vertexShader: `
          varying vec3 viewNormal;
          varying vec3 viewPosition;
          void main() {
            vec4 positionView = modelViewMatrix * vec4(position, 1.0);
            viewNormal = normalize(normalMatrix * normal);
            viewPosition = positionView.xyz;
            gl_Position = projectionMatrix * positionView;
          }
        `,
        fragmentShader: `
          uniform float glowOpacity;
          uniform vec3 glowColor;
          varying vec3 viewNormal;
          varying vec3 viewPosition;
          void main() {
            float rim = pow(1.0 - max(dot(normalize(viewNormal), normalize(-viewPosition)), 0.0), 4.5);
            float alpha = rim * glowOpacity;
            gl_FragColor = vec4(glowColor, alpha);
          }
        `,
        transparent: true,
        blending: AdditiveBlending,
        side: BackSide,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );

  useEffect(() => () => material.dispose(), [material]);

  function fadeGlow(_state: RootState, delta: number): void {
    if (!materialRef.current) return;
    const targetOpacity = strength * 0.2;
    materialRef.current.uniforms.glowOpacity.value = reducedMotion
      ? targetOpacity
      : MathUtils.damp(
          materialRef.current.uniforms.glowOpacity.value,
          targetOpacity,
          8,
          delta,
        );
  }

  useFrame(fadeGlow);

  return (
    <mesh scale={1.06} raycast={() => null}>
      <sphereGeometry args={[radius, 32, 32]} />
      <primitive ref={materialRef} object={material} attach="material" />
    </mesh>
  );
}
