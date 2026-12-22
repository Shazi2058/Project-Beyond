import { useNavigate } from "react-router-dom";
import { CollectionView } from "../views/CollectionView";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import { selectCollectionList, selectProgressView } from "../model/selectors";
import { removeSavedItem, saveNote } from "../model/thunks";
import { openViewer } from "../model/uiSlice";

export function CollectionPresenter() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectCollectionList);
  const progress = useAppSelector(selectProgressView);

  return (
    <CollectionView
      items={items}
      progress={progress}
      onRemoveItem={(itemId) => dispatch(removeSavedItem(itemId))}
      onSaveNote={(itemId, note) => dispatch(saveNote(itemId, note))}
      onOpenPlanet={(planetId) => navigate(`/planets/${planetId}`)}
      onOpenImage={(item) => dispatch(openViewer(item))}
    />
  );
}

export default CollectionPresenter;
