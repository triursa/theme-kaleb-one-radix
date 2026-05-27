import { TextField, TextArea, Flex, Box, Heading, Text, Button } from '@radix-ui/themes';

export function InputsShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Inputs</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Text input components with sizes, variants, and composition patterns.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">TextField Sizes</Heading>
        <Text size="2" color="gray" as="p" mb="3">All three sizes of TextField</Text>
        <Flex direction="column" gap="3">
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Size 1</Text>
            <TextField.Root size="1" placeholder="Size 1 input…" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Size 2 (default)</Text>
            <TextField.Root size="2" placeholder="Size 2 input…" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Size 3</Text>
            <TextField.Root size="3" placeholder="Size 3 input…" />
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">TextField Variants</Heading>
        <Text size="2" color="gray" as="p" mb="3">surface, classic, and soft variants</Text>
        <Flex direction="column" gap="3">
          {['surface', 'classic', 'soft'].map((variant) => (
            <Box key={variant}>
              <Text size="2" color="gray" as="p" mb="1">{variant}</Text>
              <TextField.Root variant={variant} placeholder={`${variant} variant…`} />
            </Box>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">TextField States</Heading>
        <Text size="2" color="gray" as="p" mb="3">Various input states and configurations</Text>
        <Flex direction="column" gap="3">
          <Box>
            <Text size="2" color="gray" as="p" mb="1">With default value</Text>
            <TextField.Root defaultValue="hello@example.com" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Disabled</Text>
            <TextField.Root disabled placeholder="Disabled input" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Read-only</Text>
            <TextField.Root readOnly defaultValue="read-only-value" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Color prop (red for error)</Text>
            <TextField.Root color="red" placeholder="Error state input…" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Color prop (green for success)</Text>
            <TextField.Root color="green" placeholder="Valid input…" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Radius variations</Text>
            <Flex direction="column" gap="2">
              {['none', 'small', 'medium', 'large', 'full'].map((radius) => (
                <TextField.Root key={radius} radius={radius} placeholder={`Radius: ${radius}`} />
              ))}
            </Flex>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">TextField with Slot (Icons)</Heading>
        <Text size="2" color="gray" as="p" mb="3">Using TextField.Slot for prefix/suffix content</Text>
        <Flex direction="column" gap="3">
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Search with prefix icon</Text>
            <TextField.Root placeholder="Search docs…">
              <TextField.Slot>
                <Text size="2" color="gray">🔍</Text>
              </TextField.Slot>
            </TextField.Root>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Input with suffix</Text>
            <TextField.Root placeholder="Enter amount">
              <TextField.Slot>
                <Text size="2" color="gray">USD</Text>
              </TextField.Slot>
            </TextField.Root>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Both prefix and suffix</Text>
            <TextField.Root placeholder="Website URL">
              <TextField.Slot>
                <Text size="2" color="gray">🌐</Text>
              </TextField.Slot>
              <TextField.Slot>
                <Text size="2" color="gray">.com</Text>
              </TextField.Slot>
            </TextField.Root>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Composition: Search Bar</Heading>
        <Text size="2" color="gray" as="p" mb="3">TextField combined with Button for search patterns</Text>
        <Flex direction="column" gap="3">
          <Flex gap="2">
            <TextField.Root placeholder="Search…" style={{ flex: 1 }} />
            <Button>Search</Button>
          </Flex>
          <Flex gap="2">
            <TextField.Root placeholder="Search users…" size="3" style={{ flex: 1 }}>
              <TextField.Slot>
                <Text size="2" color="gray">@</Text>
              </TextField.Slot>
            </TextField.Root>
            <Button size="3">Find</Button>
          </Flex>
          <Flex gap="2">
            <TextField.Root size="1" placeholder="Filter…" style={{ flex: 1 }} variant="soft" />
            <Button size="1" variant="soft">Go</Button>
          </Flex>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">TextArea Sizes</Heading>
        <Text size="2" color="gray" as="p" mb="3">TextArea in all sizes</Text>
        <Flex direction="column" gap="3">
          {[1, 2, 3].map((size) => (
            <Box key={size}>
              <Text size="2" color="gray" as="p" mb="1">Size {size}</Text>
              <TextArea size={size} placeholder={`Size ${size} text area…`} />
            </Box>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">TextArea Variants</Heading>
        <Text size="2" color="gray" as="p" mb="3">surface, classic, and soft variants</Text>
        <Flex direction="column" gap="3">
          {['surface', 'classic', 'soft'].map((variant) => (
            <Box key={variant}>
              <Text size="2" color="gray" as="p" mb="1">{variant}</Text>
              <TextArea variant={variant} placeholder={`${variant} variant text area…`} rows={3} />
            </Box>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">TextArea States</Heading>
        <Text size="2" color="gray" as="p" mb="3">Disabled, read-only, resize controls</Text>
        <Flex direction="column" gap="3">
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Disabled</Text>
            <TextArea disabled placeholder="Disabled text area" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">With default value</Text>
            <TextArea defaultValue="This is some pre-filled content that demonstrates how TextArea looks with existing text." rows={3} />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Resize: vertical (default)</Text>
            <TextArea resize="vertical" placeholder="Resize vertically…" rows={2} />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Resize: none</Text>
            <TextArea resize="none" placeholder="Not resizable…" rows={2} />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="1">Color: red (error)</Text>
            <TextArea color="red" placeholder="Error state text area…" rows={2} />
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Form Pattern</Heading>
        <Text size="2" color="gray" as="p" mb="3">Complete form layout using inputs, labels, and buttons</Text>
        <Flex direction="column" gap="3" style={{ maxWidth: 400 }}>
          <Box>
            <Text as="div" size="2" weight="bold" mb="1">Full Name</Text>
            <TextField.Root placeholder="Enter your name" />
          </Box>
          <Box>
            <Text as="div" size="2" weight="bold" mb="1">Email</Text>
            <TextField.Root placeholder="you@example.com">
              <TextField.Slot>
                <Text size="2" color="gray">✉</Text>
              </TextField.Slot>
            </TextField.Root>
          </Box>
          <Box>
            <Text as="div" size="2" weight="bold" mb="1">Bio</Text>
            <TextArea placeholder="Tell us about yourself…" rows={3} />
          </Box>
          <Flex gap="2" mt="1">
            <Button>Submit</Button>
            <Button variant="soft" color="gray">Cancel</Button>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}