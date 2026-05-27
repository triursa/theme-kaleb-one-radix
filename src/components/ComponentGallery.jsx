import React, { useState } from 'react'
import { Box, Flex, Text, Heading, Separator, Tabs } from '@radix-ui/themes'
import { ButtonsShowcase } from './showcase/Buttons'
import { CardsShowcase } from './showcase/Cards'
import { DialogsShowcase } from './showcase/Dialogs'
import { InputsShowcase } from './showcase/Inputs'
import { DataListShowcase } from './showcase/DataList'
import { TablesShowcase } from './showcase/Tables'
import { NavigationShowcase } from './showcase/Navigation'
import { FeedbackShowcase } from './showcase/Feedback'
import { ControlsShowcase } from './showcase/Controls'
import { LayoutShowcase } from './showcase/Layout'

const categories = [
  { id: 'buttons', label: 'Buttons', icon: '🔘' },
  { id: 'cards', label: 'Cards', icon: '🃏' },
  { id: 'controls', label: 'Controls', icon: '🎛️' },
  { id: 'inputs', label: 'Inputs', icon: '📝' },
  { id: 'dialogs', label: 'Dialogs', icon: '💬' },
  { id: 'data-list', label: 'Data List', icon: '📊' },
  { id: 'tables', label: 'Tables', icon: '📋' },
  { id: 'navigation', label: 'Navigation', icon: '🧭' },
  { id: 'feedback', label: 'Feedback', icon: '🔔' },
  { id: 'layout', label: 'Layout', icon: '📐' },
]

export function ComponentGallery({ palette, appearance }) {
  const [activeCategory, setActiveCategory] = useState('buttons')

  return (
    <Box className="section-enter">
      <Heading size="6" mb="1">Component Gallery</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Every Radix UI component rendered with the <Text weight="bold" color="accent">{palette.name}</Text> palette.
      </Text>

      <Tabs.Root value={activeCategory} onValueChange={setActiveCategory}>
        <Tabs.List style={{ flexWrap: 'wrap', gap: '4px' }}>
          {categories.map((cat) => (
            <Tabs.Trigger key={cat.id} value={cat.id}>
              {cat.icon} {cat.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Box mt="5">
          <Tabs.Content value="buttons"><ButtonsShowcase /></Tabs.Content>
          <Tabs.Content value="cards"><CardsShowcase /></Tabs.Content>
          <Tabs.Content value="controls"><ControlsShowcase /></Tabs.Content>
          <Tabs.Content value="inputs"><InputsShowcase /></Tabs.Content>
          <Tabs.Content value="dialogs"><DialogsShowcase /></Tabs.Content>
          <Tabs.Content value="data-list"><DataListShowcase /></Tabs.Content>
          <Tabs.Content value="tables"><TablesShowcase /></Tabs.Content>
          <Tabs.Content value="navigation"><NavigationShowcase /></Tabs.Content>
          <Tabs.Content value="feedback"><FeedbackShowcase /></Tabs.Content>
          <Tabs.Content value="layout"><LayoutShowcase /></Tabs.Content>
        </Box>
      </Tabs.Root>
    </Box>
  )
}