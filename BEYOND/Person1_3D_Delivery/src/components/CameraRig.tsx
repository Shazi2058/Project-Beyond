import { Vector3, type Group } from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import { useEffect, useRef, type MutableRefObject } from 'react'

interface CameraRigProps {
  focusObject: Group | null
  reducedMotion: boolean
  tracker?: Map<string, Group>
  selectedId?: string | null
  intro?: boolean
  nonce?: number
  controls?: MutableRefObject<{ target: Vector3 } | null>
}

const OVERVIEW_POSITION = new Vector3(0, 20, 50); // std pos
const OVERVIEW_TARGET = new Vector3(0, 0, 0);     // center
const FOCUS_OFFSET = new Vector3(0, 3, 10); // so we dont go inside the planet
const INTRO_POSITION = new Vector3(-28, 18, 44);

export function CameraRig({ 
  focusObject,
  reducedMotion,
  tracker,
  selectedId,
  intro = false,
  nonce = 0,
  controls,
 }: CameraRigProps) {
    const {camera} = useThree(); // take camera from useThree

    const focusPoint = useRef(new Vector3())

    const targetPosition = useRef(new Vector3());
    const currentLookAt = useRef(new Vector3());
    const nonceRef = useRef(nonce)

    useEffect(function syncCameraNonce() {
      nonceRef.current = nonce
    }, [nonce])

    useFrame((_state, delta) => {
        const focusAlpha = 1 - Math.exp(-4 * delta);
        const overviewAlpha = 1 - Math.exp(-2 * delta);
        void nonceRef.current
    const trackedObject =
      focusObject ?? (selectedId ? tracker?.get(selectedId) ?? null : null)

    if (trackedObject !== null) {
      trackedObject.getWorldPosition(focusPoint.current)

      targetPosition.current.copy(focusPoint.current).add(FOCUS_OFFSET);

      if (reducedMotion) {
        camera.position.copy(targetPosition.current)
        currentLookAt.current.copy(focusPoint.current)
      }
      else {
        camera.position.lerp(targetPosition.current, focusAlpha);
        currentLookAt.current.lerp(focusPoint.current, focusAlpha);
      }
      if (controls?.current) {
        controls.current.target.lerp(focusPoint.current, focusAlpha)
      }
    }
    else
    {
      const overviewPosition = intro ? INTRO_POSITION : OVERVIEW_POSITION
      if (reducedMotion) {
        camera.position.copy(overviewPosition)
        currentLookAt.current.copy(OVERVIEW_TARGET)
      }
      else {
      camera.position.lerp(overviewPosition, overviewAlpha);
      currentLookAt.current.lerp(OVERVIEW_TARGET, overviewAlpha);
      }
 
    }

    if (controls?.current && trackedObject === null) {
      controls.current.target.lerp(OVERVIEW_TARGET, overviewAlpha)
    }
    camera.lookAt(currentLookAt.current);
    });

    return null;
}