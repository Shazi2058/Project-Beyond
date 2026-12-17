import { useEffect, useState, type FormEvent } from "react"
import SpaceScene from "../components/SpaceScene"
import PlanetHero from "../components/PlanetHero"
import { planets } from "../data/planets"

type DetailCopy = {
  category: string
  description: string
  orbitalPeriod: string
  rotationPeriod: string
  meanTemperature: string
}

const SUN_DETAILS: DetailCopy = {
  category: "G-type main-sequence star",
  description:
    "Our star anchors the solar system, supplying the light and energy that make life on Earth possible.",
  orbitalPeriod: "—",
  rotationPeriod: "About 25 Earth days",
  meanTemperature: "About 5,500°C",
}

function getReducedMotionPreference(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<"visual" | "scale">("visual")
  const [showLabels, setShowLabels] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(getReducedMotionPreference)
  const [isExploring, setIsExploring] = useState(false)
  const [isTouring, setIsTouring] = useState(false)
  const [cameraNonce, setCameraNonce] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchError, setSearchError] = useState<string | null>(null)

  useEffect(function trackReducedMotionPreference() {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updatePreference = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches)
    }

    preference.addEventListener("change", updatePreference)
    return () => preference.removeEventListener("change", updatePreference)
  }, [])

  useEffect(() => {
    if (!isTouring) return

    const tourIds = ["sun", ...planets.map((planet) => planet.id)]
    const intervalId = window.setInterval(() => {
      setSelectedId((currentId) => {
        const currentIndex = tourIds.indexOf(currentId ?? "")
        return tourIds[(currentIndex + 1) % tourIds.length]
      })
    }, 4500)

    return () => window.clearInterval(intervalId)
  }, [isTouring])

  const selectedPlanet = planets.find((planet) => planet.id === selectedId)
  const selectedTitle = selectedId === "sun" ? "The Sun" : selectedPlanet?.name
  const selectedDetails = selectedPlanet ?? SUN_DETAILS
  const detailStats = selectedPlanet
    ? [
        {
          label: "Diameter",
          value: `${selectedPlanet.diameterKm.toLocaleString()} km`,
        },
        {
          label: "Distance from Sun",
          value:
            selectedPlanet.distanceAU === undefined
              ? "Not available"
              : `${selectedPlanet.distanceAU.toFixed(2)} AU`,
        },
        { label: "Orbital period", value: selectedPlanet.orbitalPeriod },
        { label: "Rotation period", value: selectedPlanet.rotationPeriod },
        { label: "Mean temperature", value: selectedPlanet.meanTemperature },
      ]
    : [
        { label: "Diameter", value: "1.39 million km" },
        { label: "Distance from Sun", value: "System centre" },
        { label: "Orbital period", value: SUN_DETAILS.orbitalPeriod },
        { label: "Rotation period", value: SUN_DETAILS.rotationPeriod },
        { label: "Surface temperature", value: SUN_DETAILS.meanTemperature },
      ]

  function enterOverview(): void {
    setIsExploring(true)
    setSelectedId(null)
    setIsTouring(false)
    setCameraNonce((nonce) => nonce + 1)
  }

  function returnHome(): void {
    setIsExploring(false)
    setSelectedId(null)
    setIsTouring(false)
    setViewMode("visual")
    setCameraNonce((nonce) => nonce + 1)
  }

  function selectPlanet(planetId: string | null): void {
    if (planetId !== null) setIsExploring(true)
    setSelectedId(planetId)
    setIsTouring(false)
    setSearchError(null)
  }

  function startGrandTour(): void {
    setIsExploring(true)
    setSelectedId("sun")
    setIsTouring(true)
    setCameraNonce((nonce) => nonce + 1)
  }

  function searchUniverse(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    const query = searchQuery.trim().toLowerCase()
    if (!query) return

    const match =
      query === "sun"
        ? "sun"
        : planets.find(
            (planet) =>
              planet.id === query ||
              planet.name.toLowerCase() === query ||
              planet.name.toLowerCase().startsWith(query),
          )?.id

    if (!match) {
      setSearchError("No matching world. Try a planet name.")
      return
    }

    selectPlanet(match)
  }

  return (
    <main className="solar-experience" id="home">
      <SpaceScene
        planets={planets}
        selectedId={selectedId}
        onSelect={selectPlanet}
        showLabels={isExploring && showLabels}
        viewMode={viewMode}
        reducedMotion={reducedMotion}
        intro={!isExploring}
        nonce={cameraNonce}
      />

      <header className="site-header">
        <button
          type="button"
          className="site-brand"
          onClick={returnHome}
          aria-label="BEYOND home"
        >
          <span className="brand-symbol" aria-hidden="true">B</span>
          <span>BEYOND</span>
        </button>
        <nav className="site-nav" aria-label="Main navigation">
          <button
            type="button"
            className="nav-link is-active"
            onClick={enterOverview}
          >
            Explore
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={returnHome}
          >
            Discoveries
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={enterOverview}
          >
            Planets
          </button>
        </nav>
        <form className="header-search" onSubmit={searchUniverse} role="search">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value)
              setSearchError(null)
            }}
            placeholder="Search the universe"
            aria-label="Search planets"
            aria-invalid={searchError !== null}
            aria-describedby={searchError ? "search-error" : undefined}
          />
          {searchError && (
            <span className="search-error" id="search-error" role="alert">
              {searchError}
            </span>
          )}
        </form>
        <span className="user-avatar" aria-label="BEYOND profile">B</span>
      </header>

      {!isExploring ? (
        <section className="welcome-screen" aria-labelledby="welcome-title">
          <div className="hero-copy">
            <span className="hero-eyebrow">AN IMMERSIVE UNIVERSE EXPLORER</span>
            <h1 id="welcome-title">BEYOND</h1>
            <p>Your universe is waiting.</p>
            <button
              type="button"
              className="primary-button"
              onClick={enterOverview}
            >
              Start exploring <span aria-hidden="true">→</span>
            </button>
          </div>
          <button
            type="button"
            className="discovery-card"
            onClick={() => selectPlanet("saturn")}
          >
            <span className="discovery-kicker">DISCOVERY OF THE DAY</span>
            <strong>Saturn's rings</strong>
            <span>Ice and rock form one of the solar system's most striking sights.</span>
            <span className="discovery-link">Explore Saturn <span aria-hidden="true">→</span></span>
          </button>
        </section>
      ) : (
        <>
          <section className="explorer-toolbar" aria-label="Solar system controls">
            <div className="view-toggle" role="group" aria-label="Display scale">
              <button
                type="button"
                className={viewMode === "visual" ? "is-active" : ""}
                aria-pressed={viewMode === "visual"}
                onClick={() => setViewMode("visual")}
              >
                Visual
              </button>
              <button
                type="button"
                className={viewMode === "scale" ? "is-active" : ""}
                aria-pressed={viewMode === "scale"}
                onClick={() => setViewMode("scale")}
              >
                Scale
              </button>
            </div>
            <button type="button" className="tool-button" onClick={enterOverview}>
              Reset view
            </button>
            <button
              type="button"
              className={`tool-button grand-tour-button${isTouring ? " is-active" : ""}`}
              aria-pressed={isTouring}
              onClick={() => (isTouring ? setIsTouring(false) : startGrandTour())}
            >
              {isTouring ? "End tour" : "Grand Tour"}
            </button>
            <button
              type="button"
              className="tool-button labels-button"
              aria-pressed={showLabels}
              onClick={() => setShowLabels((visible) => !visible)}
            >
              {showLabels ? "Labels on" : "Labels off"}
            </button>
          </section>

          <p className="mode-explanation">
            {viewMode === "visual"
              ? "Visual mode: sizes and distances are adjusted so every planet is easy to see. Not to scale."
              : "Scale mode: planet sizes use diameter ratios and orbital distances are compressed."}
          </p>

          {selectedTitle && (
            <aside className="planet-detail-panel" aria-labelledby="planet-detail-title">
              <div className="detail-heading">
                <span
                  className={`detail-planet-icon${selectedPlanet ? "" : " is-sun"}`}
                  style={{ backgroundColor: selectedPlanet?.color ?? "#ffb84d" }}
                  aria-hidden="true"
                />
                <div>
                  <h2 id="planet-detail-title">{selectedTitle}</h2>
                  <p>{selectedDetails.category}</p>
                </div>
                <button
                  type="button"
                  className="close-detail-button"
                  aria-label={`Close ${selectedTitle} details`}
                  onClick={() => selectPlanet(null)}
                >
                  ×
                </button>
              </div>

              {selectedPlanet ? (
                <div className="planet-preview">
                  <PlanetHero
                    key={selectedPlanet.id}
                    planet={selectedPlanet}
                    reducedMotion={reducedMotion}
                    height="150px"
                  />
                </div>
              ) : (
                <div className="sun-preview" aria-hidden="true">
                  <span />
                </div>
              )}

              <p className="detail-description">{selectedDetails.description}</p>
              <div className="detail-stat-grid">
                {detailStats.map((stat) => (
                  <div className="detail-stat" key={stat.label}>
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="back-to-system"
                onClick={() => selectPlanet(null)}
              >
                Back to the solar system <span aria-hidden="true">→</span>
              </button>
            </aside>
          )}

          <footer className="experience-footer">
            <div className="planet-picker" role="group" aria-label="Choose a planet">
              <button
                type="button"
                className={`planet-chip sun-chip${selectedId === "sun" ? " is-active" : ""}`}
                onClick={() => selectPlanet("sun")}
                aria-pressed={selectedId === "sun"}
              >
                <span className="planet-dot" />
                Sun
              </button>
              {planets.map((planet) => (
                <button
                  key={planet.id}
                  type="button"
                  className={`planet-chip${selectedId === planet.id ? " is-active" : ""}`}
                  onClick={() => selectPlanet(planet.id)}
                  aria-pressed={selectedId === planet.id}
                >
                  <span
                    className="planet-dot"
                    style={{ backgroundColor: planet.color }}
                  />
                  {planet.name}
                </button>
              ))}
            </div>
            <p className="interaction-hint">
              Drag to rotate · Scroll or pinch to zoom · Click a planet
            </p>
          </footer>
        </>
      )}
    </main>
  )
}
