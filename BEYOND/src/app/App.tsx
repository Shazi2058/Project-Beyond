import { useEffect, useState } from 'react'
import SpaceScene from '../components/SpaceScene'
import { planets } from '../data/planets'

function getReducedMotionPreference(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<"visual" | "scale">("visual")
  const [reducedMotion, setReducedMotion] = useState(getReducedMotionPreference)

  useEffect(function trackReducedMotionPreference() {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

    function updatePreference(event: MediaQueryListEvent): void {
      setReducedMotion(event.matches)
    }

    preference.addEventListener('change', updatePreference)

    return function stopTrackingPreference(): void {
      preference.removeEventListener('change', updatePreference)
    }
  }, [])

  function handleSelectPlanet(planetId: string | null): void {
    setSelectedId(planetId)
  }

  function handleToggleViewMode(): void {
    setViewMode(function toggleMode(currentMode) {
      return currentMode === "visual" ? "scale" : "visual"
    })
  }

  const selectedPlanet = planets.find(function findPlanet(planet) {
    return planet.id === selectedId
  })
  const selectedName = selectedId === "sun" ? "Sun" : selectedPlanet?.name

  return (
    <main className="scene-container" style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <SpaceScene
        planets={planets}
        selectedId={selectedId}
        onSelect={handleSelectPlanet}
        showLabels={true}
        viewMode={viewMode}
        reducedMotion={reducedMotion}
        reduced={reducedMotion}
        intro={false}
        nonce={0}
      />
      <button
        type="button"
        onClick={handleToggleViewMode}
        style={{ position: 'absolute', top: 16, right: 16 }}
      >
        Size mode: {viewMode}
      </button>
      <p
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          color: 'white',
          margin: 0,
          pointerEvents: 'none',
        }}
      >
        {selectedName ? `Selected: ${selectedName}` : 'Click a planet or the Sun'}
      </p>
    </main>
  )
}