import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Segmented } from "../components/Segmented";
import { formatVisitTime } from "../components/formatTime";
import type { AppUser, AuthMode } from "../types/modeltypes";
import type { ModelPreferences, ProgressViewData } from "../types/ui";

export interface ProfileViewProps {
  progress?: ProgressViewData | null;
  preferences?: ModelPreferences | null;
  user?: AppUser | null;
  authMode?: AuthMode;
  onSignOut?: () => void;
  onUpdateName?: (name: string) => Promise<boolean> | boolean | void;
  onChangePreferences: (changes: Partial<ModelPreferences>) => void;
}

export function ProfileView({
  progress,
  preferences,
  user,
  authMode = "local",
  onSignOut,
  onUpdateName,
  onChangePreferences,
}: ProfileViewProps) {
  const achievements = progress?.achievements ?? [];
  const unlocked = achievements.filter((a) => a.unlockedAt !== null).length;
  const history = progress?.history ?? [];
  const explored = progress?.explored.length ?? 0;
  const signedIn = Boolean(user && !user.isLocal);
  // Signed out: "Guest" and "G", the same letter the navbar shows.
  const name = signedIn && user?.displayName ? user.displayName : "Guest";
  const initial = name.trim().charAt(0).toUpperCase() || "G";

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);

  const startEdit = () => {
    setDraft(name);
    setNameError(null);
    setEditing(true);
  };
  const submitName = async (event: FormEvent) => {
    event.preventDefault();
    const clean = draft.trim().replace(/\s+/g, " ");
    if (!clean) return setNameError("Please enter a name.");
    if (clean.length > 40)
      return setNameError("Keep your name under 40 characters.");
    if (clean === name) return setEditing(false);
    setSaving(true);
    const ok = await onUpdateName?.(clean);
    setSaving(false);
    if (ok === false) setNameError("Could not save your name. Try again.");
    else setEditing(false);
  };

  const nextLevel = progress?.nextLevel ?? null;

  return (
    <section
      className="page page-narrow profile-view"
      aria-label="Explorer Profile"
    >
      <div className="profile-hero">
        <div className="profile-hero-banner" aria-hidden="true" />
        <div className="profile-hero-body">
          <span className="profile-avatar profile-avatar-lg" aria-hidden="true">
            {initial}
          </span>
          <div className="profile-identity">
            <p className="eyebrow">PROFILE</p>
            {editing ? (
              <form className="name-form" onSubmit={submitName}>
                <label htmlFor="profile-name" className="sr-only">
                  Account name
                </label>
                <input
                  id="profile-name"
                  className="name-input"
                  value={draft}
                  maxLength={40}
                  autoFocus
                  autoComplete="name"
                  disabled={saving}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    setNameError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setEditing(false);
                  }}
                />
                <div className="name-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving}
                  >
                    {saving ? "Saving…" : "Save"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={saving}
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
                {nameError && (
                  <p className="field-error" role="alert">
                    {nameError}
                  </p>
                )}
              </form>
            ) : (
              <div className="name-row">
                <h1>{name}</h1>
                {signedIn && onUpdateName && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={startEdit}
                  >
                    Edit name
                  </button>
                )}
              </div>
            )}
            <p className="profile-sub">
              <span className={`status-chip ${signedIn ? "is-on" : ""}`}>
                {signedIn ? "Signed in" : "Guest"}
              </span>
              {signedIn && user?.email && <span>{user.email}</span>}
            </p>
          </div>
          <div className="profile-hero-action">
            {signedIn && onSignOut && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onSignOut}
              >
                Sign out
              </button>
            )}
            {!signedIn && authMode === "firebase" && (
              <Link to="/signin" className="btn btn-primary">
                Sign in
              </Link>
            )}
          </div>
        </div>
        <p className="profile-note">
          {signedIn
            ? "Your progress, quiz answers and saved discoveries are saved to your account."
            : authMode === "local"
              ? "Local mode — your progress is saved on this device only."
              : "You're exploring as a guest. Sign in to keep your progress and saved discoveries across devices."}
        </p>
      </div>

      <div className="stats-grid" aria-label="Explorer progress">
        <div className="stat-tile stat-rank">
          <span className="stat-label">Rank</span>
          <strong className="stat-value">{progress?.level ?? "Cadet"}</strong>
          <div
            className="level-bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress?.levelPercent ?? 0}
            aria-label="Progress to next rank"
          >
            <span style={{ width: `${progress?.levelPercent ?? 0}%` }} />
          </div>
          <small>
            {nextLevel
              ? `${nextLevel.min - (progress?.points ?? 0)} points to ${nextLevel.name}`
              : "Top rank reached"}
          </small>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Points</span>
          <strong className="stat-value">
            {(progress?.points ?? 0).toLocaleString("en-US")}
          </strong>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Saved</span>
          <strong className="stat-value">{progress?.savedCount ?? 0}</strong>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Planets visited</span>
          <strong className="stat-value">{explored}/8</strong>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Achievements</span>
          <strong className="stat-value">
            {unlocked}/{achievements.length}
          </strong>
        </div>
      </div>

      <div className="profile-columns">
        <section aria-label="Preferences" className="profile-card">
          <h2>Preferences</h2>
          <div className="preference-list">
            <div className="preference-row">
              <div>
                <strong>Temperature</strong>
                <p className="muted-text">
                  Show planet temperatures in Celsius or Fahrenheit.
                </p>
              </div>
              <Segmented
                label="Temperature scale"
                value={preferences?.temperatureUnit ?? "C"}
                options={[
                  ["C", "°C"],
                  ["F", "°F"],
                ]}
                onChange={(v) => onChangePreferences({ temperatureUnit: v })}
              />
            </div>
            <div className="preference-row">
              <div>
                <strong>Planet labels</strong>
                <p className="muted-text">
                  Names next to the planets in the 3D view.
                </p>
              </div>
              <Segmented
                label="Planet labels"
                value={(preferences?.showLabels ?? true) ? "always" : "hover"}
                options={[
                  ["always", "Always"],
                  ["hover", "On hover"],
                ]}
                onChange={(v) =>
                  onChangePreferences({ showLabels: v === "always" })
                }
              />
            </div>
            <div className="preference-row">
              <div>
                <strong>Motion</strong>
                <p className="muted-text">
                  Follow your device, or force full or reduced motion.
                </p>
              </div>
              <Segmented
                label="Motion"
                value={preferences?.motion ?? "system"}
                options={[
                  ["system", "System"],
                  ["full", "Full"],
                  ["reduce", "Reduced"],
                ]}
                onChange={(v) => onChangePreferences({ motion: v })}
              />
            </div>
          </div>
        </section>

        <div className="profile-side">
          <section aria-label="Achievements" className="profile-card">
            <h2>Achievements</h2>
            <ul className="achievement-list">
              {achievements.map((a) => (
                <li
                  key={a.id}
                  className={a.unlockedAt !== null ? "is-unlocked" : ""}
                  title={a.blurb}
                >
                  <span aria-hidden="true">{a.icon}</span>
                  <span>{a.title}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="Exploration history" className="profile-card">
            <h2>Exploration history</h2>
            {history.length ? (
              <div className="history-list">
                {history.slice(0, 8).map((h) => (
                  <div key={`${h.id}-${h.at}`} className="history-row">
                    <span>Visited {h.title}</span>
                    <span>{formatVisitTime(h.at)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted-text profile-empty">
                Nothing yet — open a planet in the explorer to start your
                history.
              </p>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}

export default ProfileView;
