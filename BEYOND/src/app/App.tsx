/*
  App.tsx —> connects Rafael's presenters/views to Abbasi's Redux model.
  It reads the store with typed selectors, hands the presenters plain data and a stable
  `actions` object (each action dispatches ONE thunk). Views never see Redux...
*/
import React, { lazy, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import * as select from "../model/selectors";
import * as thunks from "../model/thunks";
import { resetView, setViewMode } from "../model/planetsSlice";
import { swapComparison } from "../model/comparisonSlice";
import { setPreferences } from "../model/userSlice";
import {
  closeViewer,
  dismissToast,
  openViewer,
  setIntroSeen,
} from "../model/uiSlice";
import { TOUR_STOPS } from "../data/tour";
import type { ApodData, NasaImage, Planet } from "../model/types";
import type {
  AppUiState,
  DiscoveryItem,
  MediaCollectionState,
  PlanetItem,
  PresenterActions,
} from "../types/ui";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ImageViewer } from "../components/ImageViewer";
import { Toasts } from "../components/Toasts";
import { AppRoutes } from "./routes";
import { FEATURES } from "./features";
import { ExplorePresenter } from "../presenters/ExplorePresenter";
import { PlanetsPresenter } from "../presenters/PlanetsPresenter";
import { PlanetPresenter } from "../presenters/PlanetPresenter";
import { DiscoveriesPresenter } from "../presenters/DiscoveriesPresenter";
import { CollectionPresenter } from "../presenters/CollectionPresenter";
import { ComparePresenter } from "../presenters/ComparePresenter";
import { ProfilePresenter } from "../presenters/ProfilePresenter";

// The 3D parts are loaded only when needed, so the other pages open fast.
const SpaceSceneComponent = lazy(
  () => import("../components/SpaceSceneConnector"),
);
const PlanetHeroComponent = lazy(
  () => import("../components/PlanetHeroConnector"),
);

// --- translate between the model's NASA types and the views' DiscoveryItem ---
const imageToItem = (image: NasaImage): DiscoveryItem => ({
  id: image.id,
  title: image.title,
  description: image.description || image.explanation,
  imageUrl: image.imageUrl || image.url,
  hdUrl: image.hdUrl,
  credit: image.credit,
  date: image.date,
  source: image.source,
});

const itemToImage = (item: DiscoveryItem): NasaImage => ({
  id: item.id,
  title: item.title,
  description: item.description || item.explanation,
  imageUrl: item.imageUrl,
  hdUrl: item.hdUrl,
  credit: item.credit,
  date: item.date,
  source: item.source,
});

const apodToItem = (apod: ApodData): DiscoveryItem => ({
  id: apod.id ?? `apod-${apod.date ?? apod.title}`,
  title: apod.title,
  description: apod.explanation,
  imageUrl: apod.imageUrl,
  hdUrl: apod.hdUrl,
  credit: apod.credit,
  date: apod.date,
  source: apod.source,
  mediaType: apod.mediaType,
  isFallback: apod.isFallback,
  category: "Discovery of the day",
});

export function App() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const catalogue = useAppSelector(select.selectCatalogue);
  const selectedId = useAppSelector(select.selectSelectedId);
  const cameraNonce = useAppSelector(select.selectCameraNonce);
  const viewMode = useAppSelector(select.selectViewMode);
  const tour = useAppSelector(select.selectTour);
  const comparisonIds = useAppSelector(select.selectComparisonIds);
  const items = useAppSelector(select.selectCollectionList);
  const progress = useAppSelector(select.selectProgressView);
  const preferences = useAppSelector(select.selectPreferences);
  const apod = useAppSelector(select.selectApod);
  const search = useAppSelector(select.selectImageSearch);
  const canLoadMore = useAppSelector(select.selectCanLoadMore);
  const planetImages = useAppSelector((s) => s.discovery.planetImages);
  const savedById = useAppSelector((s) => s.collection.items);
  const toasts = useAppSelector(select.selectToasts);
  const viewer = useAppSelector(select.selectViewer);
  const viewerSaved = useAppSelector((state) =>
    viewer ? select.selectIsImageSaved(state, viewer.id) : false,
  );
  const introSeen = useAppSelector(select.selectIntroSeen);
  const user = useAppSelector(select.selectUser);
  const authMode = useAppSelector(select.selectAuthMode);
  const authStatus = useAppSelector(select.selectAuthStatus);
  const authBusy = useAppSelector(select.selectAuthBusy);
  const authError = useAppSelector(select.selectAuthError);
  const visitedPlanets = progress.explored;

  // Stable object: presenters can safely list it in effect dependencies.
  const actions: PresenterActions = useMemo(
    () => ({
      visitPlanet: (id) => dispatch(thunks.visitPlanet(id)),
      loadPlanetImages: (id) => void dispatch(thunks.loadPlanetImages(id)),
      togglePlanet: (planet) =>
        dispatch(thunks.togglePlanet(planet as unknown as Planet)),
      toggleImage: (item) => dispatch(thunks.toggleImage(itemToImage(item))),
      updateSavedNote: (id, note) => dispatch(thunks.saveNote(id, note)),
      removeSavedItem: (id) => dispatch(thunks.removeSavedItem(id)),
      comparePlanets: (a, b) => dispatch(thunks.comparePlanets(a, b)),
      swapComparison: () => dispatch(swapComparison()),
      setViewMode: (mode) => dispatch(setViewMode(mode)),
      resetView: () => dispatch(resetView()),
      markIntroSeen: (seen) => dispatch(setIntroSeen(seen)),
      startGrandTour: () => dispatch(thunks.startGrandTour()),
      nextTourStop: () => dispatch(thunks.nextTourStop()),
      previousTourStop: () => dispatch(thunks.previousTourStop()),
      leaveGrandTour: () => dispatch(thunks.leaveGrandTour()),
      openViewer: (item) => dispatch(openViewer(itemToImage(item))),
      loadApod: () => void dispatch(thunks.loadApod()),
      loadMoreImages: () => void dispatch(thunks.loadMoreImages()),
      loadStarterImages: () => void dispatch(thunks.loadStarterImages()),
      searchImages: (query, filter) =>
        void dispatch(thunks.searchImages(query, filter)),
      changePreferences: (changes) => dispatch(setPreferences(changes)),
    }),
    [dispatch],
  );

  const state: AppUiState = {
    planets: catalogue as unknown as PlanetItem[],
    selectedPlanetId: selectedId,
    visitedPlanetIds: visitedPlanets,
    comparisonIds,
    savedItems: savedById,
    preferences,
    viewMode,
    introSeen,
    tour,
    features: FEATURES,
    tourStops: TOUR_STOPS.map((stop) => ({
      planetId: stop.planetId,
      title: stop.title,
      description: stop.text,
    })),
    apod: {
      status: apod.status,
      error: apod.error,
      items: [],
      results: [],
      data: apod.data ? apodToItem(apod.data) : null,
    },
    search: {
      status: search.status,
      error: search.error,
      items: [],
      results: search.results.map(imageToItem),
      data: null,
    },
    planetImages: Object.fromEntries(
      Object.entries(planetImages).map(
        ([id, entry]): [string, MediaCollectionState] => [
          id,
          {
            status: entry.status,
            error: entry.error,
            items: entry.items.map(imageToItem),
            results: [],
            data: null,
          },
        ],
      ),
    ),
  };

  const presenters = {
    explore: (
      <ExplorePresenter
        state={state}
        actions={actions}
        onNavigate={navigate}
        SpaceSceneComponent={SpaceSceneComponent}
        cameraNonce={cameraNonce}
      />
    ),
    planets: (
      <PlanetsPresenter state={state} actions={actions} onNavigate={navigate} />
    ),
    planet: (
      <PlanetPresenter
        state={state}
        actions={actions}
        onNavigate={navigate}
        HeroComponent={PlanetHeroComponent}
      />
    ),
    discoveries: (
      <DiscoveriesPresenter
        state={state}
        actions={actions}
        canLoadMore={canLoadMore}
      />
    ),
    collection: (
      <CollectionPresenter
        items={items}
        progress={progress}
        onRemoveItem={actions.removeSavedItem}
        onSaveNote={actions.updateSavedNote}
        onOpenPlanet={(id) => navigate(`/planets/${id}`)}
        onOpenImage={(image) => dispatch(openViewer(image))}
      />
    ),
    compare: <ComparePresenter state={state} actions={actions} />,
    profile: (
      <ProfilePresenter
        progress={progress}
        preferences={preferences}
        onChangePreferences={actions.changePreferences}
        account={{
          user,
          mode: authMode,
          status: authStatus,
          busy: authBusy,
          error: authError,
          onSignIn: (email, password) =>
            void dispatch(thunks.signIn(email, password)),
          onSignUp: (email, password, name) =>
            void dispatch(thunks.signUp(email, password, name)),
          onGoogle: () => void dispatch(thunks.signInWithGoogle()),
          onSignOut: () => void dispatch(thunks.signOut()),
        }}
      />
    ),
  };

  return (
    <div className="app-shell">
      <Navigation
        userInitial={(user?.displayName ?? "A").charAt(0).toUpperCase()}
      />
      <main className="app-main">
        <AppRoutes presenters={presenters} />
      </main>
      <Footer />
      <ImageViewer
        item={viewer ? imageToItem(viewer) : null}
        saved={viewerSaved}
        onClose={() => dispatch(closeViewer())}
        onToggleSave={(item) =>
          dispatch(thunks.toggleImage(itemToImage(item)))
        }
      />
      <Toasts items={toasts} onDismiss={(id) => dispatch(dismissToast(id))} />
    </div>
  );
}

export default App;
