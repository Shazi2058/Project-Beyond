import { CompareView } from "../views/CompareView";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import { selectCatalogue, selectComparisonIds } from "../model/selectors";
import { swapComparison } from "../model/comparisonSlice";
import { comparePlanets } from "../model/thunks";

export function ComparePresenter() {
  const dispatch = useAppDispatch();
  const planets = useAppSelector(selectCatalogue);
  const [firstId = null, secondId = null] = useAppSelector(selectComparisonIds);

  return (
    <CompareView
      planets={planets}
      firstId={firstId}
      secondId={secondId}
      onSelectPair={(first, second) => dispatch(comparePlanets(first, second))}
      onSwap={() => dispatch(swapComparison())}
    />
  );
}

export default ComparePresenter;
