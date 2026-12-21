import { Link } from "react-router-dom";
import type { AppUser, AuthMode } from "../model/types";
import type { ModelPreferences, ProgressViewData } from "../types/ui";

export interface ProfileViewProps {
  progress?: ProgressViewData | null;
  preferences?: ModelPreferences | null;
  user?: AppUser | null;
  authMode?: AuthMode;
  onSignOut?: () => void;
  onChangePreferences: (changes: Partial<ModelPreferences>) => void;
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<[T, string]>;
  onChange: (v: T) => void;
}) {
  return (
    <div className="segmented-control" role="group" aria-label={label}>
      {options.map(([v, text]) => (
        <button
          key={v}
          type="button"
          className={`seg-btn ${value === v ? "is-active" : ""}`}
          aria-pressed={value === v}
          onClick={() => onChange(v)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function when(at: number): string {
  return new Date(at).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ProfileView({
  progress,
  preferences,
  user,
  authMode = "local",
  onSignOut,
  onChangePreferences,
}: ProfileViewProps) {
  const achievements = progress?.achievements ?? [];
  const unlocked = achievements.filter((a) => a.unlockedAt !== null).length;
  const history = progress?.history ?? [];
  const explored = progress?.explored.length ?? 0;
  const name =
    user && !user.isLocal && user.displayName ? user.displayName : "Explorer";
  const signedIn = Boolean(user && !user.isLocal);

  return (
    <section
      className="page page-narrow profile-view"
      aria-label="Explorer Profile"
    >
      <div className="profile-head">
        <span className="profile-avatar" aria-hidden="true">
          {name[0].toUpperCase()}
        </span>
        <div>
          <p className="eyebrow" style={{ margin: 0 }}>
            PROFILE
          </p>
          <h1>{name}</h1>
        </div>
      </div>

      {!signedIn && (
        <div className="info-banner">
          <p>
            {authMode === "local"
              ? "Local mode — your progress is saved on this device only."
              : "You're exploring as a guest. Sign in to keep your progress and saved discoveries across devices."}
          </p>
          {authMode === "firebase" && (
            <Link to="/signin" className="btn btn-primary">
              Sign in
            </Link>
          )}
        </div>
      )}

      {signedIn && (
        <div className="info-banner">
          <p>
            Signed in as {user?.email ?? name}. Your progress is saved to your
            account.
          </p>
          {onSignOut && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onSignOut}
            >
              Sign out
            </button>
          )}
        </div>
      )}

      <div className="stats-grid" aria-label="Explorer progress">
        <div className="stat-tile">
          <span className="stat-label">Rank</span>
          <strong className="stat-value">{progress?.level ?? "Cadet"}</strong>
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

      <section aria-label="Preferences">
        <h2>Preferences</h2>
        <div className="detail-panel">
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
              <strong>Planet labels in the explorer</strong>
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

      <section aria-label="Exploration history">
        <h2>Exploration history</h2>
        <div className="detail-panel">
          {history.length ? (
            <div className="history-list">
              {history.slice(0, 10).map((h) => (
                <div key={`${h.id}-${h.at}`} className="history-row">
                  <span>Visited {h.title}</span>
                  <span>{when(h.at)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted-text" style={{ padding: "20px 0", margin: 0 }}>
              Nothing yet — open a planet in the explorer to start your history.
            </p>
          )}
        </div>
      </section>
    </section>
  );
}

export default ProfileView;
