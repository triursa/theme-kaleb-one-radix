import React, { useState, useCallback } from 'react'
import { Box, Flex, Text, Container, ScrollArea } from '@radix-ui/themes'
import { PaletteSwitcher } from './components/PaletteSwitcher'
import { AppearanceToggle } from './components/AppearanceToggle'
import { Sidebar } from './components/Sidebar'
import { ComponentGallery } from './components/ComponentGallery'
import { CompositionSection } from './components/CompositionSection'
import { CodeExport } from './components/CodeExport'
import { palettes, paletteOrder } from './palettes'

export default function App({ initialPalette, initialAppearance }) {
  const [currentPaletteId, setCurrentPaletteId] = useState(initialPalette)
  const [appearance, setAppearance] = useState(initialAppearance)
  const [activeSection, setActiveSection] = useState('components')

  const currentPalette = palettes[currentPaletteId] || palettes.obsidian

  const handlePaletteChange = useCallback((paletteId) => {
    setCurrentPaletteId(paletteId)
    const params = new URLSearchParams(window.location.search)
    params.set('palette', paletteId)
    params.set('appearance', appearance)
    window.history.replaceState(null, '', `?${params.toString()}`)
  }, [appearance])

  const handleAppearanceChange = useCallback((newAppearance) => {
    setAppearance(newAppearance)
    const params = new URLSearchParams(window.location.search)
    params.set('palette', currentPaletteId)
    params.set('appearance', newAppearance)
    window.history.replaceState(null, '', `?${params.toString()}`)
  }, [currentPaletteId])

  // When appearance changes, we need to re-mount the Theme provider
  // This is handled by a key on the Theme component in main.jsx
  // Instead, we'll handle it with a version key
  const themeKey = `${currentPaletteId}-${appearance}`

  return (
    <Box style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Flex
        justify="between"
        align="center"
        px="5"
        py="3"
        style={{
          borderBottom: '1px solid var(--gray-a5)',
          background: 'var(--color-background)',
          flexShrink: 0,
        }}
      >
        <Flex align="center" gap="3">
          <Text size="5" weight="bold" style={{ letterSpacing: '-0.02em' }}>
            theme-kaleb-one-radix
          </Text>
          <Text size="2" color="gray">
            Radix Themes Showcase
          </Text>
        </Flex>
        <Flex align="center" gap="4">
          <PaletteSwitcher
            currentPaletteId={currentPaletteId}
            onPaletteChange={handlePaletteChange}
          />
          <AppearanceToggle
            appearance={appearance}
            onAppearanceChange={handleAppearanceChange}
          />
        </Flex>
      </Flex>

      {/* Body: sidebar + content */}
      <Flex style={{ flex: 1, overflow: 'hidden' }}>
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <ScrollArea style={{ flex: 1 }}>
          <Container size="3" px="5" py="5">
            {activeSection === 'components' && (
              <ComponentGallery key={themeKey} palette={currentPalette} appearance={appearance} />
            )}
            {activeSection === 'compositions' && (
              <CompositionSection key={themeKey} palette={currentPalette} appearance={appearance} />
            )}
            {activeSection === 'export' && (
              <CodeExport key={themeKey} palette={currentPalette} appearance={appearance} />
            )}
          </Container>
        </ScrollArea>
      </Flex>
    </Box>
  )
}