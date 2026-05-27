import {
  Box,
  Flex,
  Grid,
  Container,
  Section,
  Heading,
  Text,
  Card,
  Badge,
  Button,
} from '@radix-ui/themes';

export function LayoutShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Layout</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Box, Flex, Grid, Container, and Section for composing layouts.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Box</Heading>
        <Text size="2" color="gray" as="p" mb="3">Primitive layout component — padding, background, borders</Text>
        <Flex direction="column" gap="3">
          <Box p="4" style={{ background: 'var(--gray-a2)', borderRadius: 'var(--radius-3)' }}>
            <Text>p=&quot;4&quot; with gray-a2 background</Text>
          </Box>
          <Box p="3" m="2" style={{ background: 'var(--blue-a2)', borderRadius: 'var(--radius-3)' }}>
            <Text>p=&quot;3&quot; m=&quot;2&quot; with blue-a2 background</Text>
          </Box>
          <Box p="5" style={{ background: 'var(--green-a2)', border: '1px solid var(--green-a5)', borderRadius: 'var(--radius-3)' }}>
            <Text>p=&quot;5&quot; with green background and border</Text>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Flex — Direction</Heading>
        <Text size="2" color="gray" as="p" mb="3">row, column, and reverse directions</Text>
        <Flex direction="column" gap="3">
          <Box>
            <Text size="2" color="gray" as="p" mb="1">direction=&quot;row&quot; (default)</Text>
            <Flex gap="2" wrap="wrap">
              {['Item 1', 'Item 2', 'Item 3', 'Item 4'].map((item) => (
                <Box key={item} p="2" style={{ background: 'var(--blue-a2)', borderRadius: 'var(--radius-2)' }}>
                  <Text size="2">{item}</Text>
                </Box>
              ))}
            </Flex>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">direction=&quot;column&quot;</Text>
            <Flex direction="column" gap="2" style={{ width: 200 }}>
              {['Item 1', 'Item 2', 'Item 3'].map((item) => (
                <Box key={item} p="2" style={{ background: 'var(--green-a2)', borderRadius: 'var(--radius-2)' }}>
                  <Text size="2">{item}</Text>
                </Box>
              ))}
            </Flex>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">direction=&quot;row-reverse&quot;</Text>
            <Flex direction="row-reverse" gap="2" wrap="wrap">
              {['Item 1', 'Item 2', 'Item 3', 'Item 4'].map((item) => (
                <Box key={item} p="2" style={{ background: 'var(--orange-a2)', borderRadius: 'var(--radius-2)' }}>
                  <Text size="2">{item}</Text>
                </Box>
              ))}
            </Flex>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Flex — Gap</Heading>
        <Text size="2" color="gray" as="p" mb="3">Spacing between flex children</Text>
        <Flex direction="column" gap="4">
          {['1', '2', '3', '4', '5', '6'].map((gap) => (
            <Box key={gap}>
              <Text size="2" color="gray" as="p" mb="1">gap=&quot;{gap}&quot;</Text>
              <Flex gap={gap}>
                {Array.from({ length: 4 }, (_, i) => (
                  <Box key={i} p="2" style={{ background: 'var(--purple-a2)', borderRadius: 'var(--radius-2)', minWidth: 60 }}>
                    <Text size="2">Box {i + 1}</Text>
                  </Box>
                ))}
              </Flex>
            </Box>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Flex — Align & Justify</Heading>
        <Text size="2" color="gray" as="p" mb="3">Alignment and distribution of space</Text>
        <Flex direction="column" gap="3">
          <Box>
            <Text size="2" color="gray" as="p" mb="1">align=&quot;center&quot; justify=&quot;start&quot;</Text>
            <Flex align="center" justify="start" gap="3" style={{ background: 'var(--gray-a2)', padding: 'var(--space-3)', borderRadius: 'var(--radius-2)' }}>
              <Box p="3" style={{ background: 'var(--blue-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">A</Text></Box>
              <Box p="5" style={{ background: 'var(--green-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">B</Text></Box>
              <Box p="2" style={{ background: 'var(--orange-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">C</Text></Box>
            </Flex>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">align=&quot;center&quot; justify=&quot;center&quot;</Text>
            <Flex align="center" justify="center" gap="3" style={{ background: 'var(--gray-a2)', padding: 'var(--space-3)', borderRadius: 'var(--radius-2)' }}>
              <Box p="3" style={{ background: 'var(--blue-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">A</Text></Box>
              <Box p="5" style={{ background: 'var(--green-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">B</Text></Box>
              <Box p="2" style={{ background: 'var(--orange-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">C</Text></Box>
            </Flex>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">align=&quot;center&quot; justify=&quot;between&quot;</Text>
            <Flex align="center" justify="between" gap="3" style={{ background: 'var(--gray-a2)', padding: 'var(--space-3)', borderRadius: 'var(--radius-2)' }}>
              <Box p="3" style={{ background: 'var(--blue-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">A</Text></Box>
              <Box p="5" style={{ background: 'var(--green-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">B</Text></Box>
              <Box p="2" style={{ background: 'var(--orange-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">C</Text></Box>
            </Flex>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">align=&quot;end&quot; justify=&quot;end&quot;</Text>
            <Flex align="end" justify="end" gap="3" style={{ background: 'var(--gray-a2)', padding: 'var(--space-3)', borderRadius: 'var(--radius-2)' }}>
              <Box p="3" style={{ background: 'var(--blue-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">A</Text></Box>
              <Box p="5" style={{ background: 'var(--green-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">B</Text></Box>
              <Box p="2" style={{ background: 'var(--orange-a3)', borderRadius: 'var(--radius-2)' }}><Text size="1">C</Text></Box>
            </Flex>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Flex — Wrap</Heading>
        <Text size="2" color="gray" as="p" mb="3">Wrapping behavior for responsive layouts</Text>
        <Flex direction="column" gap="3">
          <Box>
            <Text size="2" color="gray" as="p" mb="1">wrap=&quot;wrap&quot; (items wrap to next line)</Text>
            <Flex wrap="wrap" gap="3">
              {Array.from({ length: 12 }, (_, i) => (
                <Box key={i} p="3" style={{ background: `var(--blue-a${(i % 4) + 2})`, borderRadius: 'var(--radius-2)', minWidth: 120 }}>
                  <Text size="2">Item {i + 1}</Text>
                </Box>
              ))}
            </Flex>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Grid — Columns</Heading>
        <Text size="2" color="gray" as="p" mb="3">Responsive column grids</Text>
        <Flex direction="column" gap="4">
          <Box>
            <Text size="2" color="gray" as="p" mb="1">columns=&quot;2&quot;</Text>
            <Grid columns="2" gap="3">
              {Array.from({ length: 4 }, (_, i) => (
                <Card key={i} size="1">
                  <Flex p="3" align="center" gap="2">
                    <Badge color={['blue', 'green', 'orange', 'purple'][i % 4]} variant="soft">
                      Cell {i + 1}
                    </Badge>
                  </Flex>
                </Card>
              ))}
            </Grid>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">columns=&quot;3&quot;</Text>
            <Grid columns="3" gap="3">
              {Array.from({ length: 6 }, (_, i) => (
                <Card key={i} size="1">
                  <Flex p="3" direction="column" gap="1">
                    <Text weight="bold" size="2">Card {i + 1}</Text>
                    <Text size="1" color="gray">Grid item</Text>
                  </Flex>
                </Card>
              ))}
            </Grid>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">columns=&quot;4&quot;</Text>
            <Grid columns="4" gap="3">
              {Array.from({ length: 8 }, (_, i) => (
                <Box key={i} p="3" style={{ background: 'var(--gray-a2)', borderRadius: 'var(--radius-2)', textAlign: 'center' }}>
                  <Text size="2">{i + 1}</Text>
                </Box>
              ))}
            </Grid>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Grid — Rows & Flow</Heading>
        <Text size="2" color="gray" as="p" mb="3">Grid with explicit rows</Text>
        <Grid columns="3" rows="repeat(2, 64px)" gap="3">
          {Array.from({ length: 6 }, (_, i) => (
            <Box key={i} p="3" style={{ background: `var(--indigo-a${(i % 4) + 2})`, borderRadius: 'var(--radius-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Text size="2">Row {Math.floor(i / 3) + 1}, Col {(i % 3) + 1}</Text>
            </Box>
          ))}
        </Grid>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Grid — Responsive Columns</Heading>
        <Text size="2" color="gray" as="p" mb="3">Responsive column definitions (initial 1, sm 2, md 3)</Text>
        <Grid columns={{ initial: '1', sm: '2', md: '3' }} gap="3">
          {Array.from({ length: 6 }, (_, i) => (
            <Card key={i} size="2">
              <Flex p="3" direction="column" gap="2" align="center">
                <Text size="6">{['📐', '🎨', '⚡', '🔧', '📊', '🚀'][i]}</Text>
                <Text weight="bold">Feature {i + 1}</Text>
                <Text size="2" color="gray">Responsive grid item</Text>
              </Flex>
            </Card>
          ))}
        </Grid>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Container</Heading>
        <Text size="2" color="gray" as="p" mb="3">Constraining content width</Text>
        <Flex direction="column" gap="4">
          {['1', '2', '3', '4'].map((size) => (
            <Container key={size} size={size}>
              <Box p="4" style={{ background: 'var(--gray-a2)', borderRadius: 'var(--radius-3)' }}>
                <Flex justify="between" align="center">
                  <Text weight="bold">Container size=&quot;{size}&quot;</Text>
                  <Badge variant="soft" color="gray">max width</Badge>
                </Flex>
              </Box>
            </Container>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Section</Heading>
        <Text size="2" color="gray" as="p" mb="3">Full-width section blocks for page regions</Text>
        <Section style={{ background: 'var(--gray-a2)', borderRadius: 'var(--radius-3)' }}>
          <Container size="2">
            <Flex direction="column" gap="3" align="center">
              <Heading size="5">Section with Container</Heading>
              <Text size="2" color="gray" align="center">
                The Section component creates vertical spacing for a page region.
                Combined with Container, it constrains content width.
              </Text>
              <Flex gap="3" mt="2">
                <Button size="3">Get Started</Button>
                <Button size="3" variant="outline">Learn More</Button>
              </Flex>
            </Flex>
          </Container>
        </Section>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Layout Pattern — Sidebar + Content</Heading>
        <Text size="2" color="gray" as="p" mb="3">Common sidebar layout pattern</Text>
        <Box style={{ border: '1px solid var(--gray-a5)', borderRadius: 'var(--radius-3)', overflow: 'hidden' }}>
          <Flex>
            <Box
              p="4"
              style={{
                width: 200,
                background: 'var(--gray-a2)',
                borderRight: '1px solid var(--gray-a5)',
                minHeight: 250,
              }}
            >
              <Flex direction="column" gap="3">
                <Text weight="bold" size="2">Navigation</Text>
                {['Dashboard', 'Analytics', 'Settings', 'Users', 'Billing'].map((item) => (
                  <Text key={item} size="2" color="gray" style={{ cursor: 'pointer' }}>
                    {item}
                  </Text>
                ))}
              </Flex>
            </Box>
            <Box p="4" style={{ flex: 1 }}>
              <Flex direction="column" gap="3">
                <Heading size="4">Main Content Area</Heading>
                <Text size="2" color="gray">
                  This pattern uses a Flex container with a fixed-width sidebar and a flex-growing content area.
                </Text>
                <Grid columns="2" gap="3" mt="2">
                  <Card size="1">
                    <Flex p="3" direction="column" gap="1">
                      <Text weight="bold" size="2">Stat Card</Text>
                      <Text size="5" weight="bold">1,234</Text>
                      <Badge color="green" variant="soft" size="1">+12%</Badge>
                    </Flex>
                  </Card>
                  <Card size="1">
                    <Flex p="3" direction="column" gap="1">
                      <Text weight="bold" size="2">Active Users</Text>
                      <Text size="5" weight="bold">567</Text>
                      <Badge color="blue" variant="soft" size="1">+5%</Badge>
                    </Flex>
                  </Card>
                </Grid>
              </Flex>
            </Box>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
}