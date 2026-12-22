import { Link } from "react-router-dom";
import { LogoMark } from "../components/Icons";

const DATA = [
  {
    icon: "🖼",
    name: "NASA Image and Video Library",
    use: "Search results and image pages",
    href: "https://images.nasa.gov",
  },
  {
    icon: "🌌",
    name: "NASA Astronomy Picture of the Day",
    use: "The Discovery of the Day",
    href: "https://apod.nasa.gov",
  },
  {
    icon: "🪐",
    name: "NASA Science",
    use: "Planet facts and figures",
    href: "https://science.nasa.gov",
  },
];
const SOFTWARE = [
  ["React", "MIT"],
  ["Redux Toolkit", "MIT"],
  ["three.js", "MIT"],
  ["React Three Fiber", "MIT"],
  ["Firebase", "Apache 2.0"],
  ["Vite", "MIT"],
  ["Space Grotesk", "OFL"],
  ["Inter", "OFL"],
];

export function AboutView() {
  return (
    <section
      className="page page-narrow about-view"
      aria-label="About and credits"
    >
      <div className="about-hero">
        <LogoMark />
        <div>
          <p className="eyebrow">ABOUT BEYOND</p>
          <h1>About &amp; credits</h1>
          <p>
            BEYOND is a student project for exploring the solar system and
            NASA's imagery.
          </p>
        </div>
      </div>

      <section>
        <h2 className="about-section-title">Data and imagery</h2>
        <div className="about-grid">
          {DATA.map((d) => (
            <a
              key={d.name}
              className="about-card"
              href={d.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="about-icon" aria-hidden="true">
                {d.icon}
              </span>
              <strong>{d.name}</strong>
              <span>{d.use}</span>
              <span className="about-link">Visit ↗</span>
            </a>
          ))}
        </div>
      </section>

      <div className="about-callout">
        <h2>Disclaimer</h2>
        <p>
          BEYOND is an independent educational project and is not affiliated
          with, endorsed by, or sponsored by NASA. NASA imagery is generally not
          subject to copyright, but individual images may carry credits that
          must be kept. The 3D solar system is not to scale.
        </p>
      </div>

      <section>
        <h2 className="about-section-title">Open-source software</h2>
        <div className="about-chips">
          {SOFTWARE.map(([name, licence]) => (
            <span key={name} className="about-chip">
              {name}
              <small>{licence}</small>
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="about-section-title">Your data</h2>
        <div className="about-privacy">
          <p>
            <strong>Local mode.</strong> Your saved discoveries, notes,
            preferences and progress stay on this device.
          </p>
          <p>
            <strong>Signed in.</strong> They are stored in your own account and
            can be removed at any time from{" "}
            <Link to="/profile" style={{ color: "var(--primary)" }}>
              your profile
            </Link>
            .
          </p>
        </div>
      </section>
    </section>
  );
}

export default AboutView;
