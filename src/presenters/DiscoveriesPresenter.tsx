import { useEffect, useMemo } from "react";
import { DiscoveriesView } from "../views/DiscoveriesView";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import {
  selectApod,
  selectCanLoadMore,
  selectImageSearch,
  selectProgressLoaded,
  selectQuizProgress,
  selectUser,
  selectSavedImageIds,
} from "../model/selectors";
import {
  loadApod,
  loadMoreImages,
  loadStarterImages,
  searchImages,
  toggleImage,
} from "../model/thunks";
import { openViewer } from "../model/uiSlice";
import { quizAnswered } from "../model/progressSlice";
import { apodToDiscovery } from "./mappers";
import type { DiscoveryItem } from "../types/ui";

export function DiscoveriesPresenter() {
  const dispatch = useAppDispatch();
  const apod = useAppSelector(selectApod);
  const search = useAppSelector(selectImageSearch);
  const canLoadMore = useAppSelector(selectCanLoadMore);
  const user = useAppSelector(selectUser);
  const quizProgress = useAppSelector(selectQuizProgress);
  const progressLoaded = useAppSelector(selectProgressLoaded);
  const savedImageIds = useAppSelector(selectSavedImageIds);
  const planetImages = useAppSelector((state) => state.discovery.planetImages);

  useEffect(() => {
    dispatch(loadApod());
    dispatch(loadStarterImages());
  }, [dispatch]);

  const apodItem = useMemo(
    () => (apod.data ? apodToDiscovery(apod.data) : null),
    [apod.data],
  );
  const savedIds = useMemo(
    () => new Set(Object.keys(savedImageIds)),
    [savedImageIds],
  );

  // Search results when the user searched; otherwise the picture of the day and the planet pictures loaded so far.
  const items: DiscoveryItem[] = search.results.length
    ? search.results
    : [
        ...(apodItem ? [apodItem] : []),
        ...Object.values(planetImages).flatMap((entry) => entry.items),
      ];

  return (
    <DiscoveriesView
      apodStatus={apod.status}
      apod={apodItem}
      apodError={apod.error}
      searchStatus={search.status}
      searchError={search.error}
      items={items}
      savedIds={savedIds}
      canLoadMore={canLoadMore}
      signedIn={Boolean(user)}
      quizReady={progressLoaded}
      quizProgress={quizProgress}
      onAnswerQuiz={(day, questionId, choice) =>
        dispatch(quizAnswered({ day, questionId, choice }))
      }
      onLoadMore={() => dispatch(loadMoreImages())}
      onRetryApod={() => dispatch(loadApod())}
      onSearch={(query, filter) => dispatch(searchImages(query, filter))}
      onOpenItem={(item) => dispatch(openViewer(item))}
      onToggleSave={(item) => dispatch(toggleImage(item))}
    />
  );
}

export default DiscoveriesPresenter;
