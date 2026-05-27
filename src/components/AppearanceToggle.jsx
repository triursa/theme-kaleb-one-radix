import React from 'react'
import { Flex, Button } from '@radix-ui/themes'

export function AppearanceToggle({ appearance, onAppearanceChange }) {
  return (
    <Flex align="center" gap="2">
      <Button
        size="1"
        variant={appearance === 'dark' ? 'solid' : 'outline'}
        color={appearance === 'dark' ? undefined : 'gray'}
        onClick={() => onAppearanceChange('dark')}
      >
        ☾ Dark
      </Button>
      <Button
        size="1"
        variant={appearance === 'light' || appearance === 'inherit' ? 'solid' : 'outline'}
        color={appearance === 'light' || appearance === 'inherit' ? undefined : 'gray'}
        onClick={() => onAppearanceChange('inherit')}
      >
        ☀ Light
      </Button>
    </Flex>
  )
}