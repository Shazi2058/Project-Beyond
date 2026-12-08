// src/presenters/CollectionPresenter.tsx
import React from "react";
import { CollectionView } from "../views/CollectionView";
import {
  ModelCollectionItem,
  ModelNasaImage,
  ProgressViewData,
} from "../types/ui";

export interface CollectionPresenterProps {
  items: ModelCollectionItem[];
  progress: ProgressViewData;
  onRemoveItem: (itemId: string) => void;
  onSaveNote: (itemId: string, note: string) => void;
  onOpenPlanet: (planetId: string) => void;
  onOpenImage: (image: ModelNasaImage) => void;
}

export function CollectionPresenter(props: CollectionPresenterProps) {
  return <CollectionView {...props} />;
}

export default CollectionPresenter;
