import {
  Tabs,
  DropdownMenu,
  Tooltip,
  ScrollArea,
  Flex,
  Box,
  Heading,
  Text,
  Button,
  Badge,
} from '@radix-ui/themes';

export function NavigationShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Navigation</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Tabs, dropdown menus, tooltips, and scrollable areas.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Tabs</Heading>
        <Text size="2" color="gray" as="p" mb="3">All sizes of the Tabs component</Text>
        <Flex direction="column" gap="5">
          {[1, 2, 3].map((size) => (
            <Box key={size}>
              <Text size="2" color="gray" as="p" mb="2">Size {size}</Text>
              <Tabs.Root defaultValue="overview">
                <Tabs.List>
                  <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
                  <Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
                  <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="overview">
                  <Box p="3">
                    <Text size={size === 1 ? '1' : '2'}>
                      Overview content for size {size}. This shows the main dashboard view with key metrics and activity.
                    </Text>
                  </Box>
                </Tabs.Content>
                <Tabs.Content value="analytics">
                  <Box p="3">
                    <Text size={size === 1 ? '1' : '2'}>
                      Analytics content for size {size}. Charts, graphs, and data insights would go here.
                    </Text>
                  </Box>
                </Tabs.Content>
                <Tabs.Content value="settings">
                  <Box p="3">
                    <Text size={size === 1 ? '1' : '2'}>
                      Settings content for size {size}. Configure preferences, notifications, and account details.
                    </Text>
                  </Box>
                </Tabs.Content>
              </Tabs.Root>
            </Box>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Tabs with many items</Heading>
        <Text size="2" color="gray" as="p" mb="3">Tabs that may need horizontal scrolling</Text>
        <Tabs.Root defaultValue="code">
          <Tabs.List>
            <Tabs.Trigger value="code">Code</Tabs.Trigger>
            <Tabs.Trigger value="issues">Issues</Tabs.Trigger>
            <Tabs.Trigger value="prs">Pull Requests</Tabs.Trigger>
            <Tabs.Trigger value="actions">Actions</Tabs.Trigger>
            <Tabs.Trigger value="security">Security</Tabs.Trigger>
            <Tabs.Trigger value="wiki">Wiki</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="code">
            <Box p="3">
              <Text size="2" color="gray">Browse source code, view files, and explore the repository.</Text>
            </Box>
          </Tabs.Content>
          <Tabs.Content value="issues">
            <Box p="3">
              <Text size="2" color="gray">View and manage issues, bugs, and feature requests.</Text>
            </Box>
          </Tabs.Content>
          <Tabs.Content value="prs">
            <Box p="3">
              <Text size="2" color="gray">Review and merge pull requests from contributors.</Text>
            </Box>
          </Tabs.Content>
          <Tabs.Content value="actions">
            <Box p="3">
              <Text size="2" color="gray">CI/CD pipelines, workflow runs, and deployment status.</Text>
            </Box>
          </Tabs.Content>
          <Tabs.Content value="security">
            <Box p="3">
              <Text size="2" color="gray">Security advisories, dependency audits, and policies.</Text>
            </Box>
          </Tabs.Content>
          <Tabs.Content value="wiki">
            <Box p="3">
              <Text size="2" color="gray">Documentation, guides, and community resources.</Text>
            </Box>
          </Tabs.Content>
        </Tabs.Root>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">DropdownMenu</Heading>
        <Text size="2" color="gray" as="p" mb="3">Dropdown menus with items, checkboxes, radio groups, and submenus</Text>
        <Flex gap="3" wrap="wrap">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              <Button variant="soft">Actions Menu</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Group>
                <DropdownMenu.Item shortcut="⌘E">Edit</DropdownMenu.Item>
                <DropdownMenu.Item shortcut="⌘D">Duplicate</DropdownMenu.Item>
                <DropdownMenu.Item shortcut="⌘⇧N">New File</DropdownMenu.Item>
              </DropdownMenu.Group>
              <DropdownMenu.Separator />
              <DropdownMenu.Group>
                <DropdownMenu.Item>Share</DropdownMenu.Item>
                <DropdownMenu.Item>Export</DropdownMenu.Item>
              </DropdownMenu.Group>
              <DropdownMenu.Separator />
              <DropdownMenu.Item shortcut="⌘," color="red">
                Delete
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              <Button variant="outline">Checkbox Menu</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.CheckboxItem checked>
                Show Toolbar
              </DropdownMenu.CheckboxItem>
              <DropdownMenu.CheckboxItem checked>
                Show Sidebar
              </DropdownMenu.CheckboxItem>
              <DropdownMenu.CheckboxItem>
                Show Status Bar
              </DropdownMenu.CheckboxItem>
              <DropdownMenu.CheckboxItem>
                Show Line Numbers
              </DropdownMenu.CheckboxItem>
            </DropdownMenu.Content>
          </DropdownMenu.Root>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              <Button variant="soft" color="blue">Radio Menu</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.RadioGroup defaultValue="light">
                <DropdownMenu.RadioItem value="light">Light Mode</DropdownMenu.RadioItem>
                <DropdownMenu.RadioItem value="dark">Dark Mode</DropdownMenu.RadioItem>
                <DropdownMenu.RadioItem value="system">System Preference</DropdownMenu.RadioItem>
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu.Root>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              <Button variant="soft" color="purple">Nested Submenus</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item>New File</DropdownMenu.Item>
              <DropdownMenu.Item>Open File</DropdownMenu.Item>
              <DropdownMenu.Sub>
                <DropdownMenu.SubTrigger>Open Recent</DropdownMenu.SubTrigger>
                <DropdownMenu.SubContent>
                  <DropdownMenu.Item>index.tsx</DropdownMenu.Item>
                  <DropdownMenu.Item>App.tsx</DropdownMenu.Item>
                  <DropdownMenu.Item>styles.css</DropdownMenu.Item>
                </DropdownMenu.SubContent>
              </DropdownMenu.Sub>
              <DropdownMenu.Separator />
              <DropdownMenu.Sub>
                <DropdownMenu.SubTrigger>Export As</DropdownMenu.SubTrigger>
                <DropdownMenu.SubContent>
                  <DropdownMenu.Item>PDF</DropdownMenu.Item>
                  <DropdownMenu.Item>PNG</DropdownMenu.Item>
                  <DropdownMenu.Item>SVG</DropdownMenu.Item>
                </DropdownMenu.SubContent>
              </DropdownMenu.Sub>
              <DropdownMenu.Separator />
              <DropdownMenu.Item color="red">Delete</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Tooltip</Heading>
        <Text size="2" color="gray" as="p" mb="3">Tooltips triggered on hover</Text>
        <Flex gap="4" align="center" wrap="wrap">
          <Tooltip content="This is a tooltip!">
            <Button variant="solid">Hover me</Button>
          </Tooltip>
          <Tooltip content="Save your changes">
            <Button variant="soft">Save</Button>
          </Tooltip>
          <Tooltip content="Delete this item permanently">
            <Button color="red" variant="outline">Delete</Button>
          </Tooltip>
          <Tooltip content="Copy to clipboard (⌘C)">
            <Button variant="ghost">Copy</Button>
          </Tooltip>
          <Tooltip content="Badge tooltip example" side="bottom">
            <Badge color="blue" variant="soft" style={{ cursor: 'default' }}>Info Badge</Badge>
          </Tooltip>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Tooltip Positions</Heading>
        <Text size="2" color="gray" as="p" mb="3">All side positions: top, right, bottom, left</Text>
        <Flex gap="4" align="center" justify="center" py="6" wrap="wrap">
          <Tooltip content="Top tooltip" side="top">
            <Button variant="outline">Top</Button>
          </Tooltip>
          <Tooltip content="Right tooltip" side="right">
            <Button variant="outline">Right</Button>
          </Tooltip>
          <Tooltip content="Bottom tooltip" side="bottom">
            <Button variant="outline">Bottom</Button>
          </Tooltip>
          <Tooltip content="Left tooltip" side="left">
            <Button variant="outline">Left</Button>
          </Tooltip>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">ScrollArea</Heading>
        <Text size="2" color="gray" as="p" mb="3">Vertically scrollable content inside a fixed height container</Text>
        <ScrollArea style={{ height: 200, border: '1px solid var(--gray-a5)', borderRadius: 'var(--radius-3)' }}>
          <Flex direction="column" gap="2" p="3">
            {Array.from({ length: 25 }, (_, i) => (
              <Flex key={i} justify="between" align="center" p="2" style={{ borderBottom: '1px solid var(--gray-a3)' }}>
                <Text size="2" weight="bold">Item {i + 1}</Text>
                <Badge color={['blue', 'green', 'orange', 'purple', 'crimson'][i % 5]} variant="soft" size="1">
                  {['New', 'Active', 'Pending', 'Review', 'Closed'][i % 5]}
                </Badge>
              </Flex>
            ))}
          </Flex>
        </ScrollArea>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">ScrollArea Horizontal</Heading>
        <Text size="2" color="gray" as="p" mb="3">Horizontal scroll with styled cards</Text>
        <ScrollArea scrollbars="horizontal" style={{ width: '100%' }}>
          <Flex gap="3" p="3" style={{ width: 'max-content' }}>
            {Array.from({ length: 10 }, (_, i) => (
              <Box
                key={i}
                p="4"
                style={{
                  width: 180,
                  background: 'var(--color-background)',
                  borderRadius: 'var(--radius-3)',
                  border: '1px solid var(--gray-a5)',
                }}
              >
                <Flex direction="column" gap="1">
                  <Text weight="bold">Card {i + 1}</Text>
                  <Text size="2" color="gray">Scrollable content</Text>
                </Flex>
              </Box>
            ))}
          </Flex>
        </ScrollArea>
      </Box>
    </Box>
  );
}