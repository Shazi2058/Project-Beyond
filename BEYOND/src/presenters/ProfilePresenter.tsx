// src/presenters/ProfilePresenter.tsx
import React from "react";
import { ProfileView } from "../views/ProfileView";
import { ModelPreferences, ProgressViewData } from "../types/ui";
import type { AccountPanelProps } from "../components/AccountPanel";

export interface ProfilePresenterProps {
  progress: ProgressViewData;
  preferences: ModelPreferences;
  onChangePreferences: (changes: Partial<ModelPreferences>) => void;
  account?: AccountPanelProps;
}

export function ProfilePresenter({
  progress,
  preferences,
  onChangePreferences,
  account,
}: ProfilePresenterProps) {
  return (
    <ProfileView
      progress={progress}
      preferences={preferences}
      onChangePreferences={onChangePreferences}
      account={account}
    />
  );
}

export default ProfilePresenter;
