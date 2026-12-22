import { useEffect, useState } from "react";
import { msUntilStockholmMidnight, stockholmDay } from "../data/quiz";

// The current Stockholm day; it updates by itself when the clock passes 00:00 in Stockholm.
export function useStockholmDay(): string {
  const [day, setDay] = useState(() => stockholmDay());
  useEffect(() => {
    let timer: number;
    const schedule = () => {
      // Wake up at midnight (at most a minute ahead, in case the clock or DST shifts).
      timer = window.setTimeout(
        check,
        Math.min(msUntilStockholmMidnight() + 50, 60000),
      );
    };
    const check = () => {
      setDay(stockholmDay());
      schedule();
    };
    schedule();
    const onVisible = () => {
      if (document.visibilityState === "visible") setDay(stockholmDay());
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return day;
}
