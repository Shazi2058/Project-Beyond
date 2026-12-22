import PlanetThumb from "./PlanetThumb";
import type { Moon as MoonInfo } from "../data/moons";
import type { PlanetItem } from "../types/ui";

export function MoonDiagram({
  planet,
  moons,
  active,
  onPick,
}: {
  planet: PlanetItem;
  moons: MoonInfo[];
  active: string;
  onPick: (name: string) => void;
}) {
  const maxD = Math.max(...moons.map((m) => m.distanceKm));
  const radius = (m: MoonInfo) => 46 + Math.sqrt(m.distanceKm / maxD) * 104;
  return (
    <svg
      className="moon-diagram"
      viewBox="-170 -170 340 340"
      role="img"
      aria-label={`Moon orbits of ${planet.name}, not to scale`}
    >
      {moons.map((m, i) => {
        const r = radius(m);
        const angle = (i / moons.length) * Math.PI * 2 - 0.9;
        const on = m.name === active;
        return (
          <g
            key={m.name}
            onClick={() => onPick(m.name)}
            style={{ cursor: "pointer" }}
          >
            <circle
              r={r}
              fill="none"
              stroke={on ? "#63b8ff" : "rgba(120,160,255,0.22)"}
              strokeDasharray={on ? undefined : "3 5"}
            />
            <circle
              cx={Math.cos(angle) * r}
              cy={Math.sin(angle) * r}
              r={on ? 7 : 5}
              fill={on ? "#63b8ff" : "#a2adc2"}
            />
            <text
              x={Math.cos(angle) * r}
              y={Math.sin(angle) * r - 12}
              textAnchor="middle"
              fontSize="11"
              fill={on ? "#f2f5fc" : "#a2adc2"}
            >
              {m.name}
            </text>
          </g>
        );
      })}
      <foreignObject x="-32" y="-32" width="64" height="64">
        <div>
          <PlanetThumb
            id={planet.id}
            color={planet.color}
            size={64}
            hasRings={false}
          />
        </div>
      </foreignObject>
    </svg>
  );
}

export default MoonDiagram;
