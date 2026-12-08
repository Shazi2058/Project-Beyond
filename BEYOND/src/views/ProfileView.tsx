// src/views/ProfileView.tsx
import React from "react";
import { ModelPreferences, ProgressViewData } from "../types/ui";
import { AccountPanel, AccountPanelProps } from "../components/AccountPanel";

export interface ProfileViewProps {
  progress: ProgressViewData;
  preferences: ModelPreferences;
  onChangePreferences: (changes: Partial<ModelPreferences>) => void;
  account?: AccountPanelProps;
}

export function ProfileView({
  progress,
  preferences,
  onChangePreferences,
  account,
}: ProfileViewProps) {
  const unlockedCount = progress.achievements.filter(
    (achievement) => achievement.unlockedAt !== null,
  ).length;

  return (
    <section className="page profile-view" aria-label="Explorer Profile">
      <div className="section-banner">
        <div>
          <p className="eyebrow">EXPLORER PROFILE</p>
          <h1>Profile</h1>
          <p className="lead">
            Track your exploration rank, saved items, and display preferences.
          </p>
        </div>
      </div>

      {account && <AccountPanel {...account} />}

      <div className="stats-grid" aria-label="Explorer progress">
        <div className="stat-tile">
          <span className="stat-label">Level</span>
          <strong className="stat-value">{progress.level}</strong>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Points</span>
          <strong className="stat-value">
            {progress.points.toLocaleString()} pts
          </strong>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Saved items</span>
          <strong className="stat-value">{progress.savedCount}</strong>
        </div>
      </div>

      <div className="detail-panel" aria-label="Level progress">
        <div className="preference-row">
          <div>
            <h2>Level progress</h2>
            <p className="muted-text">
              {progress.nextLevel
                ? `${progress.nextLevel.min - progress.points} points to ${progress.nextLevel.name}`
                : "Highest level reached"}
            </p>
          </div>
          <span className="muted-text">
            Achievements {unlockedCount}/{progress.achievements.length}
          </span>
        </div>
        <progress
          className="level-progress"
          max={100}
          value={progress.levelPercent}
          aria-label="Progress to next level"
        />
      </div>

      <div className="detail-panel" aria-label="Preferences">
        <h2>Preferences</h2>

        <div className="preference-row">
          <div>
            <strong>Temperature scale</strong>
            <p className="muted-text">
              Choose whether planetary temperatures display in Celsius or
              Fahrenheit.
            </p>
          </div>
          <div
            className="segmented-control"
            role="group"
            aria-label="Temperature scale"
          >
            <button
              type="button"
              className={`seg-btn ${preferences.temperatureUnit === "C" ? "is-active" : ""}`}
              onClick={() => onChangePreferences({ temperatureUnit: "C" })}
            >
              °C
            </button>
            <button
              type="button"
              className={`seg-btn ${preferences.temperatureUnit === "F" ? "is-active" : ""}`}
              onClick={() => onChangePreferences({ temperatureUnit: "F" })}
            >
              °F
            </button>
          </div>
        </div>

        <div className="preference-row">
          <div>
            <strong>3D planet labels</strong>
            <p className="muted-text">
              Show or hide planet name labels inside the solar system view.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            aria-pressed={preferences.showLabels}
            onClick={() =>
              onChangePreferences({ showLabels: !preferences.showLabels })
            }
          >
            {preferences.showLabels ? "Labels: On" : "Labels: Off"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProfileView;
