// src/presenters/ComparePresenter.tsx
import React from "react";
import { CompareView } from "../views/CompareView";
import { AppUiState, PresenterActions } from "../types/ui";

export interface ComparePresenterProps {
  state: AppUiState;
  actions: PresenterActions;
}

export function ComparePresenter({ state, actions }: ComparePresenterProps) {
  const [firstId = null, secondId = null] = state.comparisonIds;

  return (
    <CompareView
      planets={state.planets}
      firstId={firstId}
      secondId={secondId}
      onSelectPair={actions.comparePlanets}
      onSwap={actions.swapComparison}
    />
  );
}

export default ComparePresenter;
