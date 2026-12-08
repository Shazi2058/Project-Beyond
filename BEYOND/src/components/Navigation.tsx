import React from "react";
import { NavLink } from "react-router-dom";
import { visibleNavigationItems } from "../app/navigation";

export interface NavigationProps {
  userInitial?: string;
}

export function Navigation({ userInitial = "A" }: NavigationProps) {
  return (
    <header className="app-header">
      <NavLink className="brand" to="/" aria-label="BEYOND home">
        <span className="brand-mark" aria-hidden="true">
          B
        </span>
        <strong>BEYOND</strong>
      </NavLink>
      <nav className="primary-nav" aria-label="Primary navigation">
        {visibleNavigationItems.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `nav-link ${isActive ? "is-active" : ""}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <NavLink
        className="profile-avatar"
        to="/profile"
        aria-label="Open profile"
      >
        {userInitial}
      </NavLink>
    </header>
  );
}

export default Navigation;
