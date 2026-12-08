import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { FEATURES } from "./features";

export interface AppRoutesProps {
  presenters: {
    explore: React.ReactNode;
    planets: React.ReactNode;
    planet: React.ReactNode;
    discoveries: React.ReactNode;
    collection: React.ReactNode;
    compare: React.ReactNode;
    profile: React.ReactNode;
  };
}

export function AppRoutes({ presenters }: AppRoutesProps) {
  return (
    <Routes>
      <Route path="/" element={presenters.explore} />
      <Route path="/planets" element={presenters.planets} />
      <Route path="/planets/:planetId" element={presenters.planet} />
      <Route path="/discoveries" element={presenters.discoveries} />
      <Route path="/collection" element={presenters.collection} />
      {FEATURES.compare && (
        <Route path="/compare" element={presenters.compare} />
      )}
      <Route path="/profile" element={presenters.profile} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route
        path="*"
        element={
          <section className="page state-wrap">
            <h1>Page not found</h1>
            <p>The requested page is outside this universe.</p>
          </section>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
