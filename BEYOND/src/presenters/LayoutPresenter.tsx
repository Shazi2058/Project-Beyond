import React from "react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";

export interface LayoutPresenterProps {
  children: React.ReactNode;
}

export function LayoutPresenter({ children }: LayoutPresenterProps) {
  return (
    <div className="app-shell">
      <Navigation />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  );
}

export default LayoutPresenter;
