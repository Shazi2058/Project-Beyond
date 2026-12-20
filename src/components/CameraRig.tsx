import { useFrame, useThree } from "@react-three/fiber";
import { useRef, type ComponentRef, type MutableRefObject } from "react";
import { Vector3, type Group } from "three";
import { OrbitControls } from "@react-three/drei";

type CameraControls = ComponentRef<typeof OrbitControls>;

type CameraRigProps = {
  reducedMotion: boolean;
  tracker: Map<string, Group>;
  selectedId: string | null;
  intro: boolean;
  nonce: number;
  controls: MutableRefObject<CameraControls | null>;
  userControlled: MutableRefObject<boolean>;
};

const OVERVIEW_POSITION = new Vector3(0, 25, 25);
const INTRO_POSITION = new Vector3(-6.5, 11.5, 25);
const PORTRAIT_OVERVIEW_POSITION = new Vector3(0, 60, 60);
const PORTRAIT_INTRO_POSITION = new Vector3(-4.5, 60, 60);
const OVERVIEW_TARGET = new Vector3(0, 0, 0);
const INTRO_TARGET = new Vector3(-3, 0, 0);
const PORTRAIT_INTRO_TARGET = new Vector3(-1.5, 0, 0);
const FOCUS_DIRECTION = new Vector3(0.28, 0.24, 1).normalize();

export function CameraRig({
  reducedMotion,
  tracker,
  selectedId,
  intro,
  nonce,
  controls,
  userControlled,
}: CameraRigProps) {
  const { camera, size } = useThree();
  const transitionPosition = useRef(new Vector3());
  const transitionTarget = useRef(new Vector3());
  const focusPoint = useRef(new Vector3());
  const previousFocus = useRef(new Vector3());
  const priorSelection = useRef(selectedId);
  const priorNonce = useRef(nonce);
  const priorIntro = useRef(intro);
  const priorPortrait = useRef(size.width / Math.max(size.height, 1) < 0.85);
  const isTransitioning = useRef(true);
  const hasPreviousFocus = useRef(false);

  useFrame((_state, delta) => {
    const orbitControls = controls.current;
    const trackedObject = selectedId ? (tracker.get(selectedId) ?? null) : null;
    const portrait = size.width / Math.max(size.height, 1) < 0.85;

    if (selectedId && !trackedObject) return;

    const stateChanged =
      priorSelection.current !== selectedId ||
      priorNonce.current !== nonce ||
      priorIntro.current !== intro ||
      priorPortrait.current !== portrait;

    if (stateChanged) {
      priorSelection.current = selectedId;
      priorNonce.current = nonce;
      priorIntro.current = intro;
      priorPortrait.current = portrait;
      isTransitioning.current = true;
      hasPreviousFocus.current = false;
      userControlled.current = false;
    }

    if (userControlled.current) {
      isTransitioning.current = false;
      if (trackedObject && !hasPreviousFocus.current) {
        trackedObject.getWorldPosition(previousFocus.current);
        hasPreviousFocus.current = true;
      }
    }

    if (isTransitioning.current) {
      if (trackedObject) {
        trackedObject.getWorldPosition(focusPoint.current);
        const radius = Number(trackedObject.userData.radius) || 0.7;
        transitionTarget.current.copy(focusPoint.current);
        transitionPosition.current
          .copy(FOCUS_DIRECTION)
          .multiplyScalar(Math.max(4.5, radius * 10 + 2.8))
          .add(focusPoint.current);
      } else {
        const overviewPosition = portrait
          ? PORTRAIT_OVERVIEW_POSITION
          : OVERVIEW_POSITION;
        const introPosition = portrait
          ? PORTRAIT_INTRO_POSITION
          : INTRO_POSITION;
        transitionPosition.current.copy(
          intro ? introPosition : overviewPosition,
        );
        const introTarget = portrait ? PORTRAIT_INTRO_TARGET : INTRO_TARGET;
        transitionTarget.current.copy(intro ? introTarget : OVERVIEW_TARGET);
      }

      const alpha = reducedMotion ? 1 : 1 - Math.exp(-4.5 * delta);
      camera.position.lerp(transitionPosition.current, alpha);
      if (orbitControls)
        orbitControls.target.lerp(transitionTarget.current, alpha);
      camera.lookAt(orbitControls?.target ?? transitionTarget.current);

      const positionSettled =
        camera.position.distanceToSquared(transitionPosition.current) < 0.0025;
      const targetSettled =
        !orbitControls ||
        orbitControls.target.distanceToSquared(transitionTarget.current) <
          0.0025;

      if (reducedMotion || (positionSettled && targetSettled)) {
        camera.position.copy(transitionPosition.current);
        if (orbitControls) {
          orbitControls.target.copy(transitionTarget.current);
          orbitControls.update();
        }
        camera.lookAt(transitionTarget.current);
        isTransitioning.current = false;
        if (trackedObject) {
          trackedObject.getWorldPosition(previousFocus.current);
          hasPreviousFocus.current = true;
        }
      }
      return;
    }

    if (trackedObject) {
      trackedObject.getWorldPosition(focusPoint.current);
      if (hasPreviousFocus.current) {
        const movement = focusPoint.current.sub(previousFocus.current);
        camera.position.add(movement);
        if (orbitControls) orbitControls.target.add(movement);
      }
      trackedObject.getWorldPosition(previousFocus.current);
    } else {
      hasPreviousFocus.current = false;
    }
  });

  return null;
}
