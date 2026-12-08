// src/views/CollectionView.tsx
import React, { useState } from "react";
import { EmptyState } from "../components/States";
import {
  ModelCollectionItem,
  ModelNasaImage,
  ProgressViewData,
} from "../types/ui";

export interface CollectionViewProps {
  items: ModelCollectionItem[];
  progress: ProgressViewData;
  onRemoveItem: (itemId: string) => void;
  onSaveNote: (itemId: string, note: string) => void;
  onOpenPlanet: (planetId: string) => void;
  onOpenImage: (item: ModelNasaImage) => void;
}

export function CollectionView({
  items,
  progress,
  onRemoveItem,
  onSaveNote,
  onOpenPlanet,
  onOpenImage,
}: CollectionViewProps) {
  const [filter, setFilter] = useState<"all" | "planet" | "image">("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");

  const visibleItems = items.filter((entry) =>
    filter === "all" ? true : entry.objectType === filter,
  );

  const unlockedCount = progress.achievements.filter(
    (achievement) => achievement.unlockedAt !== null,
  ).length;

  const beginNoteEdit = (entry: ModelCollectionItem) => {
    setEditingId(entry.id);
    setNoteDraft(entry.note || "");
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
        </div>
        <div className="rank-summary-box">
          <strong>{progress.level}</strong>
          <span>{progress.points} pts</span>
        </div>
      </div>

      <section className="achievements-section" aria-label="Achievements">
        <h2>
          Achievements {unlockedCount}/{progress.achievements.length}
        </h2>
        <div className="achievements-strip">
          {progress.achievements.map((ach) => {
            const unlocked = ach.unlockedAt !== null;
            return (
              <article
                key={ach.id}
                className={`achievement-card ${unlocked ? "is-unlocked" : "is-locked"}`}
              >
                <span className="achievement-icon" aria-hidden="true">
                  {ach.icon}
                </span>
                <h3>{ach.title}</h3>
                <p>{unlocked ? "Unlocked" : ach.blurb}</p>
              </article>
            );
          })}
        </div>
      </section>

      <div className="collection-toolbar">
        <h2>Saved discoveries {visibleItems.length}</h2>
        <div
          className="filter-bar"
          role="group"
          aria-label="Filter saved items"
        >
          <button
            type="button"
            className={`filter-chip ${filter === "all" ? "is-active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            type="button"
            className={`filter-chip ${filter === "planet" ? "is-active" : ""}`}
            onClick={() => setFilter("planet")}
          >
            Planets
          </button>
          <button
            type="button"
            className={`filter-chip ${filter === "image" ? "is-active" : ""}`}
            onClick={() => setFilter("image")}
          >
            Images
          </button>
        </div>
      </div>

      {visibleItems.length > 0 ? (
        <div className="collection-cards-grid">
          {visibleItems.map((entry) => (
            <article key={entry.id} className="saved-entry-card">
              <div className="saved-entry-top">
                <div>
                  <h3>{entry.title}</h3>
                  <p className="muted-text">
                    {entry.subtitle} · saved{" "}
                    {new Date(entry.savedAt).toLocaleDateString()}
                  </p>
                </div>
                <button
                  type="button"
                  className="icon-close-btn"
                  onClick={() => onRemoveItem(entry.id)}
                  aria-label={`Remove ${entry.title} from My Universe`}
                >
                  ×
                </button>
              </div>

              {editingId === entry.id ? (
                <div className="note-editor">
                  <label htmlFor={`note-${entry.id}`} className="sr-only">
                    Note for {entry.title}
                  </label>
                  <input
                    id={`note-${entry.id}`}
                    type="text"
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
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
                  className="btn btn-link"
                  onClick={() => beginNoteEdit(entry)}
                >
                  {entry.note ? `Note: ${entry.note}` : "+ Add a note"}
                </button>
              )}

              <div className="saved-entry-actions">
                {entry.objectType === "planet" ? (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onOpenPlanet(entry.objectId)}
                  >
                    Open planet
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      onOpenImage({
                        id: entry.objectId,
                        title: entry.title,
                        imageUrl: entry.imageUrl ?? undefined,
                        hdUrl: entry.hdUrl ?? undefined,
                        description: entry.description,
                        credit: entry.credit,
                        date: entry.date,
                      })
                    }
                  >
                    Open image
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState message="You have not saved anything yet." />
      )}

      {progress.explored.length > 0 && (
        <section
          className="recently-explored-section"
          aria-label="Recently explored"
        >
          <h2>Recently explored</h2>
          <div className="explored-pills">
            {progress.explored.map((id) => (
              <button
                key={id}
                type="button"
                className="explored-pill"
                onClick={() => onOpenPlanet(id)}
              >
                {id[0].toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

export default CollectionView;
