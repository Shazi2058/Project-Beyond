import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}
export function TrashIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
    </svg>
  );
}
export function SwapIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M7 4v16M7 4L3.5 7.5M7 4l3.5 3.5M17 20V4M17 20l-3.5-3.5M17 20l3.5-3.5" />
    </svg>
  );
}
export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

// The BEYOND mark: a glowing blue planet with a purple ring.
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="beyond-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.45" stopColor="#63b8ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#63b8ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="beyond-sphere" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#a9d6ff" />
          <stop offset="0.55" stopColor="#5aa7ef" />
          <stop offset="1" stopColor="#3f7fd0" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="url(#beyond-glow)" />
      <circle cx="24" cy="24" r="12" fill="url(#beyond-sphere)" />
      <ellipse
        cx="24"
        cy="26"
        rx="22"
        ry="5.5"
        transform="rotate(-14 24 26)"
        fill="none"
        stroke="#a581f5"
        strokeWidth="2.6"
      />
    </svg>
  );
}
