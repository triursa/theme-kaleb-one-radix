import {
  DataList,
  Flex,
  Box,
  Heading,
  Text,
  Badge,
  Avatar,
} from '@radix-ui/themes';

export function DataListShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">DataList</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Key-value pair displays for structured data.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Basic DataList</Heading>
        <Text size="2" color="gray" as="p" mb="3">Simple key-value pairs with text content</Text>
        <DataList.Root>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Full Name</DataList.Label>
            <DataList.Value>Alex Chen</DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Email</DataList.Label>
            <DataList.Value>alex@example.com</DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Location</DataList.Label>
            <DataList.Value>San Francisco, CA</DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Organization</DataList.Label>
            <DataList.Value>Acme Inc.</DataList.Value>
          </DataList.Item>
        </DataList.Root>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">DataList with Badges</Heading>
        <Text size="2" color="gray" as="p" mb="3">Status and category badges as values</Text>
        <DataList.Root>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Status</DataList.Label>
            <DataList.Value>
              <Badge color="green" variant="soft">Active</Badge>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Role</DataList.Label>
            <DataList.Value>
              <Badge color="blue" variant="soft">Admin</Badge>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Plan</DataList.Label>
            <DataList.Value>
              <Badge color="purple" variant="outline">Pro</Badge>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Verification</DataList.Label>
            <DataList.Value>
              <Badge color="orange" variant="surface">Pending</Badge>
            </DataList.Value>
          </DataList.Item>
        </DataList.Root>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">DataList with Avatars</Heading>
        <Text size="2" color="gray" as="p" mb="3">Rich values combining Avatar and text</Text>
        <DataList.Root>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Assignee</DataList.Label>
            <DataList.Value>
              <Flex gap="2" align="center">
                <Avatar size="1" fallback="AC" color="blue" radius="full" />
                <Text size="2">Alex Chen</Text>
              </Flex>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Reviewer</DataList.Label>
            <DataList.Value>
              <Flex gap="2" align="center">
                <Avatar size="1" fallback="JD" color="green" radius="full" />
                <Text size="2">Jane Doe</Text>
              </Flex>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Reporter</DataList.Label>
            <DataList.Value>
              <Flex gap="2" align="center">
                <Avatar size="1" fallback="VS" color="crimson" radius="full" />
                <Text size="2">Violet Summers</Text>
              </Flex>
            </DataList.Value>
          </DataList.Item>
        </DataList.Root>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">DataList with Code Snippets</Heading>
        <Text size="2" color="gray" as="p" mb="3">Technical data shown with CodeInline</Text>
        <DataList.Root>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Package</DataList.Label>
            <DataList.Value>
              <Text family="mono" size="1" style={{background:"var(--gray-a3)",padding:"2px 6px",borderRadius:"var(--radius-1)"}}>@radix-ui/themes</Text>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Version</DataList.Label>
            <DataList.Value>
              <Text family="mono" size="1" style={{background:"var(--gray-a3)",padding:"2px 6px",borderRadius:"var(--radius-1)"}}>3.2.1</Text>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">License</DataList.Label>
            <DataList.Value>
              <Text family="mono" size="1" style={{background:"var(--gray-a3)",padding:"2px 6px",borderRadius:"var(--radius-1)"}}>MIT</Text>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Framework</DataList.Label>
            <DataList.Value>
              <Flex gap="2">
                <Badge color="blue" variant="soft" size="1">React</Badge>
                <Badge color="violet" variant="soft" size="1">TypeScript</Badge>
              </Flex>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item align="center">
            <DataList.Label minWidth="120px">Command</DataList.Label>
            <DataList.Value>
              <Text family="mono" size="1" style={{background:"var(--gray-a3)",padding:"2px 6px",borderRadius:"var(--radius-1)"}}>npm install @radix-ui/themes</Text>
            </DataList.Value>
          </DataList.Item>
        </DataList.Root>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">DataList Sizes</Heading>
        <Text size="2" color="gray" as="p" mb="3">size prop: 1 (compact) and 2 (default)</Text>
        <Flex gap="6" direction="column">
          <Box>
            <Text size="2" weight="bold" mb="2" as="p">Size 1 (compact)</Text>
            <DataList.Root size="1">
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Name</DataList.Label>
                <DataList.Value>Alex Chen</DataList.Value>
              </DataList.Item>
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Email</DataList.Label>
                <DataList.Value>alex@example.com</DataList.Value>
              </DataList.Item>
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Status</DataList.Label>
                <DataList.Value>
                  <Badge color="green" variant="soft" size="1">Active</Badge>
                </DataList.Value>
              </DataList.Item>
            </DataList.Root>
          </Box>
          <Box>
            <Text size="2" weight="bold" mb="2" as="p">Size 2 (default)</Text>
            <DataList.Root size="2">
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Name</DataList.Label>
                <DataList.Value>Alex Chen</DataList.Value>
              </DataList.Item>
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Email</DataList.Label>
                <DataList.Value>alex@example.com</DataList.Value>
              </DataList.Item>
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Status</DataList.Label>
                <DataList.Value>
                  <Badge color="green" variant="soft">Active</Badge>
                </DataList.Value>
              </DataList.Item>
            </DataList.Root>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">DataList Orientation</Heading>
        <Text size="2" color="gray" as="p" mb="3">Horizontal (default) vs vertical orientation</Text>
        <Box>
          <Text size="2" weight="bold" mb="2" as="p">Vertical orientation</Text>
          <DataList.Root orientation="vertical">
            <DataList.Item>
              <DataList.Label>Name</DataList.Label>
              <DataList.Value>Alex Chen</DataList.Value>
            </DataList.Item>
            <DataList.Item>
              <DataList.Label>Email</DataList.Label>
              <DataList.Value>alex@example.com</DataList.Value>
            </DataList.Item>
            <DataList.Item>
              <DataList.Label>Status</DataList.Label>
              <DataList.Value>
                <Badge color="green" variant="soft">Active</Badge>
              </DataList.Value>
            </DataList.Item>
          </DataList.Root>
        </Box>
      </Box>
    </Box>
  );
}