import { Button, Flex, Box, Heading, Text, IconButton } from '@radix-ui/themes';

const colors = ['red', 'crimson', 'orange', 'amber', 'yellow', 'lime', 'green', 'teal', 'cyan', 'blue', 'indigo', 'violet', 'purple', 'pink', 'gray'];
const variants = ['solid', 'soft', 'outline', 'ghost'];
const sizes = [1, 2, 3, 4];

export function ButtonsShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Button</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        All variants, sizes, and colors of the Button and IconButton components.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Variants</Heading>
        <Text size="2" color="gray" as="p" mb="3">solid, soft, outline, ghost</Text>
        <Flex direction="column" gap="4">
          {variants.map((variant) => (
            <Flex key={variant} align="center" gap="3" wrap="wrap">
              <Text size="2" style={{ minWidth: 80 }} weight="bold">{variant}</Text>
              {sizes.map((size) => (
                <Button key={`${variant}-${size}`} variant={variant} size={size}>
                  Size {size}
                </Button>
              ))}
            </Flex>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">High-contrast</Heading>
        <Text size="2" color="gray" as="p" mb="3">highContrast prop on each variant</Text>
        <Flex align="center" gap="3" wrap="wrap">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} highContrast>
              {variant}
            </Button>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Colors</Heading>
        <Text size="2" color="gray" as="p" mb="3">All accent colors with solid variant</Text>
        <Flex align="center" gap="2" wrap="wrap">
          {colors.map((color) => (
            <Button key={color} color={color} variant="solid">
              {color}
            </Button>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Colors + Soft</Heading>
        <Text size="2" color="gray" as="p" mb="3">All accent colors with soft variant</Text>
        <Flex align="center" gap="2" wrap="wrap">
          {colors.map((color) => (
            <Button key={color} color={color} variant="soft">
              {color}
            </Button>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Colors + Outline</Heading>
        <Text size="2" color="gray" as="p" mb="3">All accent colors with outline variant</Text>
        <Flex align="center" gap="2" wrap="wrap">
          {colors.map((color) => (
            <Button key={color} color={color} variant="outline">
              {color}
            </Button>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Radius</Heading>
        <Text size="2" color="gray" as="p" mb="3">none, small, medium, large, full</Text>
        <Flex align="center" gap="3" wrap="wrap">
          {['none', 'small', 'medium', 'large', 'full'].map((radius) => (
            <Button key={radius} radius={radius}>
              {radius}
            </Button>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">States</Heading>
        <Text size="2" color="gray" as="p" mb="3">Loading and disabled states</Text>
        <Flex align="center" gap="3" wrap="wrap">
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button variant="soft" disabled>Disabled soft</Button>
          <Button variant="outline" disabled>Disabled outline</Button>
          <Button variant="ghost" disabled>Disabled ghost</Button>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">IconButton</Heading>
        <Text size="2" color="gray" as="p" mb="3">Icon-only buttons in all variants and sizes</Text>
        <Flex direction="column" gap="3">
          {variants.map((variant) => (
            <Flex key={variant} align="center" gap="2">
              <Text size="2" style={{ minWidth: 80 }} weight="bold">{variant}</Text>
              {sizes.map((size) => (
                <IconButton key={`${variant}-${size}`} variant={variant} size={size} aria-label={`${variant} icon size ${size}`}>
                  {size <= 2 ? '✦' : size === 3 ? '⚙' : '★'}
                </IconButton>
              ))}
            </Flex>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Button Group Pattern</Heading>
        <Text size="2" color="gray" as="p" mb="3">Buttons composed with Flex for group layouts</Text>
        <Flex direction="column" gap="3">
          <Flex gap="2">
            <Button variant="solid">Save</Button>
            <Button variant="soft">Cancel</Button>
            <Button color="red" variant="soft">Delete</Button>
          </Flex>
          <Flex gap="2">
            <IconButton variant="outline" aria-label="Bold"><b>B</b></IconButton>
            <IconButton variant="outline" aria-label="Italic"><i>I</i></IconButton>
            <IconButton variant="outline" aria-label="Underline"><u>U</u></IconButton>
          </Flex>
          <Flex gap="2" align="center">
            <Button size="3" variant="solid">Primary Action</Button>
            <IconButton size="3" variant="outline" aria-label="More options">⋮</IconButton>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}