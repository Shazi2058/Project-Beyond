import { Routes, Route, Navigate } from "react-router-dom";
import { ExplorePresenter } from "../presenters/ExplorePresenter";
import { PlanetsPresenter } from "../presenters/PlanetsPresenter";
import { PlanetPresenter } from "../presenters/PlanetPresenter";
import { DiscoveriesPresenter } from "../presenters/DiscoveriesPresenter";
import { CollectionPresenter } from "../presenters/CollectionPresenter";
import { ComparePresenter } from "../presenters/ComparePresenter";
import { ProfilePresenter } from "../presenters/ProfilePresenter";
import { SearchPresenter } from "../presenters/SearchPresenter";
import { AboutPresenter } from "../presenters/AboutPresenter";
import { SignInPresenter } from "../presenters/SignInPresenter";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ExplorePresenter />} />
      <Route path="/explore" element={<ExplorePresenter />} />
      <Route path="/planets" element={<PlanetsPresenter />} />
      <Route path="/planets/:planetId" element={<PlanetPresenter />} />
      <Route path="/discoveries" element={<DiscoveriesPresenter />} />
      <Route path="/collection" element={<CollectionPresenter />} />
      <Route
        path="/my-universe"
        element={<Navigate to="/collection" replace />}
      />
      <Route path="/compare" element={<ComparePresenter />} />
      <Route path="/profile" element={<ProfilePresenter />} />
      <Route path="/search" element={<SearchPresenter />} />
      <Route path="/signin" element={<SignInPresenter />} />
      <Route path="/about" element={<AboutPresenter />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
