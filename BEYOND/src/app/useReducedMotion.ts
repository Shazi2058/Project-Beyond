import { useEffect, useState } from "react";
import { useAppSelector } from "../model/hooks";

/*
  True when the 3D scene and animations should stay calm: the user chose "reduce" in the settings,
  or chose "system" and the device asks for reduced motion.
*/
export function useReducedMotion(): boolean {
  const motion = useAppSelector((state) => state.user.preferences.motion);
  const [systemReduced, setSystemReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setSystemReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return motion === "reduce" || (motion === "system" && systemReduced);
}
