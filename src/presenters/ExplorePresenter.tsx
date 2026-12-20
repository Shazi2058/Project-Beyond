import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ExploreView, type SpaceSceneProps } from "../views/ExploreView";
import SpaceScene from "../components/SpaceScene";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import {
  selectApod,
  selectCameraNonce,
  selectCatalogue,
  selectIntroSeen,
  selectIsPlanetSaved,
  selectPreferences,
  selectSelectedId,
  selectSelectedPlanet,
  selectTour,
  selectTourStops,
  selectViewMode,
} from "../model/selectors";
import { setViewMode, resetView } from "../model/planetsSlice";
import { openViewer, setIntroSeen } from "../model/uiSlice";
import {
  comparePlanets,
  leaveGrandTour,
  loadApod,
  loadPlanetImages,
  nextTourStop,
  previousTourStop,
  startGrandTour,
  togglePlanet,
  visitPlanet,
} from "../model/thunks";
import { useReducedMotion } from "../app/useReducedMotion";
import { apodToDiscovery } from "./mappers";
import type { TourCardModel } from "../types/ui";

// Connects Hussein's 3D scene to the store. (The Sun is selectable, so we read the raw selected id here.)
function ConnectedSpaceScene({
  planets,
  cameraNonce,
  viewMode,
  onSelectPlanet,
}: SpaceSceneProps) {
  const selectedId = useAppSelector(selectSelectedId);
  const showLabels = useAppSelector(selectPreferences).showLabels;
  const reducedMotion = useReducedMotion();
  const introSeen = useAppSelector(selectIntroSeen);

  return (
    <SpaceScene
      intro={!introSeen && !selectedId}
      planets={planets}
      selectedId={selectedId}
      onSelect={onSelectPlanet}
      showLabels={showLabels}
      viewMode={viewMode}
      reducedMotion={reducedMotion}
      nonce={cameraNonce}
    />
  );
}

export function ExplorePresenter() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const planets = useAppSelector(selectCatalogue);
  const selectedPlanet = useAppSelector(selectSelectedPlanet);
  const viewMode = useAppSelector(selectViewMode);
  const cameraNonce = useAppSelector(selectCameraNonce);
  const preferences = useAppSelector(selectPreferences);
  const introSeen = useAppSelector(selectIntroSeen);
  const tourState = useAppSelector(selectTour);
  const tourStops = selectTourStops();
  const apod = useAppSelector(selectApod);
  const reducedMotion = useReducedMotion();
  const selectedRawId = useAppSelector(selectSelectedId);
  const selectedId = selectedPlanet?.id ?? null;
  const isSaved = useAppSelector((state) =>
    selectedId ? selectIsPlanetSaved(state, selectedId) : false,
  );
  const selectedImage = useAppSelector((state) =>
    selectedId
      ? (state.discovery.planetImages[selectedId]?.items[0] ?? null)
      : null,
  );

  useEffect(() => {
    dispatch(loadApod());
  }, [dispatch]);

  const stop = tourState.active ? tourStops[tourState.step] : undefined;
  const tour: TourCardModel | null = stop
    ? {
        step: tourState.step,
        total: tourStops.length,
        title:
          typeof stop.title === "string"
            ? stop.title
            : `Stop ${tourState.step + 1}`,
        description: typeof stop.text === "string" ? stop.text : "",
        planetId: stop.planetId,
      }
    : null;

  const handleSelectPlanet = (planetId: string | null) => {
    dispatch(setIntroSeen(true));
    dispatch(visitPlanet(planetId));
    if (planetId && planetId !== "sun") dispatch(loadPlanetImages(planetId));
  };

  const handleCompareFromPanel = (planetId: string) => {
    const secondId = planets.find((p) => p.id !== planetId)?.id ?? planetId;
    dispatch(comparePlanets(planetId, secondId));
    navigate("/compare");
  };

  return (
    <ExploreView
      planets={planets}
      selectedPlanet={selectedPlanet}
      selectedPlanetImage={selectedImage}
      isSelectedPlanetSaved={isSaved}
      viewMode={viewMode}
      cameraNonce={cameraNonce}
      temperatureUnit={preferences.temperatureUnit}
      reducedMotion={reducedMotion}
      sunSelected={selectedRawId === "sun"}
      showIntro={
        !introSeen &&
        !selectedPlanet &&
        !tourState.active &&
        selectedRawId !== "sun"
      }
      apod={apod.data ? apodToDiscovery(apod.data) : null}
      tour={tour}
      SpaceSceneComponent={ConnectedSpaceScene}
      onStartExploring={() => dispatch(setIntroSeen(true))}
      onSelectPlanet={handleSelectPlanet}
      onChangeViewMode={(mode) => dispatch(setViewMode(mode))}
      onResetView={() => dispatch(resetView())}
      onStartTour={() => {
        dispatch(setIntroSeen(true));
        dispatch(startGrandTour());
      }}
      onNextTour={() => dispatch(nextTourStop())}
      onPrevTour={() => dispatch(previousTourStop())}
      onExitTour={() => dispatch(leaveGrandTour())}
      onOpenPlanetDetail={(planetId) => navigate(`/planets/${planetId}`)}
      onComparePlanet={handleCompareFromPanel}
      onToggleSavePlanet={(planet) => dispatch(togglePlanet(planet))}
      onOpenDiscovery={(item) => dispatch(openViewer(item))}
    />
  );
}

export default ExplorePresenter;
