# BEYOND — Mid-project review

**Group:** Undefined Behavior · **Course:** Interaction Programming and the Dynamic Web (DH2642)
**Team:** Muhammad Shahwaiz Abbasi, Husien Jewad, Samat Chowdhury, Rafael Mussie Berhe

- Deployed app: [BEYOND](https://dh2642test.web.app/)
- Git repository: [BEYOND GitHub](https://github.com/Shazi2058/Project-Beyond)

## 1. What is BEYOND?

BEYOND is an interactive 3D space explorer. Instead of showing space facts as plain text pages, it puts live NASA photos and planet facts inside a 3D solar system you can fly around. You can open a planet to read its numbers and see NASA pictures of it, browse NASA's Astronomy Picture of the Day and the NASA image library, and save favourite planets and pictures (with your own notes) to a personal collection called **My Universe**, which is stored per user in the cloud.

Built with TypeScript, React, Vite, Redux Toolkit, React Router, Three.js (React Three Fiber + drei) and Firebase (Authentication + Firestore). The code follows MVP: **model** (Redux) → **presenters** → **views**, and all side effects (saving, fetching, toasts) run through the model.

## 2. What we have done so far

This build is the first half of the site.

| Part                      | Who    | What works                                                                                                                                                                                                                                                                      |
| ------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Application state         | Abbasi | Redux store with slices, thunks and a side-effect layer; save/remove planets and images, notes, points and achievements, preferences                                                                                                                                            |
| Sign-in and per-user data | Abbasi | Google and email/password sign-in, sign-out, errors shown to the user; each user's data lives in `users/{uid}/...` in Firestore, is loaded only after login and wiped on logout; Firestore security rules; offline "local mode" when no Firebase keys are set                   |
| 3D solar system           | Husien | Starfield, Sun, eight textured planets orbiting and rotating, Saturn's rings, hover/selection glow, camera that flies to the selected planet and back, Visual and Scale modes, reduced-motion support, rotating 3D planet on each planet page                                   |
| Planet data and NASA APIs | Samat  | Eight-planet dataset (NASA fact-sheet numbers), NASA Astronomy Picture of the Day, NASA Image and Video Library search with filters and paging, caching and timeouts                                                                                                            |
| Pages, layout and styling | Rafael | Navigation and footer, intro screen, Explore page with planet info panel, Planets list, Planet detail page, Discoveries page (picture of the day, search, filters, full-screen viewer), My Universe, Profile, loading/empty/error states, responsive CSS for desktop and mobile |

**Pages in this build:** Explore `/`, Planets `/planets`, Planet detail `/planets/:id`, Discoveries `/discoveries`, My Universe `/collection`, Profile `/profile` (sign-in and settings).

**Data from APIs:** the Discoveries page and planet pages show live data from the NASA APOD API and the NASA Image and Video Library API.

**Authentication** follows the course guide: Firebase `onAuthStateChanged` feeds the model's `user`; the user's data is read only after sign-in and discarded on sign-out; the sign-in form shows sign-in/sign-up errors. Visitors who are not signed in can still browse (their saved items stay in the browser). For a deployed domain, add it under Firebase Console → Authentication → Settings → Authorized domains.

## 3. What we still plan to do

- Search page (one search box for the whole site) and About/credits page
- **Compare page** – two planets side by side with animated size, distance, day, gravity and moon bars
- **Grand Tour** – guided camera tour from planet to planet with short descriptions
- Moon orbit map and Saturn ring close-up on the planet pages (data for them is already in `src/data/moons.ts`)
- Weight calculator on the planet pages
- Use the Solar System OpenData API (planet data is currently a local dataset) and the NASA fallback picture for APOD
- Page and panel transitions with Framer Motion, simplified 3D fallback for weak mobile devices
- User testing with students (think-aloud sessions from the proposal) and fixes from the results
- Final polish, accessibility check, tests of the model, final deployment

## 4. How to run

```bash
npm install
cp .env.example .env     # optional: add Firebase keys; empty = local mode
npm run dev              # http://localhost:5173
npm run build            # production build in dist/
```

We are using NASA's DEMO_KEY for now, which is rate-limited. For the final version, we will sign up with NASA and follow their process to get our own API key.

## 5. Project file structure

```
index.html              Page shell, fonts and the root element
package.json            Dependencies and scripts
tsconfig.json           TypeScript settings
vite.config.ts          Vite build settings (React plugin, code splitting)
firebase.json           Firebase Hosting + Firestore rules settings
firestore.rules         Security rules: a user can only read/write their own data
.env                    Firebase keys and NASA API-key
public/favicon.svg      Site icon
src/
├── main.tsx            Entry point: store, router and global styles; starts the sign-in listener
├── vite-env.d.ts       Types for environment variables
├── app/                Routing and app shell
│   ├── App.tsx         Connects presenters to the Redux store (selectors → data, thunks → actions)
│   ├── routes.tsx      URL → presenter
│   ├── navigation.ts   Items of the main menu
│   ├── features.ts     Switches parts of the site on/off (mid-review build)
│   └── useReducedMotion.ts  Reads the motion setting for the 3D scenes
├── model/              Application state (Redux Toolkit)
│   ├── store.ts        Creates the store and exports its types
│   ├── hooks.ts        Typed useAppSelector / useAppDispatch
│   ├── types.ts        Shared TypeScript types of the data
│   ├── selectors.ts    The only way presenters read the state
│   ├── thunks.ts       Every user action (save, visit, compare, search, sign in…)
│   ├── sideEffects.ts  Reacts to state changes: saves to database, toast timers
│   ├── startup.ts      Listens for sign-in and loads/clears the user's data
│   ├── planetsSlice.ts      Planet list, selected planet, view mode, tour step
│   ├── discoverySlice.ts    NASA picture of the day, image search, planet images
│   ├── collectionSlice.ts   Saved items (My Universe)
│   ├── comparisonSlice.ts   The two planets being compared
│   ├── progressSlice.ts     Points, history, explored planets, achievements
│   ├── userSlice.ts         Signed-in user, sign-in state, preferences
│   ├── uiSlice.ts           Toasts, image viewer, intro seen
│   ├── achievements.ts      Achievement rules and point values
│   ├── items.ts             Turns a planet/image into a saved item
│   └── helpers.ts           Small data helpers (lists, progress view, site search)
├── persistence/        Everything about Firebase (nothing else touches it)
│   ├── firebase.ts     Starts Firebase from the .env keys
│   ├── authSource.ts   Register, sign in (email/Google), sign out, auth listener
│   └── userPersistence.ts   Per-user Firestore documents (or browser storage in local mode)
├── sources/            NASA API calls (no fetching inside views)
│   ├── http.ts         Fetch with timeout, caching and clear errors
│   ├── apodSource.ts   Astronomy Picture of the Day
│   └── nasaImageSource.ts   NASA image search with filters and paging
├── data/               Static data
│   ├── planets.ts      Planet facts (diameter, distance, moons, descriptions…)
│   ├── scenePlanets.ts 3D values per planet (size, orbit, speed, colour, rings)
│   ├── catalogue.ts    Joins facts + 3D values into the one planet list the app uses
│   ├── tour.ts         Grand Tour stops
│   ├── moons.ts        Moon and Saturn ring data (for the coming moon/ring tools)
│   └── discoveries.ts  Featured discoveries (for later use)
├── presenters/         Thin glue: take data + actions, render one view
│   ├── Explore / Planets / Planet / Discoveries / Collection / Compare / Profile Presenter.tsx
│   └── LayoutPresenter.tsx  Page frame (menu, content, footer)
├── views/              Pure screens (props in, events out; no store access)
│   ├── ExploreView.tsx      3D area, controls, intro, planet panel
│   ├── PlanetsView.tsx      Grid of the eight planets
│   ├── PlanetView.tsx       One planet: 3D hero, statistics, facts, NASA images
│   ├── DiscoveriesView.tsx  Picture of the day, search, filters, results
│   ├── CollectionView.tsx   My Universe: achievements, saved items, notes
│   ├── CompareView.tsx      Side-by-side comparison (off in this build)
│   └── ProfileView.tsx      Account, level and settings
├── components/         Reusable pieces
│   ├── SpaceScene.tsx, Starfield.tsx, Sun.tsx, PlanetObject.tsx, PlanetMesh.tsx,
│   │   PlanetGlow.tsx, CameraRig.tsx, PlanetHero.tsx, planetTexture.js   The 3D scene (Husien)
│   ├── SpaceSceneConnector.tsx, PlanetHeroConnector.tsx   Plug the 3D scene into the app
│   ├── SceneBoundary.tsx    Falls back to simple buttons if 3D cannot start
│   ├── Navigation.tsx, Footer.tsx, PlanetInfoPanel.tsx, DiscoveryCard.tsx,
│   │   SaveButton.tsx, SearchBox.tsx, ImageViewer.tsx, TourCard.tsx
│   ├── AccountPanel.tsx     Sign-in / register / sign-out form
│   ├── States.tsx           Loading, empty and error states
│   └── Toasts.tsx           Pop-up messages
├── styles/             global, layout, components, animations, scene (3D labels), responsive CSS
└── types/ui.ts         Types for views and presenters (re-uses the model types)
```

## 6. Credits

Planet numbers are based on the NASA Planetary Fact Sheets. Pictures come from the NASA Image and Video Library and the NASA Astronomy Picture of the Day; credits are shown with each image. BEYOND is a student project and is not affiliated with NASA. Planets in the 3D scene are generated illustrations, and in Visual mode sizes and distances are not to scale.
