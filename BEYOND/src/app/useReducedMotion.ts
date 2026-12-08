import { useEffect, useState } from "react";
import { useAppSelector } from "../model/hooks";
import { selectPreferences } from "../model/selectors";

const query = () => window.matchMedia("(prefers-reduced-motion: reduce)");

// True when the 3D scenes should not animate: the user's setting, or else the device setting.
export function useReducedMotion(): boolean {
  const motion = useAppSelector(selectPreferences).motion;
  const [system, setSystem] = useState(() => query().matches);

  useEffect(() => {
    const media = query();
    const onChange = (event: MediaQueryListEvent) => setSystem(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  if (motion === "reduce") return true;
  if (motion === "full") return false;
  return system;
}
