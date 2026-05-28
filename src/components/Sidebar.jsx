import React from 'react'
import { Box, Flex, Text, Separator } from '@radix-ui/themes'

export const sections = [
  { id: 'components', label: 'Components', icon: '🧩' },
  { id: 'compositions', label: 'Compositions', icon: '🏗️' },
  { id: 'export', label: 'Code Export', icon: '📋' },
]

export function Sidebar({ activeSection, onSectionChange, onClose }) {
  const handleSectionClick = (id) => {
    onSectionChange(id)
    onClose?.()
  }

  return (
    <Box
      className="showcase-sidebar"
      style={{
        width: 'var(--showcase-sidebar-width, 220px)',
        borderRight: '1px solid var(--gray-a5)',
        background: 'var(--color-background)',
        flexShrink: 0,
        padding: 'var(--space-4) var(--space-2)',
      }}
    >
      <Flex direction="column" gap="1">
        {sections.map((section) => (
          <Box
            key={section.id}
            className="sidebar-nav-item"
            data-active={activeSection === section.id}
            onClick={() => handleSectionClick(section.id)}
            p="2"
          >
            <Flex align="center" gap="2">
              <Text size="2">{section.icon}</Text>
              <Text size="2" weight={activeSection === section.id ? '6' : '4'}>
                {section.label}
              </Text>
            </Flex>
          </Box>
        ))}
      </Flex>

      <Separator my="4" size="4" />

      <Flex direction="column" gap="2" px="2">
        <Text size="1" color="gray" weight="5">DESIGN SYSTEM</Text>
        <Text size="2" color="gray">Radix Themes</Text>
        <Text size="1" color="gray" style={{ marginTop: 'var(--space-3)' }}>FRAMEWORK</Text>
        <Text size="2" color="gray">React 19</Text>
      </Flex>
    </Box>
  )
}