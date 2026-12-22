import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import { selectTour, selectTourStops } from "../model/selectors";
import {
  leaveGrandTour,
  nextTourStop,
  previousTourStop,
} from "../model/thunks";
import type { TourCardModel } from "../types/ui";

// The Grand Tour as the layout needs it. Every stop belongs to a page: the planets
// and the welcome stop live on Explore ("/"), the other stops have their own path.
// When the step changes, this hook takes the visitor to that page.
export function useTour() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const tourState = useAppSelector(selectTour);
  const stops = selectTourStops();
  const stop = tourState.active ? stops[tourState.step] : undefined;

  // Remember where we are without re-running the effect when the visitor browses on their own.
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  useEffect(() => {
    if (!tourState.active) return;
    const current = stops[tourState.step];
    if (!current) return;
    const target = typeof current.path === "string" ? current.path : "/";
    const here = pathRef.current === "/explore" ? "/" : pathRef.current;
    if (here !== target) navigate(target);
    // Only a change of step (or starting the tour) moves the visitor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourState.active, tourState.step]);

  const tour: TourCardModel | null = stop
    ? {
        step: tourState.step,
        total: stops.length,
        title:
          typeof stop.title === "string"
            ? stop.title
            : `Stop ${tourState.step + 1}`,
        description: typeof stop.text === "string" ? stop.text : "",
        planetId: stop.planetId,
      }
    : null;

  return {
    tour,
    onNext: () => dispatch(nextTourStop()),
    onPrevious: () => dispatch(previousTourStop()),
    onExit: () => dispatch(leaveGrandTour()),
    onOpenPlanet: (planetId: string) => {
      dispatch(leaveGrandTour());
      navigate(`/planets/${planetId}`);
    },
    onExplore: pathname === "/" || pathname === "/explore",
  };
}
