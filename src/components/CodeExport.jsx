import React, { useState } from 'react'
import { Box, Flex, Text, Heading, Button, Tabs } from '@radix-ui/themes'
import { palettes } from '../palettes'

function generateThemeCode(palette, appearance) {
  const p = palettes[palette.id] || palette
  const apperanceProp = appearance === 'dark' ? 'dark' : 'inherit'
  return `<Theme
  accentColor="${p.accentColor}"
  appearance="${appearance === 'dark' ? 'dark' : 'inherit'}"
  radius="${p.radius}"
  scaling="${p.scaling}"
  grayColor="${p.grayColor}"
>
  <App />
</Theme>`
}

function generateProviderCode(palette, appearance) {
  const p = palettes[palette.id] || palette
  return `// src/palettes.js
export const palettes = {
  ${palette.id}: {
    id: '${palette.id}',
    name: '${p.name}',
    accentColor: '${p.accentColor}',
    radius: '${p.radius}',
    scaling: '${p.scaling}',
    grayColor: '${p.grayColor}',
  },
  // ... other palettes
};

// In your App.jsx:
import { Theme } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';
import { palettes } from './palettes';

const palette = palettes['${palette.id}'];

<Theme
  accentColor={palette.accentColor}
  appearance="${appearance === 'dark' ? 'dark' : 'inherit'}"
  radius={palette.radius}
  scaling={palette.scaling}
  grayColor={palette.grayColor}
>
  <YourApp />
</Theme>`
}

function generateInstallCode() {
  return `# Install Radix Themes
npm install @radix-ui/themes

# If using individual primitives
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu \\
  @radix-ui/react-popover @radix-ui/react-tooltip`
}

function generateComponentImports() {
  return `// Common Radix imports
import { Button, Card, Badge, TextField, Dialog, 
         Callout, Table, Tabs, Avatar, Progress, 
         DropdownMenu, Tooltip, Switch, Checkbox,
         Select, Flex, Box, Text, Heading, Separator,
         Theme } from '@radix-ui/themes'
import '@radix-ui/themes/styles.css'`
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <Button size="1" variant="ghost" color="gray" onClick={handleCopy} style={{ position: 'absolute', top: '8px', right: '8px' }}>
      {copied ? '✓ Copied' : 'Copy'}
    </Button>
  )
}

function CodeBlock({ title, code, language = 'jsx' }) {
  return (
    <Box mb="5">
      <Flex justify="between" align="center" mb="2">
        <Text size="2" weight="5">{title}</Text>
        <Badge variant="soft" size="1">{language}</Badge>
      </Flex>
      <Box style={{ position: 'relative' }}>
        <div className="code-block">
          <pre><code>{code}</code></pre>
        </div>
        <CopyButton text={code} />
      </Box>
    </Box>
  )
}

export function CodeExport({ palette, appearance }) {
  return (
    <Box className="section-enter">
      <Heading size="6" mb="1">Code Export</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Copy-ready code snippets for <Text weight="bold" color="accent">{palette.name}</Text> palette. Auto-updates when you switch palettes.
      </Text>

      <CodeBlock title="Theme Provider Setup" code={generateThemeCode(palette, appearance)} />
      <CodeBlock title="Palette Config + Provider" code={generateProviderCode(palette, appearance)} />
      <CodeBlock title="Installation" code={generateInstallCode()} language="bash" />
      <CodeBlock title="Component Imports" code={generateComponentImports()} />

      <Box mt="6" p="4" style={{ background: 'var(--gray-a2)', borderRadius: 'var(--radius-3)' }}>
        <Flex gap="3" align="center">
          <Text size="2" color="gray">
            💡 These snippets use the current palette (<Text weight="bold">{palette.name}</Text>) and appearance (<Text weight="bold">{appearance === 'dark' ? 'Dark' : 'Light'}</Text>). Switch palettes using the header controls to update.
          </Text>
        </Flex>
      </Box>
    </Box>
  )
}