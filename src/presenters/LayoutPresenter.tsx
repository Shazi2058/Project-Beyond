import type { ReactNode } from "react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ImageViewer } from "../components/ImageViewer";
import { Toasts } from "../components/Toasts";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import { selectToasts, selectUser, selectViewer } from "../model/selectors";
import { closeViewer, dismissToast } from "../model/uiSlice";

export function LayoutPresenter({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector(selectToasts);
  const viewer = useAppSelector(selectViewer);
  const user = useAppSelector(selectUser);
  // "G" for guests; for a signed-in user, the first letter of their first name.
  const source = user && !user.isLocal ? user.displayName || user.email : null;
  const initial = source?.trim().charAt(0).toUpperCase() || "G";

  return (
    <div className="app-shell">
      <Navigation initial={initial} />
      <main className="app-main">{children}</main>
      <Footer />
      <ImageViewer item={viewer} onClose={() => dispatch(closeViewer())} />
      <Toasts items={toasts} onDismiss={(id) => dispatch(dismissToast(id))} />
    </div>
  );
}

export default LayoutPresenter;
