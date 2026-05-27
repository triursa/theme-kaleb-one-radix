import {
  Checkbox,
  Switch,
  RadioGroup,
  Slider,
  SegmentedControl,
  Select,
  Flex,
  Box,
  Heading,
  Text,
} from '@radix-ui/themes';

export function ControlsShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Controls</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Selection controls, sliders, and segmented controls for user input.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Checkbox</Heading>
        <Text size="2" color="gray" as="p" mb="3">All sizes, with default/checked/disabled states</Text>
        <Flex direction="column" gap="4">
          <Flex align="center" gap="4">
            <Text size="2" weight="bold" style={{ minWidth: 60 }}>Size 1</Text>
            <Checkbox size="1" />
            <Checkbox size="1" defaultChecked />
            <Checkbox size="1" disabled />
            <Checkbox size="1" defaultChecked disabled />
          </Flex>
          <Flex align="center" gap="4">
            <Text size="2" weight="bold" style={{ minWidth: 60 }}>Size 2</Text>
            <Checkbox size="2" />
            <Checkbox size="2" defaultChecked />
            <Checkbox size="2" disabled />
            <Checkbox size="2" defaultChecked disabled />
          </Flex>
          <Flex align="center" gap="4">
            <Text size="2" weight="bold" style={{ minWidth: 60 }}>Size 3</Text>
            <Checkbox size="3" />
            <Checkbox size="3" defaultChecked />
            <Checkbox size="3" disabled />
            <Checkbox size="3" defaultChecked disabled />
          </Flex>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Checkbox with Labels</Heading>
        <Text size="2" color="gray" as="p" mb="3">Checkboxes used as labeled form controls</Text>
        <Flex direction="column" gap="2">
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Checkbox defaultChecked /> Enable notifications
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Checkbox /> Send weekly digest
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Checkbox disabled /> Disabled option
            </Flex>
          </Text>
          <Text as="label" size="2" color="red">
            <Flex gap="2" align="center">
              <Checkbox color="red" /> Delete account data
            </Flex>
          </Text>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Switch</Heading>
        <Text size="2" color="gray" as="p" mb="3">All sizes and color variants</Text>
        <Flex direction="column" gap="4">
          {[1, 2, 3].map((size) => (
            <Flex key={size} align="center" gap="4" wrap="wrap">
              <Text size="2" weight="bold" style={{ minWidth: 60 }}>Size {size}</Text>
              <Text as="label" size="2">
                <Flex gap="2" align="center">
                  <Switch size={size} /> Off
                </Flex>
              </Text>
              <Text as="label" size="2">
                <Flex gap="2" align="center">
                  <Switch size={size} defaultChecked /> On
                </Flex>
              </Text>
              <Text as="label" size="2">
                <Flex gap="2" align="center">
                  <Switch size={size} disabled /> Disabled
                </Flex>
              </Text>
              <Text as="label" size="2">
                <Flex gap="2" align="center">
                  <Switch size={size} defaultChecked color="green" /> Green
                </Flex>
              </Text>
            </Flex>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">RadioGroup</Heading>
        <Text size="2" color="gray" as="p" mb="3">Radio button groups in different sizes</Text>
        <Flex direction="column" gap="4">
          {[1, 2, 3].map((size) => (
            <Box key={size}>
              <Text size="2" weight="bold" mb="2" as="p">Size {size}</Text>
              <RadioGroup.Root size={size} defaultValue="1">
                <Flex direction="column" gap="2">
                  <Text as="label" size={size === 1 ? '1' : '2'}>
                    <Flex gap="2" align="center">
                      <RadioGroup.Item value="1" /> Option A
                    </Flex>
                  </Text>
                  <Text as="label" size={size === 1 ? '1' : '2'}>
                    <Flex gap="2" align="center">
                      <RadioGroup.Item value="2" /> Option B
                    </Flex>
                  </Text>
                  <Text as="label" size={size === 1 ? '1' : '2'}>
                    <Flex gap="2" align="center">
                      <RadioGroup.Item value="3" /> Option C
                    </Flex>
                  </Text>
                </Flex>
              </RadioGroup.Root>
            </Box>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Slider</Heading>
        <Text size="2" color="gray" as="p" mb="3">Range sliders with different configurations</Text>
        <Flex direction="column" gap="4">
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Size 1</Text>
            <Slider size="1" defaultValue={[50]} />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Size 2</Text>
            <Slider size="2" defaultValue={[50]} />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Range (two handles)</Text>
            <Slider defaultValue={[25, 75]} />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Min/max 0–200, step 10</Text>
            <Slider min={0} max={200} step={10} defaultValue={[80]} />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Color variants</Text>
            <Flex direction="column" gap="3">
              <Slider color="blue" defaultValue={[40]} />
              <Slider color="green" defaultValue={[60]} />
              <Slider color="red" defaultValue={[30]} />
              <Slider color="orange" defaultValue={[70]} />
            </Flex>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">SegmentedControl</Heading>
        <Text size="2" color="gray" as="p" mb="3">All sizes with different option counts</Text>
        <Flex direction="column" gap="4">
          {[1, 2, 3].map((size) => (
            <Box key={size}>
              <Text size="2" color="gray" as="p" mb="2">Size {size}</Text>
              <SegmentedControl.Root size={size} defaultValue="inbox" mx="0">
                <SegmentedControl.Item value="inbox">Inbox</SegmentedControl.Item>
                <SegmentedControl.Item value="drafts">Drafts</SegmentedControl.Item>
                <SegmentedControl.Item value="sent">Sent</SegmentedControl.Item>
              </SegmentedControl.Root>
            </Box>
          ))}
          <Box>
            <Text size="2" color="gray" as="p" mb="2">More options</Text>
            <SegmentedControl.Root defaultValue="weekly" mx="0">
              <SegmentedControl.Item value="daily">Daily</SegmentedControl.Item>
              <SegmentedControl.Item value="weekly">Weekly</SegmentedControl.Item>
              <SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
              <SegmentedControl.Item value="yearly">Yearly</SegmentedControl.Item>
            </SegmentedControl.Root>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Two options toggle</Text>
            <SegmentedControl.Root defaultValue="list" mx="0">
              <SegmentedControl.Item value="list">List</SegmentedControl.Item>
              <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
            </SegmentedControl.Root>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Select</Heading>
        <Text size="2" color="gray" as="p" mb="3">Dropdown selects in all sizes</Text>
        <Flex direction="column" gap="4">
          {[1, 2, 3].map((size) => (
            <Box key={size}>
              <Text size="2" color="gray" as="p" mb="2">Size {size}</Text>
              <Select.Root defaultValue="apple">
                <Select.Trigger size={size} placeholder="Pick a fruit…" />
                <Select.Content>
                  <Select.Group>
                    <Select.Label>Fruits</Select.Label>
                    <Select.Item value="apple">Apple</Select.Item>
                    <Select.Item value="orange">Orange</Select.Item>
                    <Select.Item value="banana">Banana</Select.Item>
                    <Select.Item value="grape">Grape</Select.Item>
                  </Select.Group>
                  <Select.Separator />
                  <Select.Group>
                    <Select.Label>Vegetables</Select.Label>
                    <Select.Item value="carrot">Carrot</Select.Item>
                    <Select.Item value="potato">Potato</Select.Item>
                  </Select.Group>
                </Select.Content>
              </Select.Root>
            </Box>
          ))}
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Color variants</Text>
            <Flex gap="3" wrap="wrap">
              <Select.Root defaultValue="blue">
                <Select.Trigger color="blue" />
                <Select.Content>
                  <Select.Item value="blue">Blue</Select.Item>
                  <Select.Item value="red">Red</Select.Item>
                  <Select.Item value="green">Green</Select.Item>
                </Select.Content>
              </Select.Root>
              <Select.Root defaultValue="sm">
                <Select.Trigger color="green" variant="soft" />
                <Select.Content>
                  <Select.Item value="sm">Small</Select.Item>
                  <Select.Item value="md">Medium</Select.Item>
                  <Select.Item value="lg">Large</Select.Item>
                </Select.Content>
              </Select.Root>
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
}