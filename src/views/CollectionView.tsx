import { useState } from "react";
import { EmptyState } from "../components/States";
import { PlanetThumb } from "../components/PlanetThumb";
import { TrashIcon } from "../components/Icons";
import type {
  CollectionItem,
  DiscoveryItem,
  ProgressViewData,
} from "../types/ui";

export interface CollectionViewProps {
  items: CollectionItem[];
  progress: ProgressViewData;
  onRemoveItem: (itemId: string) => void;
  onSaveNote: (itemId: string, note: string) => void;
  onOpenPlanet: (planetId: string) => void;
  onOpenImage: (item: DiscoveryItem) => void;
}

type Filter = "all" | "planet" | "image";

const planetName = (id: string): string =>
  id ? id[0].toUpperCase() + id.slice(1) : "";

export function CollectionView({
  items,
  progress,
  onRemoveItem,
  onSaveNote,
  onOpenPlanet,
  onOpenImage,
}: CollectionViewProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");

  const visibleItems = items.filter((entry) =>
    filter === "all" ? true : entry.objectType === filter,
  );
  const { achievements, explored } = progress;
  const unlockedCount = achievements.filter(
    (a) => a.unlockedAt !== null,
  ).length;

  const beginNoteEdit = (entry: CollectionItem) => {
    setEditingId(entry.id);
    setNoteDraft(entry.note);
  };

  const commitNote = (itemId: string) => {
    onSaveNote(itemId, noteDraft);
    setEditingId(null);
  };

  const cancelNoteEdit = () => {
    setEditingId(null);
    setNoteDraft("");
  };

  return (
    <section className="page collection-view" aria-label="My Universe">
      <div className="section-banner">
        <div>
          <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
          <h1>My Universe</h1>
          <p className="lead">Everything you've saved, with your own notes.</p>
        </div>
        <div className="rank-summary-box">
          <div className="rank-row">
            <strong>{progress.level}</strong>
            <span>{progress.points} pts</span>
          </div>
          <div
            className="rank-bar"
            role="progressbar"
            aria-valuenow={progress.levelPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div style={{ width: `${progress.levelPercent}%` }} />
          </div>
          <p className="rank-next">
            {progress.nextLevel
              ? `${progress.nextLevel.min - progress.points} points to ${progress.nextLevel.name}`
              : "Highest rank reached"}
          </p>
        </div>
      </div>

      <section className="achievements-section" aria-label="Achievements">
        <div className="section-title">
          <h2>Achievements</h2>
          <span>
            {unlockedCount}/{achievements.length} unlocked
          </span>
        </div>
        <div className="achievements-strip">
          {achievements.map((ach) => {
            const unlocked = ach.unlockedAt !== null;
            return (
              <article
                key={ach.id}
                className={`achievement-card ${unlocked ? "is-unlocked" : "is-locked"}`}
              >
                <span className="achievement-icon" aria-hidden="true">
                  {unlocked ? ach.icon : "○"}
                </span>
                <h3>{ach.title}</h3>
                <p>{unlocked ? "Unlocked" : ach.blurb}</p>
              </article>
            );
          })}
        </div>
      </section>

      <div
        className="collection-toolbar"
        style={{ display: "flex", flexDirection: "column", gap: 14 }}
      >
        <div className="section-title">
          <h2>Saved discoveries</h2>
          <span>{visibleItems.length}</span>
        </div>
        <div
          className="filter-bar"
          role="group"
          aria-label="Filter saved items"
        >
          {(
            [
              ["all", "All"],
              ["planet", "Planets"],
              ["image", "Images"],
            ] as Array<[Filter, string]>
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`filter-chip ${filter === value ? "is-active" : ""}`}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {visibleItems.length > 0 ? (
        <div className="collection-cards-grid">
          {visibleItems.map((entry) => (
            <article key={entry.id} className="saved-entry-card">
              <button
                type="button"
                className={`saved-cover ${entry.objectType === "planet" ? "is-planet" : ""}`}
                onClick={() => {
                  entry.objectType === "planet"
                    ? onOpenPlanet(entry.objectId)
                    : onOpenImage({
                        id: entry.objectId,
                        title: entry.title,
                        imageUrl: entry.imageUrl ?? undefined,
                        hdUrl: entry.hdUrl ?? undefined,
                        description: entry.description,
                        credit: entry.credit,
                        date: entry.date,
                      });
                }}
                aria-label={`Open ${entry.title}`}
              >
                {entry.objectType === "planet" ? (
                  <PlanetThumb id={entry.objectId} size={104} />
                ) : entry.imageUrl ? (
                  <img src={entry.imageUrl} alt="" loading="lazy" />
                ) : (
                  <span className="muted-text">No image</span>
                )}
                <span className="saved-badge">
                  {entry.objectType === "planet" ? "Planet" : "NASA image"}
                </span>
              </button>
              <div className="saved-body">
                <div className="saved-title-row">
                  <h3>{entry.title}</h3>
                  <button
                    type="button"
                    className="icon-close-btn"
                    onClick={() => onRemoveItem(entry.id)}
                    aria-label={`Remove ${entry.title} from My Universe`}
                  >
                    <TrashIcon />
                  </button>
                </div>
                <p className="saved-meta">
                  Saved{" "}
                  {new Date(entry.savedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>

                {editingId === entry.id ? (
                  <div className="note-editor">
                    <label htmlFor={`note-${entry.id}`} className="sr-only">
                      Note for {entry.title}
                    </label>
                    <input
                      id={`note-${entry.id}`}
                      type="text"
                      value={noteDraft}
                      autoFocus
                      placeholder="Write a note..."
                      onChange={(e) => setNoteDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") commitNote(entry.id);
                        if (e.key === "Escape") cancelNoteEdit();
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => commitNote(entry.id)}
                    >
                      Save note
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={cancelNoteEdit}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={`saved-note ${entry.note ? "has-note" : ""}`}
                    onClick={() => beginNoteEdit(entry)}
                  >
                    {entry.note ? entry.note : "+ Add a note"}
                  </button>
                )}

                <div className="saved-entry-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      entry.objectType === "planet"
                        ? onOpenPlanet(entry.objectId)
                        : onOpenImage({
                            id: entry.objectId,
                            title: entry.title,
                            imageUrl: entry.imageUrl ?? undefined,
                            hdUrl: entry.hdUrl ?? undefined,
                            description: entry.description,
                            credit: entry.credit,
                            date: entry.date,
                          });
                    }}
                  >
                    {entry.objectType === "planet"
                      ? "Open planet"
                      : "Open image"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState message="You have not saved anything yet." />
      )}

      {explored.length > 0 && (
        <section
          className="recently-explored-section"
          aria-label="Recently explored"
        >
          <div className="section-title">
            <h2>Recently explored</h2>
          </div>
          <div className="explored-pills">
            {explored.map((id) => (
              <button
                key={id}
                type="button"
                className="explored-pill"
                onClick={() => onOpenPlanet(id)}
              >
                {planetName(id)}
              </button>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

export default CollectionView;
