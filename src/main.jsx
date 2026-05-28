import React, { useState, useCallback } from 'react'
import ReactDOM from 'react-dom/client'
import { Theme } from '@radix-ui/themes'
import '@radix-ui/themes/styles.css'
import App from './App'
import { palettes } from './palettes'
import './styles/showcase.css'

// Read palette + appearance from URL params, with defaults
const params = new URLSearchParams(window.location.search)
const initialPaletteId = params.get('palette') || 'obsidian'
const initialAppearance = params.get('appearance') || palettes[initialPaletteId]?.appearance || 'dark'

function Root() {
  const [currentPaletteId, setCurrentPaletteId] = useState(initialPaletteId)
  const [appearance, setAppearance] = useState(initialAppearance)

  const currentPalette = palettes[currentPaletteId] || palettes.obsidian

  const handlePaletteChange = useCallback((paletteId) => {
    setCurrentPaletteId(paletteId)
    const p = new URLSearchParams(window.location.search)
    p.set('palette', paletteId)
    p.set('appearance', appearance)
    window.history.replaceState(null, '', `?${p.toString()}`)
  }, [appearance])

  const handleAppearanceChange = useCallback((newAppearance) => {
    setAppearance(newAppearance)
    const p = new URLSearchParams(window.location.search)
    p.set('palette', currentPaletteId)
    p.set('appearance', newAppearance)
    window.history.replaceState(null, '', `?${p.toString()}`)
  }, [currentPaletteId])

  // Force Theme remount on palette/appearance change so CSS vars update
  const themeKey = `${currentPaletteId}-${appearance}`

  return (
    <React.StrictMode>
      <Theme
        key={themeKey}
        accentColor={currentPalette.accentColor}
        appearance={appearance}
        radius={currentPalette.radius}
        scaling={currentPalette.scaling}
        grayColor={currentPalette.grayColor}
      >
        <App
          initialPalette={currentPaletteId}
          initialAppearance={appearance}
          onPaletteChange={handlePaletteChange}
          onAppearanceChange={handleAppearanceChange}
        />
      </Theme>
    </React.StrictMode>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Root />)