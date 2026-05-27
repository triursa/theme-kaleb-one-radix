import React from 'react'
import { Flex, Text, Badge } from '@radix-ui/themes'
import { palettes, paletteOrder } from '../palettes'

export function PaletteSwitcher({ currentPaletteId, onPaletteChange }) {
  return (
    <Flex align="center" gap="2">
      {paletteOrder.map((id) => {
        const p = palettes[id]
        const isActive = id === currentPaletteId
        return (
          <Badge
            key={id}
            size="2"
            variant={isActive ? 'solid' : 'outline'}
            color={isActive ? undefined : 'gray'}
            style={{
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onClick={() => onPaletteChange(id)}
          >
            {p.name}
          </Badge>
        )
      })}
    </Flex>
  )
}