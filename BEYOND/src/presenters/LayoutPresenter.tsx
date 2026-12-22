import type { ReactNode } from "react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ImageViewer } from "../components/ImageViewer";
import { Toasts } from "../components/Toasts";
import { TourCard } from "../components/TourCard";
import { useTour } from "./useTour";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import { selectToasts, selectUser, selectViewer } from "../model/selectors";
import { closeViewer, dismissToast } from "../model/uiSlice";

export function LayoutPresenter({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector(selectToasts);
  const viewer = useAppSelector(selectViewer);
  const user = useAppSelector(selectUser);
  const tour = useTour();
  // "G" for guests; for a signed-in user, the first letter of their first name.
  const source = user && !user.isLocal ? user.displayName || user.email : null;
  const initial = source?.trim().charAt(0).toUpperCase() || "G";

  return (
    <div className="app-shell">
      <Navigation initial={initial} />
      <main className="app-main">{children}</main>
      <Footer />
      <TourCard
        tour={tour.tour}
        className={tour.onExplore ? "over-dock" : undefined}
        onNext={tour.onNext}
        onPrevious={tour.onPrevious}
        onExit={tour.onExit}
        onOpenPlanet={tour.onOpenPlanet}
      />
      <ImageViewer item={viewer} onClose={() => dispatch(closeViewer())} />
      <Toasts items={toasts} onDismiss={(id) => dispatch(dismissToast(id))} />
    </div>
  );
}

export default LayoutPresenter;
