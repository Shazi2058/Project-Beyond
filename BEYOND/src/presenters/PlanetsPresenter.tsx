import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { PlanetsView } from "../views/PlanetsView";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import { selectCatalogue, selectCollectionList } from "../model/selectors";
import { togglePlanet } from "../model/thunks";

export function PlanetsPresenter() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const planets = useAppSelector(selectCatalogue);
  const collection = useAppSelector(selectCollectionList);

  const savedPlanetIds = useMemo(
    () =>
      new Set(
        collection
          .filter((entry) => entry.objectType === "planet")
          .map((entry) => entry.objectId),
      ),
    [collection],
  );

  return (
    <PlanetsView
      planets={planets}
      savedPlanetIds={savedPlanetIds}
      onOpenPlanet={(planetId) => navigate(`/planets/${planetId}`)}
      onToggleSave={(planet) => dispatch(togglePlanet(planet))}
      onComparePlanets={() => navigate("/compare")}
    />
  );
}

export default PlanetsPresenter;
