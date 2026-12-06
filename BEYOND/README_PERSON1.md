# Person 1 - 3D Solar System Delivery

## Components

- `SpaceScene.jsx` assembles the starfield, Sun, planets, selection, orbit controls, and camera.
- `Starfield.jsx` renders a deep-space starfield with subtle motion and reduced-motion support.
- `Sun.jsx` renders the textured, emissive Sun and point light.
- `PlanetObject.jsx` handles orbital movement, rotation, hover, labels, selection, and planet tracking.
- `PlanetMesh.jsx` renders reusable textured spheres and Saturn-style ring geometry.
- `PlanetGlow.jsx` renders hover and selection halos.
- `CameraRig.jsx` provides overview, intro, selected-planet, and return-to-overview camera modes.
- `PlanetHero.jsx` provides a separate detail-page planet Canvas.
- `MoonOrbits.jsx` provides an optional prop-driven moon visualization.
- `RingCloseUp.jsx` provides an optional prop-driven Saturn ring visualization.
- `planetTexture.js` creates cached procedural textures for planets, rings, glow, and Sun.
- `scene.css` and `animations.css` style the scene labels and 3D scene container.

## Dependencies

The components use React, Three.js, React Three Fiber, and Drei.

```bash
npm install three @react-three/fiber @react-three/drei
npm install three-stdlib
```

## Integration

```jsx
import SpaceScene from "../components/SpaceScene";

<SpaceScene
  planets={planets}
  viewMode="visual"
  selectedId={selectedId}
  onSelect={handleSelectPlanet}
  intro={false}
  reduced={reducedMotion}
  showLabels={true}
  nonce={0}
/>
```

Calling `onSelect("saturn")` selects Saturn. Calling `onSelect(null)` clears the selection and returns the camera to the overview.

## Required Planet Data

Each planet should provide `id`, `name`, `diameterKm`, `color`, `radius`, `orbitRadius`, `orbitSpeed`, and `rotationSpeed`. `hasRings` is optional.

The visual orbit values and sizes are presentation values, not a physically exact scale. The `scale` view mode uses diameter proportions while displaying the system in a compressed coordinate space.

## Optional Components

`MoonOrbits` accepts `planet` and `moons`. `RingCloseUp` accepts `planet` and `rings`.

## Known Limitations

- Procedural textures are generated locally and do not use external licensed image assets.
- The optional moon visualization uses illustrative, compressed distances.
- The orbital scene is visually scaled rather than physically exact.
