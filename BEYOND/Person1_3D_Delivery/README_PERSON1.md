# Person 1 - 3D Solar System Delivery

## Components

- `SpaceScene.tsx` assembles the starfield, Sun, planets, selection, orbit controls, and camera. `SpaceScene.jsx` in the delivery bundle is a compatibility entry point.
- `Starfield.jsx` renders a deep-space starfield with subtle motion and reduced-motion support.
- `Sun.jsx` renders a subtly textured, self-lit Sun and point light.
- `PlanetObject.tsx` handles orbital movement, rotation, hover, labels, selection, and planet tracking.
- `PlanetMesh.jsx` renders reusable textured spheres and Saturn-style ring geometry.
- `PlanetGlow.jsx` renders hover and selection halos.
- `CameraRig.jsx` provides overview, intro, selected-planet, and return-to-overview camera modes.
- `PlanetHero.tsx` provides the rotating planet preview used in the selected-world details panel.
- `MoonOrbits.jsx` provides an optional prop-driven moon visualization.
- `RingCloseUp.jsx` provides an optional prop-driven Saturn ring visualization.
- `planetTexture.js` creates cached procedural textures for planets, Saturn's rings, Earth's terrain and clouds, glow, and the Sun.
- `planetTypes.ts` defines the component-facing planet contract without importing application data.
- `scene.css` and `animations.css` style the scene labels and 3D scene container.

## Dependencies

The components use the dependencies already declared in the BEYOND project: React, Three.js, React Three Fiber, and Drei.

```bash
npm ci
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

## Explore flow

The app opens on a welcome hero with a featured discovery. `Start exploring` opens the solar-system overview, where visitors can switch scale modes, reset the camera, start a Grand Tour, or select a planet. Selecting a world opens a details panel with a textured 3D preview and planet facts. The header search accepts a planet name and reports unmatched searches. Orbit controls remain available during camera transitions; manual navigation preserves the user's view while the selected body continues to be tracked.

## Required Planet Data

Each planet should provide `id`, `name`, `diameterKm`, `color`, `radius`, `orbitRadius`, `orbitSpeed`, and `rotationSpeed`. `distanceAU` and `hasRings` are optional.

The `visual` view mode uses hand-tuned presentation values. The `scale` mode uses relative diameters and logarithmically compressed AU-based orbital distances so the outer planets remain in view. Orbit spacing keeps neighboring planets and Saturn's rings visually separated, including on portrait screens where spacing is compressed only as far as clearance allows. Focused views retain reduced-size planet context while keeping the selected body prominent. None of these display modes are a physically exact scale model.

## Optional Components

`MoonOrbits` accepts `planet` and `moons`. Moon records may include `id`, `name`, `color`, `radius`, `orbitRadius`, `orbitSpeed`, and `description`.

`RingCloseUp` accepts `planet` and `rings`. Ring records may include `id`, `name`, `inner`, `outer`, `color`, and `description`.

## Known Limitations

- Procedural textures are generated locally and do not use external licensed image assets.
- The optional moon visualization uses illustrative, compressed distances.
- The orbital scene is visually scaled rather than physically exact.
- `SpaceScene` is implemented in TypeScript (`.tsx`); the delivery folder includes the `.tsx` sources and `.jsx` compatibility entries.
- The standalone 3D bundle does not import Redux, Firebase, or app-specific planet data.
