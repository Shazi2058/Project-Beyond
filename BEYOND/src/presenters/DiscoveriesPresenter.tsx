// src/presenters/DiscoveriesPresenter.tsx
import React, { useEffect } from "react";
import { DiscoveriesView } from "../views/DiscoveriesView";
import { AppUiState, DiscoveryItem, PresenterActions } from "../types/ui";

export interface DiscoveriesPresenterProps {
  state: AppUiState;
  actions: PresenterActions;
  canLoadMore?: boolean;
}

export function DiscoveriesPresenter({
  state,
  actions,
  canLoadMore,
}: DiscoveriesPresenterProps) {
  useEffect(() => {
    if (state.apod.status === "idle") {
      actions.loadApod();
    }
  }, [state.apod.status, actions]);

  useEffect(() => {
    actions.loadStarterImages(); // fills the page the first time it opens
  }, [actions]);

  const savedIds = new Set<string>();
  Object.values(state.savedItems).forEach((entry) => {
    if (entry.objectType === "image") {
      savedIds.add(entry.objectId);
    }
  });

  const combined: DiscoveryItem[] = state.search.results.length
    ? state.search.results
    : [
        ...(state.apod.data ? [state.apod.data] : []),
        ...Object.values(state.planetImages).flatMap((p) => p.items),
      ];
  // The same NASA image can appear for several planets; show each id once.
  const items = combined.filter(
    (item, index) =>
      combined.findIndex((other) => other.id === item.id) === index,
  );

  return (
    <DiscoveriesView
      apodStatus={state.apod.status}
      apod={state.apod.data}
      apodError={state.apod.error}
      searchStatus={state.search.status}
      searchError={state.search.error}
      items={items}
      savedIds={savedIds}
      onRetryApod={actions.loadApod}
      onSearch={actions.searchImages}
      onOpenItem={actions.openViewer}
      onToggleSave={actions.toggleImage}
      canLoadMore={canLoadMore}
      onLoadMore={actions.loadMoreImages}
    />
  );
}

export default DiscoveriesPresenter;
