import React from "react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="app-footer">
      <div>
        <strong className="footer-brand">BEYOND</strong>
        <p>Your universe is waiting.</p>
      </div>
      <div>
        <strong>Explore</strong>
        <Link to="/">Solar system</Link>
        <Link to="/planets">Planets</Link>
        <Link to="/discoveries">Discoveries</Link>
      </div>
      <div>
        <strong>Data &amp; credits</strong>
        <span>NASA image sources</span>
        <span>NASA science sources</span>
      </div>
      <p className="footer-copy">
        © 2026 BEYOND. A student space exploration project.
      </p>
    </footer>
  );
}

export default Footer;
