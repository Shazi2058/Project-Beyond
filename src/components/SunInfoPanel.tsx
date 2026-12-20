import { CloseIcon } from "./Icons";
import { SUN_FACTS } from "../data/sun";

// The card shown when the Sun is selected in the explorer (the Sun is not a planet, so it has its own card).
export function SunInfoPanel({ onClose }: { onClose: () => void }) {
  return (
    <aside className="planet-info-panel sun-panel" aria-label="Sun information">
      <div className="panel-head">
        <span className="sun-orb" aria-hidden="true" />
        <div>
          <h2>Sun</h2>
          <p>{SUN_FACTS.type}</p>
        </div>
        <button
          type="button"
          className="panel-close"
          onClick={onClose}
          aria-label="Close"
        >
          <CloseIcon width={16} height={16} />
        </button>
      </div>
      <p className="panel-description">{SUN_FACTS.description}</p>
      <dl className="panel-stat-grid">
        {SUN_FACTS.stats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="eyebrow" style={{ marginBottom: 8 }}>
        DID YOU KNOW?
      </p>
      <ul className="sun-facts">
        {SUN_FACTS.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
    </aside>
  );
}

export default SunInfoPanel;
