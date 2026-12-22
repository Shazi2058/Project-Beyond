import { useState, type FormEvent } from "react";
import type {
  CollectionItem,
  DiscoveryItem,
  PlanetItem,
  RequestStatus,
} from "../types/ui";
import { PlanetThumb } from "../components/PlanetThumb";
import { DiscoveryCard } from "../components/DiscoveryCard";
import { ErrorState, LoadingState } from "../components/States";

export interface SearchViewProps {
  initialQuery: string;
  submittedQuery: string;
  planets: PlanetItem[];
  saved: CollectionItem[];
  images: DiscoveryItem[];
  imageStatus: RequestStatus;
  imageError: string | null;
  savedIds: Set<string>;
  recent: string[];
  topics: string[];
  onSubmit: (query: string) => void;
  onOpenPlanet: (id: string) => void;
  onOpenImage: (item: DiscoveryItem) => void;
  onToggleSave: (item: DiscoveryItem) => void;
}

export function SearchView(props: SearchViewProps) {
  const {
    initialQuery,
    submittedQuery,
    planets,
    saved,
    images,
    imageStatus,
    imageError,
    savedIds,
    recent,
    topics,
    onSubmit,
    onOpenPlanet,
    onOpenImage,
    onToggleSave,
  } = props;
  const [draft, setDraft] = useState(initialQuery);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit(draft.trim());
  };
  const hasQuery = submittedQuery.length > 0;

  return (
    <section className="page page-narrow search-view" aria-label="Search">
      <div>
        <p className="eyebrow">FIND OBJECTS AND TOPICS</p>
        <h1>Search</h1>
      </div>
      <form className="search-row search-hero" onSubmit={submit} role="search">
        <label htmlFor="search-page-input" className="sr-only">
          Search the universe
        </label>
        <input
          id="search-page-input"
          type="search"
          value={draft}
          placeholder="Search planets, galaxies, missions..."
          onChange={(e) => setDraft(e.target.value)}
          autoFocus
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {!hasQuery && (
        <>
          {recent.length > 0 && (
            <div className="chip-row">
              <span className="chip-label">Recent:</span>
              {recent.slice(0, 5).map((r) => (
                <button
                  key={r}
                  type="button"
                  className="filter-chip"
                  onClick={() => {
                    setDraft(r);
                    onSubmit(r);
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
          <div className="chip-row">
            <span className="chip-label">Try:</span>
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                className="filter-chip"
                onClick={() => {
                  setDraft(t);
                  onSubmit(t);
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </>
      )}

      {hasQuery && planets.length > 0 && (
        <section className="result-section">
          <h2>Planets</h2>
          <div className="planet-chips">
            {planets.map((p) => (
              <button
                key={p.id}
                type="button"
                className="planet-chip"
                onClick={() => onOpenPlanet(p.id)}
              >
                <PlanetThumb
                  id={p.id}
                  color={p.color}
                  size={36}
                  hasRings={p.hasRings}
                />{" "}
                {p.name}
              </button>
            ))}
          </div>
        </section>
      )}

      {hasQuery && saved.length > 0 && (
        <section className="result-section">
          <h2>In My Universe</h2>
          <div className="result-rows">
            {saved.map((item) => (
              <button
                key={item.id}
                type="button"
                className="result-row"
                onClick={() =>
                  item.objectType === "planet"
                    ? onOpenPlanet(item.objectId)
                    : onOpenImage({
                        id: item.objectId,
                        title: item.title,
                        imageUrl: item.imageUrl ?? undefined,
                        hdUrl: item.hdUrl ?? undefined,
                        description: item.description,
                        credit: item.credit,
                        date: item.date,
                      })
                }
              >
                <strong>{item.title}</strong>
                <small>
                  {item.objectType === "planet" ? "Planet" : "Image"}
                  {item.note ? ` · ${item.note}` : ""}
                </small>
              </button>
            ))}
          </div>
        </section>
      )}

      {hasQuery && (
        <section className="result-section">
          <h2>NASA images</h2>
          {imageStatus === "loading" && (
            <LoadingState
              label="Searching the NASA library..."
              variant="rows"
              count={4}
            />
          )}
          {imageStatus === "error" && (
            <ErrorState
              message={imageError || "Search failed."}
              onRetry={() => onSubmit(submittedQuery)}
            />
          )}
          {imageStatus !== "loading" &&
            imageStatus !== "error" &&
            images.length === 0 && (
              <p className="muted-text">
                No images found for “{submittedQuery}”.
              </p>
            )}
          {images.length > 0 && (
            <div
              className="discoveries-grid"
              style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {images.slice(0, 12).map((item) => (
                <DiscoveryCard
                  key={item.id}
                  item={item}
                  saved={savedIds.has(item.id)}
                  onOpen={onOpenImage}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  );
}

export default SearchView;
