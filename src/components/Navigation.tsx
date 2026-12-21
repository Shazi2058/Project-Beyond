import { useState, type FormEvent } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { navigationItems } from "../app/navigation";
import { LogoMark, SearchIcon } from "./Icons";

export function Navigation({ initial = "G" }: { initial?: string }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = query.trim();
    navigate(text ? `/search?q=${encodeURIComponent(text)}` : "/search");
    setQuery("");
  };

  return (
    <header className="app-header">
      <NavLink className="brand" to="/" aria-label="BEYOND home">
        <LogoMark className="brand-mark" />
        <strong>BEYOND</strong>
      </NavLink>
      <nav className="primary-nav" aria-label="Primary navigation">
        {navigationItems.map(({ label, path }) => (
          <NavLink
            key={label}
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
      <div className="header-spacer" />
      <form className="header-search" role="search" onSubmit={submit}>
        <SearchIcon />
        <label className="sr-only" htmlFor="header-search-input">
          Search the universe
        </label>
        <input
          id="header-search-input"
          type="search"
          value={query}
          placeholder="Search the universe"
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>
      <NavLink
        className="profile-avatar"
        to="/profile"
        aria-label="Open profile"
      >
        {initial}
      </NavLink>
    </header>
  );
}

export default Navigation;
