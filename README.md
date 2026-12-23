<div align="center">

# 🪐 BEYOND

**An interactive 3D solar system explorer powered by NASA imagery**

*Fly through the planets, take a guided Grand Tour, search NASA's image library and build your own collection: **My Universe**.*

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764abc?logo=redux&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.160-black?logo=threedotjs&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-ffca28?logo=firebase&logoColor=black)

**[🚀 Live demo](APP_URL)**

**[🚀 Live demo](APP_URL)**

### 🚀 [**Live demo: beyond00000.web.app**](https://beyond00000.web.app/)

*Group **Undefined Behavior** · DH2642 / ID2216 · Interaction Programming and the Dynamic Web*

</div>

---

## Overview

BEYOND turns space facts into something you can explore instead of just read. Start in a 3D solar system, click a planet to learn about it, compare worlds side by side, browse NASA's Astronomy Picture of the Day and image archive, and save what inspires you to a personal, cloud-synced collection.

**Try it now:** the deployed app is available at <https://beyond00000.web.app/>. No setup is needed to explore it as a guest; sign in with email or Google to save your collection to your account.

> BEYOND is a student project and is not affiliated with NASA. Imagery and data courtesy of NASA.

### Live demo

The app is deployed at **[APP_URL](APP_URL)**. You can explore as a guest right away, or sign in with email/password or Google to save your discoveries and progress to your own account.

### Live demo

The deployed app is available at **[APP_URL](APP_URL)**. You can explore it as a guest, or sign in with email/password or Google to save your discoveries and progress to your own account.

### Features

| | |
|---|---|
| 🌌 **3D solar system** | Orbit, zoom and select the Sun and all eight planets, with a Visual and a Scale mode. |
| 🧭 **Grand Tour** | A guided tour that moves the camera from planet to planet and continues through the main pages. |
| 🪐 **Planet pages** | Facts, moon orbit diagram, Saturn ring close-up, weight calculator and NASA images per planet. |
| ⚖️ **Compare** | Put two planets side by side with size, gravity and temperature ratios. |
| 🔭 **Discoveries & Search** | Picture of the Day, topic filters and a searchable NASA Image Library with a full-screen viewer and "Load more". |
| 🧪 **Daily quiz** | Three questions a day, saved per account and reset at 00:00 Stockholm time. |
| 💾 **My Universe** | Save discoveries and planets; points, rank, achievements and visit history on your profile. |
| 🔐 **Accounts** | Email/password and Google sign-in. Guests can use the app too (data stays in the browser). |
| 📱 **Responsive** | Works from small phones to wide desktop screens. |

---

## Getting started

### Requirements

- **Node.js 18** or newer and npm
- A free **Firebase** project (optional, only needed for accounts and cloud sync)
- A free **NASA API key** from <https://api.nasa.gov> (optional)

### 1. Install

```bash
npm install
```

### 2. Configure the environment

Create a file named `.env` in the project root. It is git-ignored, so your keys never reach the repository.

```bash
# NASA (optional: without a key a key-free feed is used for the Picture of the Day)
VITE_NASA_API_KEY=your_nasa_api_key

# Firebase web app settings (optional: without them the app runs in local guest mode)
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

Placeholder values such as `your_…` are ignored automatically, so an unfilled template never breaks the app.

### 3. Run

```bash
npm run dev
```

Open <http://localhost:5173>. To try the app without installing anything, use the [live demo](APP_URL).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run typecheck` | Type-check with TypeScript |
| `npm run build` | Type-check and build to `dist/` (intentionally **not minified**, see `vite.config.ts`) |
| `npm run preview` | Serve the production build locally |

---

## Firebase setup

1. Create a Firebase project and add a **Web app**. Copy its settings into `.env`.
2. **Authentication → Sign-in method:** enable **Email/Password** and **Google**.
3. **Firestore Database:** create a database, then publish the rules in [`firestore.rules`](firestore.rules). They allow a signed-in user to read and write only their own data under `users/{uid}/…`; everything else is denied.
   ```bash
   npx firebase-tools deploy --only firestore:rules
   ```
4. **Deploy** (optional):
   ```bash
   npm run build
   npx firebase-tools deploy --only hosting
   ```
   The `VITE_` values are baked in at build time, so build with your `.env` present. After deploying, add the hosting domain under **Authentication → Settings → Authorized domains** so Google sign-in works.

### Data stored per user

```
users/{uid}/savedDiscoveries/{id}     saved NASA images and planets
users/{uid}/exploration/state         visited planets, visit time, daily quiz answers
users/{uid}/profile/preferences       preferences
users/{uid}/profile/account           account name and email
```

The app subscribes to these documents with Firestore's live listener, so changes appear immediately, also across devices.

---

## Architecture

BEYOND follows a strict **Model – View – Presenter** split with a Redux Toolkit store as the single source of truth.

```
src/
├── persistence/   Firebase Auth + Firestore (and a localStorage twin for guests).
│                  The only folder that knows how data is saved.
├── model/         Redux Toolkit store: slices, selectors, thunks and side effects.
│                  The model decides when to load and save; persistence decides how.
├── presenters/    Connect the store to the views (selectors in, actions out).
├── views/         One module per view. Receive props only, no store access.
├── components/    Reusable UI parts and the 3D scene components.
├── sources/       NASA web APIs: Astronomy Picture of the Day, NASA Image Library.
├── data/          Static data: planets, moons, rings, tour stops, quiz questions.
├── types/         Shared TypeScript types.
└── styles/        CSS (layout, components, animations, responsive).
```

**Data flow:** `View → event prop → Presenter → dispatch(thunk/action) → Store → selectors → Presenter → props → View`

Network requests and saving to Firestore are side effects that run through the store (thunks and listener middleware), never inside views.

### External data

| Source | Used for |
|---|---|
| [NASA APOD](https://api.nasa.gov/#apod) | Picture of the Day on Home and Discoveries |
| [NASA Image and Video Library](https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf) | Image search, planet galleries and starter images |

---

## Third-party components

These are the **user-visible** components written by others that BEYOND uses. Everything else on screen is our own code.

| Component | Package | What the user sees | Where it is used |
|---|---|---|---|
| `Canvas` | `@react-three/fiber` | Every 3D scene: the solar system, planet hero, moon orbit diagram, ring close-up | `SpaceScene.tsx`, `PlanetHero.tsx`, `MoonOrbits.tsx`, `RingCloseUp.tsx` |
| `OrbitControls` | `@react-three/drei` | Drag to rotate, scroll or pinch to zoom in all 3D views | `SpaceScene.tsx`, `CameraRig.tsx`, `PlanetHero.tsx`, `MoonOrbits.tsx`, `RingCloseUp.tsx` |
| `Stars` | `@react-three/drei` | The star field background | `Starfield.tsx`, `PlanetHero.tsx` |
| `Html` | `@react-three/drei` | Planet and moon name labels that follow the 3D objects | `PlanetObject.tsx`, `Sun.tsx`, `MoonOrbits.tsx` |
| Geometries, materials, lights | `three` | Spheres, rings, textures and lighting for the Sun and planets | `PlanetMesh.tsx`, `PlanetGlow.tsx`, `Sun.tsx`, `RingCloseUp.tsx` |
| Fonts | `@fontsource` (Inter, Space Grotesk, JetBrains Mono) | All text and the logo | `src/styles/global.css` |

Non-visual libraries: React, React Router, Redux Toolkit / React Redux, Firebase (Auth and Firestore) and Vite.

---

## Team

| Member | Main responsibility |
|---|---|
| **Husien Jewad** | 3D space scene: Sun, planets, rings, camera and selection effects |
| **Samat Chowdhury** | Planet and moon data, NASA data sources, Discoveries and Search views |
| **Muhammad Shahwaiz Abbasi** | Redux store, actions, authentication, Firestore persistence and security rules |
| **Rafael Mussie Berhe** | Landing page, navigation, planet panels and the remaining main views |

---

<div align="center">

Imagery and data courtesy of **NASA** · Built with React, three.js and Firebase

</div>
