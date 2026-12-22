import { CloseIcon } from "./Icons";

export interface SunFacts {
  type: string;
  description: string;
  stats: ReadonlyArray<readonly [string, string]>;
  facts: ReadonlyArray<string>;
}

// The card shown when the Sun is selected in the explorer (the Sun is not a planet, so it has its own card).
export function SunInfoPanel({
  facts,
  onClose,
}: {
  facts: SunFacts;
  onClose: () => void;
}) {
  return (
    <aside className="planet-info-panel sun-panel" aria-label="Sun information">
      <div className="panel-head">
        <span className="sun-orb" aria-hidden="true" />
        <div>
          <h2>Sun</h2>
          <p>{facts.type}</p>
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
      <p className="panel-description">{facts.description}</p>
      <dl className="panel-stat-grid">
        {facts.stats.map(([label, value]) => (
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
        {facts.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
    </aside>
  );
}

export default SunInfoPanel;
