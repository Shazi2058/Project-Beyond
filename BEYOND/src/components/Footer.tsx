import { Link } from "react-router-dom";
import { LogoMark } from "./Icons";

export function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <div className="footer-col">
          <span className="footer-brand">
            <LogoMark /> BEYOND
          </span>
          <p className="footer-tagline">
            Your universe is waiting. A student project for exploring the solar
            system and NASA's imagery.
          </p>
        </div>
        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/">Solar system</Link>
          <Link to="/planets">Planets</Link>
          <Link to="/discoveries">Discoveries</Link>
        </div>
        <div className="footer-col">
          <h4>Data &amp; credits</h4>
          <Link to="/about">About &amp; credits</Link>
          <a href="https://science.nasa.gov" target="_blank" rel="noreferrer">
            NASA Science
          </a>
          <a href="https://images.nasa.gov" target="_blank" rel="noreferrer">
            NASA Image Library
          </a>
        </div>
        <p className="footer-copy">
          © 2026 BEYOND. BEYOND is an independent educational project and is not
          affiliated with, endorsed by, or sponsored by NASA. NASA imagery is
          generally not subject to copyright; credits stay with the original
          creators.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
