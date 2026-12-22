import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SearchView } from "../views/SearchView";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import {
  selectCollectionList,
  selectImageSearch,
  selectRecentSearches,
  selectSavedImageIds,
} from "../model/selectors";
import { searchImages, toggleImage } from "../model/thunks";
import { openViewer } from "../model/uiSlice";
import { searchLocal, SUGGESTED_TOPICS } from "../model/helpers";

export function SearchPresenter() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const query = (params.get("q") ?? "").trim();
  const collection = useAppSelector(selectCollectionList);
  const search = useAppSelector(selectImageSearch);
  const recent = useAppSelector(selectRecentSearches);
  const savedImageIds = useAppSelector(selectSavedImageIds);
  const savedIds = useMemo(
    () => new Set(Object.keys(savedImageIds)),
    [savedImageIds],
  );

  useEffect(() => {
    if (query) dispatch(searchImages(query, "all"));
  }, [dispatch, query]);

  const local = useMemo(
    () => searchLocal(query, collection),
    [query, collection],
  );

  return (
    <SearchView
      key={query}
      initialQuery={query}
      submittedQuery={query}
      planets={local.planets}
      saved={local.saved}
      images={query && search.query === query ? search.results : []}
      imageStatus={query ? search.status : "idle"}
      imageError={search.error}
      savedIds={savedIds}
      recent={recent}
      topics={SUGGESTED_TOPICS.slice(0, 6)}
      onSubmit={(text) => setParams(text ? { q: text } : {})}
      onOpenPlanet={(id) => navigate(`/planets/${id}`)}
      onOpenImage={(item) => dispatch(openViewer(item))}
      onToggleSave={(item) => dispatch(toggleImage(item))}
    />
  );
}

export default SearchPresenter;
