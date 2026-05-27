import {
  Dialog,
  AlertDialog,
  Popover,
  HoverCard,
  Flex,
  Box,
  Heading,
  Text,
  Button,
  TextField,
  TextArea,
  Select,
  Checkbox,
  Avatar,
  Badge,
} from '@radix-ui/themes';

export function DialogsShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Dialogs & Overlays</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Modal dialogs, alert dialogs, popovers, and hover cards.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Dialog</Heading>
        <Text size="2" color="gray" as="p" mb="3">Basic dialog with trigger and content</Text>
        <Flex gap="3" wrap="wrap">
          <Dialog.Root>
            <Dialog.Trigger>
              <Button>Open Dialog</Button>
            </Dialog.Trigger>
            <Dialog.Content>
              <Dialog.Title>Edit Profile</Dialog.Title>
              <Dialog.Description size="2" color="gray" mb="4">
                Make changes to your profile here. Click save when you're done.
              </Dialog.Description>
              <Flex direction="column" gap="3">
                <Box>
                  <Text as="div" size="2" weight="bold" mb="1">Name</Text>
                  <TextField.Root defaultValue="Alex Chen" />
                </Box>
                <Box>
                  <Text as="div" size="2" weight="bold" mb="1">Username</Text>
                  <TextField.Root defaultValue="@alexchen" />
                </Box>
              </Flex>
              <Flex gap="3" mt="4" justify="end">
                <Dialog.Close>
                  <Button variant="soft" color="gray">Cancel</Button>
                </Dialog.Close>
                <Dialog.Close>
                  <Button>Save Changes</Button>
                </Dialog.Close>
              </Flex>
            </Dialog.Content>
          </Dialog.Root>

          <Dialog.Root>
            <Dialog.Trigger>
              <Button variant="soft">With Form</Button>
            </Dialog.Trigger>
            <Dialog.Content>
              <Dialog.Title>Create New Project</Dialog.Title>
              <Dialog.Description size="2" color="gray" mb="4">
                Fill in the details below to create a new project.
              </Dialog.Description>
              <Flex direction="column" gap="3">
                <Box>
                  <Text as="div" size="2" weight="bold" mb="1">Project Name</Text>
                  <TextField.Root placeholder="Enter project name…" />
                </Box>
                <Box>
                  <Text as="div" size="2" weight="bold" mb="1">Description</Text>
                  <TextArea placeholder="Describe your project…" rows={3} />
                </Box>
                <Box>
                  <Text as="div" size="2" weight="bold" mb="1">Visibility</Text>
                  <Select.Root defaultValue="private">
                    <Select.Trigger />
                    <Select.Content>
                      <Select.Item value="private">Private</Select.Item>
                      <Select.Item value="public">Public</Select.Item>
                      <Select.Item value="internal">Internal</Select.Item>
                    </Select.Content>
                  </Select.Root>
                </Box>
                <Text as="label" size="2">
                  <Flex gap="2" align="center">
                    <Checkbox /> Initialize with README
                  </Flex>
                </Text>
              </Flex>
              <Flex gap="3" mt="4" justify="end">
                <Dialog.Close>
                  <Button variant="soft" color="gray">Cancel</Button>
                </Dialog.Close>
                <Dialog.Close>
                  <Button>Create Project</Button>
                </Dialog.Close>
              </Flex>
            </Dialog.Content>
          </Dialog.Root>

          <Dialog.Root>
            <Dialog.Trigger>
              <Button variant="outline">Wide Dialog</Button>
            </Dialog.Trigger>
            <Dialog.Content maxWidth="800px">
              <Dialog.Title>Project Settings</Dialog.Title>
              <Dialog.Description size="2" color="gray" mb="4">
                Configure your project settings and preferences.
              </Dialog.Description>
              <Flex direction="column" gap="4">
                <Flex gap="4">
                  <Box style={{ flex: 1 }}>
                    <Text as="div" size="2" weight="bold" mb="1">Project Name</Text>
                    <TextField.Root defaultValue="my-awesome-project" />
                  </Box>
                  <Box style={{ flex: 1 }}>
                    <Text as="div" size="2" weight="bold" mb="1">Region</Text>
                    <Select.Root defaultValue="us-east">
                      <Select.Trigger />
                      <Select.Content>
                        <Select.Item value="us-east">US East</Select.Item>
                        <Select.Item value="us-west">US West</Select.Item>
                        <Select.Item value="eu-west">EU West</Select.Item>
                        <Select.Item value="ap-south">AP South</Select.Item>
                      </Select.Content>
                    </Select.Root>
                  </Box>
                </Flex>
                <Box>
                  <Text as="div" size="2" weight="bold" mb="1">Description</Text>
                  <TextArea defaultValue="A project for building awesome things." rows={3} />
                </Box>
              </Flex>
              <Flex gap="3" mt="4" justify="end">
                <Dialog.Close>
                  <Button variant="soft" color="gray">Cancel</Button>
                </Dialog.Close>
                <Dialog.Close>
                  <Button>Save Settings</Button>
                </Dialog.Close>
              </Flex>
            </Dialog.Content>
          </Dialog.Root>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">AlertDialog</Heading>
        <Text size="2" color="gray" as="p" mb="3">Destructive confirmation dialogs</Text>
        <Flex gap="3" wrap="wrap">
          <AlertDialog.Root>
            <AlertDialog.Trigger>
              <Button color="red">Delete Account</Button>
            </AlertDialog.Trigger>
            <AlertDialog.Content maxWidth="450px">
              <AlertDialog.Title>Delete Account</AlertDialog.Title>
              <AlertDialog.Description size="2">
                Are you sure you want to delete your account? This action is permanent and cannot be undone. All your data will be permanently removed.
              </AlertDialog.Description>
              <Flex gap="3" mt="4" justify="end">
                <AlertDialog.Cancel>
                  <Button variant="soft" color="gray">Cancel</Button>
                </AlertDialog.Cancel>
                <AlertDialog.Action>
                  <Button color="red">Delete Account</Button>
                </AlertDialog.Action>
              </Flex>
            </AlertDialog.Content>
          </AlertDialog.Root>

          <AlertDialog.Root>
            <AlertDialog.Trigger>
              <Button variant="outline" color="orange">Discard Changes</Button>
            </AlertDialog.Trigger>
            <AlertDialog.Content maxWidth="450px">
              <AlertDialog.Title>Discard Changes?</AlertDialog.Title>
              <AlertDialog.Description size="2">
                You have unsaved changes. If you leave this page, all changes will be lost. This cannot be undone.
              </AlertDialog.Description>
              <Flex gap="3" mt="4" justify="end">
                <AlertDialog.Cancel>
                  <Button variant="soft" color="gray">Keep Editing</Button>
                </AlertDialog.Cancel>
                <AlertDialog.Action>
                  <Button color="orange">Discard</Button>
                </AlertDialog.Action>
              </Flex>
            </AlertDialog.Content>
          </AlertDialog.Root>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Popover</Heading>
        <Text size="2" color="gray" as="p" mb="3">Context popups with various content</Text>
        <Flex gap="3" wrap="wrap">
          <Popover.Root>
            <Popover.Trigger>
              <Button variant="soft">Simple Popover</Button>
            </Popover.Trigger>
            <Popover.Content>
              <Flex direction="column" gap="2" p="1">
                <Text weight="bold" size="2">Popover Title</Text>
                <Text size="2" color="gray">This is a simple popover with some text content.</Text>
              </Flex>
            </Popover.Content>
          </Popover.Root>

          <Popover.Root>
            <Popover.Trigger>
              <Button variant="outline">Popover with Form</Button>
            </Popover.Trigger>
            <Popover.Content>
              <Flex direction="column" gap="3" p="2" style={{ minWidth: 260 }}>
                <Text weight="bold" size="2">New Label</Text>
                <TextField.Root placeholder="Label name…" />
                <Flex gap="2" justify="end">
                  <Popover.Close>
                    <Button size="1" variant="soft" color="gray">Cancel</Button>
                  </Popover.Close>
                  <Button size="1">Create</Button>
                </Flex>
              </Flex>
            </Popover.Content>
          </Popover.Root>

          <Popover.Root>
            <Popover.Trigger>
              <Button variant="soft" color="blue">Share Options</Button>
            </Popover.Trigger>
            <Popover.Content>
              <Flex direction="column" gap="1" p="1">
                <Text weight="bold" size="2">Share via</Text>
                <Text as="label" size="2"><Flex gap="2" align="center"><Checkbox defaultChecked /> Email</Flex></Text>
                <Text as="label" size="2"><Flex gap="2" align="center"><Checkbox /> Slack</Flex></Text>
                <Text as="label" size="2"><Flex gap="2" align="center"><Checkbox /> Public Link</Flex></Text>
              </Flex>
            </Popover.Content>
          </Popover.Root>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">HoverCard</Heading>
        <Text size="2" color="gray" as="p" mb="3">Hover previews for user profiles and content</Text>
        <Flex gap="3" wrap="wrap">
          <HoverCard.Root>
            <HoverCard.Trigger>
              <Button variant="ghost">@alexchen</Button>
            </HoverCard.Trigger>
            <HoverCard.Content>
              <Flex direction="column" gap="3" p="2" style={{ minWidth: 240 }}>
                <Flex gap="3" align="center">
                  <Avatar size="4" fallback="AC" color="blue" radius="full" />
                  <Flex direction="column">
                    <Text weight="bold">Alex Chen</Text>
                    <Text size="2" color="gray">Senior Engineer</Text>
                  </Flex>
                </Flex>
                <Text size="2">Building great user experiences with Radix Themes. Currently working on design system tooling.</Text>
                <Flex gap="2">
                  <Badge color="blue" variant="soft">React</Badge>
                  <Badge color="violet" variant="soft">TypeScript</Badge>
                </Flex>
              </Flex>
            </HoverCard.Content>
          </HoverCard.Root>

          <HoverCard.Root>
            <HoverCard.Trigger>
              <Button variant="ghost" color="green">@janedoe</Button>
            </HoverCard.Trigger>
            <HoverCard.Content>
              <Flex direction="column" gap="3" p="2" style={{ minWidth: 240 }}>
                <Flex gap="3" align="center">
                  <Avatar size="4" fallback="JD" color="green" radius="full" />
                  <Flex direction="column">
                    <Text weight="bold">Jane Doe</Text>
                    <Text size="2" color="gray">Product Designer</Text>
                  </Flex>
                </Flex>
                <Text size="2">Designing intuitive interfaces and creating pixel-perfect components.</Text>
                <Flex gap="2">
                  <Badge color="pink" variant="soft">Figma</Badge>
                  <Badge color="orange" variant="soft">CSS</Badge>
                </Flex>
              </Flex>
            </HoverCard.Content>
          </HoverCard.Root>
        </Flex>
      </Box>
    </Box>
  );
}