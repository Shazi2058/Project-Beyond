import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MOONS } from "../data/moons";
import { RING_TEXT } from "../data/rings";
import { PlanetView } from "../views/PlanetView";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import {
  selectCatalogue,
  selectIsPlanetSaved,
  selectPreferences,
} from "../model/selectors";
import {
  comparePlanets,
  loadPlanetImages,
  togglePlanet,
} from "../model/thunks";
import { openViewer } from "../model/uiSlice";
import { useReducedMotion } from "../app/useReducedMotion";

export function PlanetPresenter() {
  const { planetId } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const planets = useAppSelector(selectCatalogue);
  const preferences = useAppSelector(selectPreferences);
  const reducedMotion = useReducedMotion();
  const planet = planets.find((item) => item.id === planetId) ?? null;
  const saved = useAppSelector((state) =>
    planet ? selectIsPlanetSaved(state, planet.id) : false,
  );
  const images = useAppSelector((state) =>
    planet ? state.discovery.planetImages[planet.id]?.items : undefined,
  );

  useEffect(() => {
    if (planet) dispatch(loadPlanetImages(planet.id));
  }, [dispatch, planet]);

  return (
    <PlanetView
      planet={planet}
      planets={planets}
      images={images ?? []}
      moons={planet ? (MOONS[planet.id] ?? []) : []}
      ringText={planet ? RING_TEXT[planet.id] : undefined}
      onOpenPlanet={(id) => navigate(`/planets/${id}`)}
      saved={saved}
      temperatureUnit={preferences.temperatureUnit}
      reducedMotion={reducedMotion}
      onBack={() => navigate("/planets")}
      onToggleSave={(item) => dispatch(togglePlanet(item))}
      onCompare={(id) => {
        const secondId = planets.find((item) => item.id !== id)?.id ?? id;
        dispatch(comparePlanets(id, secondId));
        navigate("/compare");
      }}
      onOpenImage={(item) => dispatch(openViewer(item))}
    />
  );
}

export default PlanetPresenter;
