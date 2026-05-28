import React from 'react'
import { Flex, Select } from '@radix-ui/themes'
import { palettes, paletteOrder } from '../palettes'

/**
 * Mobile-friendly palette switcher using Radix Select dropdown.
 * Used on compact/medium viewports where Badge row would overflow.
 */
export function PaletteDropdown({ currentPaletteId, onPaletteChange }) {
  return (
    <Select.Root value={currentPaletteId} onValueChange={onPaletteChange}>
      <Select.Trigger
        className="palette-dropdown-trigger"
        style={{ minHeight: '44px' }}
      />
      <Select.Content>
        {paletteOrder.map((id) => {
          const p = palettes[id]
          return (
            <Select.Item key={id} value={id}>
              <Flex align="center" gap="2">
                <Box
                  className="palette-swatch-indicator"
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: 'var(--radius-full)',
                    background: `var(--${p.accentColor}-9)`,
                    flexShrink: 0,
                  }}
                />
                {p.name}
              </Flex>
            </Select.Item>
          )
        })}
      </Select.Content>
    </Select.Root>
  )
}