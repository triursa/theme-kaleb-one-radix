import React, { useState, useCallback, useEffect } from 'react'
import { Box, Flex, Text, Container, ScrollArea, IconButton, Dialog, Button } from '@radix-ui/themes'
import { PaletteSwitcher } from './components/PaletteSwitcher'
import { PaletteDropdown } from './components/PaletteDropdown'
import { AppearanceToggle } from './components/AppearanceToggle'
import { Sidebar, sections } from './components/Sidebar'
import { ComponentGallery } from './components/ComponentGallery'
import { CompositionSection } from './components/CompositionSection'
import { CodeExport } from './components/CodeExport'
import { palettes } from './palettes'

/** Mobile breakpoint — matches Radix Themes convention */
const MOBILE_BREAKPOINT = 768

function useIsMobile(breakpoint = MOBILE_BREAKPOINT) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < breakpoint
  )

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
    const handler = (e) => setIsMobile(e.matches)
    mql.addEventListener('change', handler)
    setIsMobile(mql.matches)
    return () => mql.removeEventListener('change', handler)
  }, [breakpoint])

  return isMobile
}

export default function App({
  initialPalette,
  initialAppearance,
  onPaletteChange,
  onAppearanceChange,
}) {
  const [activeSection, setActiveSection] = useState('components')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isMobile = useIsMobile()

  const currentPalette = palettes[initialPalette] || palettes.obsidian
  const themeKey = `${initialPalette}-${initialAppearance}`

  const handleSectionChange = useCallback((id) => {
    setActiveSection(id)
    setSidebarOpen(false)
  }, [])

  return (
    <Box style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Flex
        className="showcase-header"
        justify="between"
        align="center"
        px="4"
        py="3"
        style={{
          borderBottom: '1px solid var(--gray-a5)',
          background: 'var(--color-background)',
          flexShrink: 0,
          paddingTop: 'calc(var(--space-3) + env(safe-area-inset-top, 0px))',
        }}
      >
        <Flex align="center" gap="3">
          {isMobile && (
            <Dialog.Root open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <Dialog.Trigger>
                <IconButton size="2" variant="ghost" aria-label="Menu" style={{ minHeight: '44px', minWidth: '44px' }}>
                  ☰
                </IconButton>
              </Dialog.Trigger>
              <Dialog.Content
                className="sidebar-dialog"
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  bottom: 0,
                  width: '280px',
                  maxWidth: '85vw',
                  borderRadius: '0 var(--radius-4) var(--radius-4) 0',
                  padding: 0,
                  margin: 0,
                  transform: 'translateX(0)',
                }}
              >
                <Dialog.Title size="4" style={{ padding: 'var(--space-4) var(--space-4) 0' }}>
                  Navigate
                </Dialog.Title>
                <Dialog.Description asChild>
                  <Box style={{ padding: 'var(--space-2) var(--space-4)', color: 'var(--gray-9)' }}>
                    Pick a section to explore
                  </Box>
                </Dialog.Description>
                <Box style={{ padding: 'var(--space-2)' }}>
                  <Sidebar
                    activeSection={activeSection}
                    onSectionChange={handleSectionChange}
                    onClose={() => setSidebarOpen(false)}
                  />
                </Box>
                <Flex justify="end" style={{ padding: 'var(--space-3)', borderTop: '1px solid var(--gray-a4)' }}>
                  <Dialog.Close>
                    <Button variant="ghost" size="2" style={{ minHeight: '44px' }}>
                      Close
                    </Button>
                  </Dialog.Close>
                </Flex>
              </Dialog.Content>
            </Dialog.Root>
          )}
          <Text
            size={isMobile ? '3' : '5'}
            weight="bold"
            style={{ letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}
          >
            {isMobile ? 'radix themes' : 'theme-kaleb-one-radix'}
          </Text>
          {!isMobile && (
            <Text size="2" color="gray">
              Radix Themes Showcase
            </Text>
          )}
        </Flex>

        <Flex align="center" gap={isMobile ? '2' : '4'} className="header-controls">
          {isMobile ? (
            <PaletteDropdown
              currentPaletteId={initialPalette}
              onPaletteChange={onPaletteChange}
            />
          ) : (
            <PaletteSwitcher
              currentPaletteId={initialPalette}
              onPaletteChange={onPaletteChange}
            />
          )}
          <AppearanceToggle
            appearance={initialAppearance}
            onAppearanceChange={onAppearanceChange}
          />
        </Flex>
      </Flex>

      {/* Body: sidebar + content */}
      <Flex style={{ flex: 1, overflow: 'hidden' }}>
        {!isMobile && (
          <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        )}
        <ScrollArea style={{ flex: 1 }}>
          <Container size="3" px={isMobile ? '4' : '5'} py="5"
            style={{
              paddingBottom: isMobile
                ? 'calc(var(--space-5) + env(safe-area-inset-bottom, 0px))'
                : 'var(--space-5)',
            }}
          >
            {activeSection === 'components' && (
              <ComponentGallery key={themeKey} palette={currentPalette} appearance={initialAppearance} />
            )}
            {activeSection === 'compositions' && (
              <CompositionSection key={themeKey} palette={currentPalette} appearance={initialAppearance} />
            )}
            {activeSection === 'export' && (
              <CodeExport key={themeKey} palette={currentPalette} appearance={initialAppearance} />
            )}
          </Container>
        </ScrollArea>
      </Flex>
    </Box>
  )
}