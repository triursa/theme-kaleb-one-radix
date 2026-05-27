import React from 'react'
import ReactDOM from 'react-dom/client'
import { Theme } from '@radix-ui/themes'
import '@radix-ui/themes/styles.css'
import App from './App'
import { palettes } from './palettes'
import './styles/showcase.css'

// Read palette + appearance from URL params, with defaults
const params = new URLSearchParams(window.location.search)
const paletteId = params.get('palette') || 'obsidian'
const appearance = params.get('appearance') || palettes[paletteId]?.appearance || 'dark'

const palette = palettes[paletteId] || palettes.obsidian

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Theme
      accentColor={palette.accentColor}
      appearance={appearance}
      radius={palette.radius}
      scaling={palette.scaling}
      grayColor={palette.grayColor}
    >
      <App initialPalette={paletteId} initialAppearance={appearance} />
    </Theme>
  </React.StrictMode>,
)