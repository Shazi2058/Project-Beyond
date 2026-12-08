/*
  SceneBoundary.tsx — if the 3D scene crashes (for example no WebGL on an old phone),
  show the simple fallback instead of a blank page.
*/
import React from "react";

interface SceneBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

export class SceneBoundary extends React.Component<
  SceneBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("3D scene failed:", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default SceneBoundary;
