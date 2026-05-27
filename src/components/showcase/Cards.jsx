import { Card, Flex, Box, Heading, Text, Badge, Avatar, Inset } from '@radix-ui/themes';

export function CardsShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Card</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Card component with different sizes, compositions, and interactive variants.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Sizes</Heading>
        <Text size="2" color="gray" as="p" mb="3">Card sizes 1–3</Text>
        <Flex direction="column" gap="4">
          {[1, 2, 3].map((size) => (
            <Card key={size} size={size}>
              <Flex direction="column" gap="2">
                <Heading size={size === 1 ? 3 : size === 2 ? 4 : 5}>
                  Card Size {size}
                </Heading>
                <Text size={size === 1 ? 1 : 2}>
                  This is a card with size {size}. The card component provides a contained surface for grouping content.
                </Text>
              </Flex>
            </Card>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Variants</Heading>
        <Text size="2" color="gray" as="p" mb="3">surface (default), classic, and ghost</Text>
        <Flex direction="column" gap="4">
          {['surface', 'classic', 'ghost'].map((variant) => (
            <Card key={variant} variant={variant} size="2">
              <Flex direction="column" gap="2">
                <Text weight="bold">{variant.charAt(0).toUpperCase() + variant.slice(1)} Variant</Text>
                <Text size="2">Card styled with the <code>{variant}</code> variant.</Text>
              </Flex>
            </Card>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Interactive Card</Heading>
        <Text size="2" color="gray" as="p" mb="3">Card as="button" for clickable cards</Text>
        <Flex gap="4" wrap="wrap">
          <Card as="button" size="2" style={{ cursor: 'pointer', textAlign: 'left' }}>
            <Flex direction="column" gap="1">
              <Text weight="bold">Clickable Card</Text>
              <Text size="2" color="gray">This card is rendered as a button element.</Text>
            </Flex>
          </Card>
          <Card as="button" variant="classic" size="2" style={{ cursor: 'pointer', textAlign: 'left' }}>
            <Flex direction="column" gap="1">
              <Text weight="bold">Classic Clickable</Text>
              <Text size="2" color="gray">A classic variant clickable card.</Text>
            </Flex>
          </Card>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Card with Inset</Heading>
        <Text size="2" color="gray" as="p" mb="3">Using Inset for image-like regions inside cards</Text>
        <Flex gap="4" wrap="wrap">
          <Card size="2" style={{ maxWidth: 320 }}>
            <Inset clip="padding-box" side="top" pb="current">
              <Box
                style={{
                  height: 140,
                  background: 'linear-gradient(135deg, var(--accent-5), var(--accent-8))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text size="5" weight="bold" style={{ color: 'white' }}>Hero Image</Text>
              </Box>
            </Inset>
            <Flex direction="column" gap="1" p="3">
              <Text weight="bold">Card with Top Inset</Text>
              <Text size="2" color="gray">An inset region creates a contained area for images.</Text>
            </Flex>
          </Card>

          <Card size="2" style={{ maxWidth: 320 }}>
            <Flex gap="3" p="3">
              <Inset clip="padding-box" side="left" pr="current">
                <Box
                  style={{
                    width: 80,
                    height: 80,
                    background: 'linear-gradient(45deg, var(--blue-5), var(--blue-8))',
                    borderRadius: 'inherit',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text size="1" weight="bold" style={{ color: 'white' }}>IMG</Text>
                </Box>
              </Inset>
              <Flex direction="column" gap="1">
                <Text weight="bold">Side Inset</Text>
                <Text size="2" color="gray">An inset on the left side of the card.</Text>
              </Flex>
            </Flex>
          </Card>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Card Composition</Heading>
        <Text size="2" color="gray" as="p" mb="3">Cards with Avatar, Badge, and rich content</Text>
        <Flex direction="column" gap="4">
          <Card size="2">
            <Flex gap="3" align="center">
              <Avatar
                size="4"
                fallback="VS"
                color="blue"
                radius="full"
              />
              <Flex direction="column" gap="1">
                <Text weight="bold">Violet Summers</Text>
                <Text size="2" color="gray">Product Designer</Text>
              </Flex>
              <Badge color="green" variant="soft" ml="auto">Active</Badge>
            </Flex>
          </Card>

          <Card size="2" variant="classic">
            <Flex direction="column" gap="3">
              <Flex justify="between" align="center">
                <Text weight="bold">Project Status</Text>
                <Badge color="blue" variant="soft">In Progress</Badge>
              </Flex>
              <Flex direction="column" gap="1">
                <Flex justify="between">
                  <Text size="2" color="gray">Design</Text>
                  <Badge color="green" variant="outline" size="1">Complete</Badge>
                </Flex>
                <Flex justify="between">
                  <Text size="2" color="gray">Development</Text>
                  <Badge color="yellow" variant="outline" size="1">In Review</Badge>
                </Flex>
                <Flex justify="between">
                  <Text size="2" color="gray">Testing</Text>
                  <Badge color="gray" variant="outline" size="1">Pending</Badge>
                </Flex>
              </Flex>
            </Flex>
          </Card>

          <Card size="3">
            <Flex direction="column" gap="3">
              <Flex align="center" gap="3">
                <Avatar size="5" fallback="AC" color="crimson" radius="full" />
                <Flex direction="column" gap="0">
                  <Text weight="bold" size="4">Alex Chen</Text>
                  <Text size="2" color="gray">Senior Engineer · San Francisco</Text>
                </Flex>
              </Flex>
              <Box style={{ borderTop: '1px solid var(--gray-a5)', paddingTop: 'var(--space-3)' }}>
                <Text size="2" color="gray">
                  Building great user experiences with Radix Themes. Currently working on design system tooling and component libraries.
                </Text>
              </Box>
              <Flex gap="2" mt="1">
                <Badge color="blue" variant="soft">React</Badge>
                <Badge color="violet" variant="soft">TypeScript</Badge>
                <Badge color="orange" variant="soft">Design Systems</Badge>
              </Flex>
            </Flex>
          </Card>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Grid of Cards</Heading>
        <Text size="2" color="gray" as="p" mb="3">Cards in a responsive Flex grid layout</Text>
        <Flex gap="4" wrap="wrap">
          {[
            { title: 'Analytics', desc: 'Track user metrics', color: 'blue', icon: '📊' },
            { title: 'Security', desc: 'Protect your data', color: 'red', icon: '🔒' },
            { title: 'Storage', desc: 'Manage file uploads', color: 'green', icon: '💾' },
            { title: 'Network', desc: 'Configure connections', color: 'orange', icon: '🌐' },
          ].map((item) => (
            <Card key={item.title} size="2" style={{ flex: '1 1 200px', minWidth: 200 }}>
              <Flex direction="column" gap="2" align="center" p="2">
                <Text size="6">{item.icon}</Text>
                <Text weight="bold">{item.title}</Text>
                <Text size="2" color="gray" align="center">{item.desc}</Text>
                <Badge color={item.color} variant="soft" size="1">{item.color}</Badge>
              </Flex>
            </Card>
          ))}
        </Flex>
      </Box>
    </Box>
  );
}