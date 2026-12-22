# BEYOND — Universe Explorer

BEYOND is a space-explorer web app (DH2642 / ID2216 project). Explore a 3D solar system, take a Grand Tour, read about the planets, search NASA's image library, and save favourites to your own collection, **My Universe**. Not affiliated with NASA.

**Team:** Muhammad Shahwaiz Abbasi, Hussein, Samat, Rafael (see the submission form for Canvas IDs).

## Run it

Requires Node.js 18+.

```bash
npm install
cp .env.example .env     # then fill in the values (see below)
npm run dev              # http://localhost:5173
npm run build            # production build into dist/ (not minified, see vite.config.ts)
npm run preview          # serve the build locally
```

### Environment variables (`.env`, never committed)

| Variable                                                                                                 | What it is                                                                                |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `VITE_NASA_API_KEY`                                                                                      | Your key from https://api.nasa.gov (optional, a key-free fallback feed is used otherwise) |
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` | Web-app settings of your Firebase project                                                 |

Without the Firebase values the app runs in **local mode**: a guest user whose data stays in the browser.

### Firebase setup

1. Create a Firebase project and a web app, copy its settings into `.env`.
2. Authentication: enable **Email/Password** and **Google**.
3. Create a **Firestore** database and publish `firestore.rules` (Rules tab, or `npx firebase-tools deploy --only firestore:rules`). The rules let a signed-in user read and write only `users/{their uid}/…`.
4. Deploy: `npm run build && npx firebase-tools deploy --only hosting` (the `VITE_` values are baked into the build, so build with your `.env` present).

## Architecture (Model–View–Presenter)

```
src/persistence/   Firebase Auth + Firestore, and a localStorage twin. Only this folder knows HOW data is saved.
src/model/         Redux Toolkit store: slices, selectors, thunks, side effects (listener middleware = WHEN to save).
src/presenters/    Connect store to views (selectors in, dispatch out). No markup of their own.
src/views/         One module per view, props only. No store, no data imports.
src/components/    Small reusable UI parts and the 3D scene parts.
src/types/         Shared types: model.ts (data shapes), ui/ (what views receive).
src/data/          Static data (planets, moons, tour stops, quiz questions).
src/sources/       NASA web APIs (APOD, NASA Image Library).
```

Persistence is separated per authenticated user: every document lives under `users/{uid}/…` (profile, preferences, saved discoveries, progress incl. the daily quiz).

## Third-party, user-visible components

| Library                                              | What the user sees                                         | Where                                                                                  |
| ---------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| three.js + @react-three/fiber                        | The interactive 3D solar system and planet pages           | `src/components/SpaceScene.tsx`, `PlanetHero.tsx`, `RingCloseUp.tsx`, `MoonOrbits.tsx` |
| @react-three/drei (`OrbitControls`, `Stars`, `Html`) | Drag/zoom controls, the star field, the planet name labels | `CameraRig.tsx`, `Starfield.tsx`, `PlanetObject.tsx`, `Sun.tsx`                        |
| framer-motion                                        | Page and panel animations                                  | search the repo for `framer-motion`                                                    |
| @fontsource (Inter, Space Grotesk, JetBrains Mono)   | All text                                                   | `src/styles/global.css`                                                                |

React Router and Redux Toolkit are used too, but are not user-visible components.

## Data sources

NASA Astronomy Picture of the Day (`api.nasa.gov`, fallback `science.nasa.gov`) and the NASA Image and Video Library (`images-api.nasa.gov`). Imagery courtesy of NASA.

## More documentation

- `ai/README.md` — how we used AI
