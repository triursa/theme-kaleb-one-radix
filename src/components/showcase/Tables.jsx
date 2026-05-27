import {
  Table,
  Flex,
  Box,
  Heading,
  Text,
  Badge,
  Avatar,
} from '@radix-ui/themes';

export function TablesShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Table</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Data tables with sorting headers, styled rows, and rich cell content.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Basic Table</Heading>
        <Text size="2" color="gray" as="p" mb="3">Simple table with text data</Text>
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeaderCell>Name</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.RowHeaderCell>Alex Chen</Table.RowHeaderCell>
              <Table.Cell>alex@example.com</Table.Cell>
              <Table.Cell>Engineer</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeaderCell>Jane Doe</Table.RowHeaderCell>
              <Table.Cell>jane@example.com</Table.Cell>
              <Table.Cell>Designer</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeaderCell>Sam Wilson</Table.RowHeaderCell>
              <Table.Cell>sam@example.com</Table.Cell>
              <Table.Cell>PM</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Table Sizes</Heading>
        <Text size="2" color="gray" as="p" mb="3">size prop: 1 (compact), 2 (default), 3 (comfortable)</Text>
        <Flex direction="column" gap="4">
          {[1, 2, 3].map((size) => (
            <Box key={size}>
              <Text size="2" weight="bold" mb="2" as="p">Size {size}</Text>
              <Table.Root size={size}>
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeaderCell>Feature</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
                    <Table.ColumnHeaderCell>Priority</Table.ColumnHeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  <Table.Row>
                    <Table.RowHeaderCell>Auth Module</Table.RowHeaderCell>
                    <Table.Cell><Badge color="green" variant="soft">Done</Badge></Table.Cell>
                    <Table.Cell>High</Table.Cell>
                  </Table.Row>
                  <Table.Row>
                    <Table.RowHeaderCell>Dashboard</Table.RowHeaderCell>
                    <Table.Cell><Badge color="blue" variant="soft">In Progress</Badge></Table.Cell>
                    <Table.Cell>High</Table.Cell>
                  </Table.Row>
                  <Table.Row>
                    <Table.RowHeaderCell>Reports</Table.RowHeaderCell>
                    <Table.Cell><Badge color="orange" variant="soft">Pending</Badge></Table.Cell>
                    <Table.Cell>Medium</Table.Cell>
                  </Table.Row>
                </Table.Body>
              </Table.Root>
            </Box>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Striped Table</Heading>
        <Text size="2" color="gray" as="p" mb="3">variant="striped" for alternating row colors</Text>
        <Table.Root variant="striped">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeaderCell>Product</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Category</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Price</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Stock</Table.ColumnHeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.RowHeaderCell>Widget Pro</Table.RowHeaderCell>
              <Table.Cell>Electronics</Table.Cell>
              <Table.Cell>$49.99</Table.Cell>
              <Table.Cell><Badge color="green" variant="soft">In Stock</Badge></Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeaderCell>SuperGadget</Table.RowHeaderCell>
              <Table.Cell>Electronics</Table.Cell>
              <Table.Cell>$79.99</Table.Cell>
              <Table.Cell><Badge color="yellow" variant="soft">Low Stock</Badge></Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeaderCell>MegaTool</Table.RowHeaderCell>
              <Table.Cell>Hardware</Table.Cell>
              <Table.Cell>$29.99</Table.Cell>
              <Table.Cell><Badge color="red" variant="soft">Out of Stock</Badge></Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeaderCell>QuickFix</Table.RowHeaderCell>
              <Table.Cell>Hardware</Table.Cell>
              <Table.Cell>$14.99</Table.Cell>
              <Table.Cell><Badge color="green" variant="soft">In Stock</Badge></Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeaderCell>DataSync</Table.RowHeaderCell>
              <Table.Cell>Software</Table.Cell>
              <Table.Cell>$99.99</Table.Cell>
              <Table.Cell><Badge color="blue" variant="soft">Pre-order</Badge></Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Table with Avatar Cells</Heading>
        <Text size="2" color="gray" as="p" mb="3">Rich cell content with Avatar, Badge, and Text</Text>
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeaderCell>Member</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Last Active</Table.ColumnHeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {[
              { name: 'Alex Chen', initials: 'AC', color: 'blue', status: 'Active', statusColor: 'green', role: 'Admin', lastActive: '2 min ago' },
              { name: 'Jane Doe', initials: 'JD', color: 'violet', status: 'Active', statusColor: 'green', role: 'Editor', lastActive: '5 min ago' },
              { name: 'Sam Wilson', initials: 'SW', color: 'orange', status: 'Away', statusColor: 'yellow', role: 'Viewer', lastActive: '1 hour ago' },
              { name: 'Emily Park', initials: 'EP', color: 'pink', status: 'Offline', statusColor: 'gray', role: 'Editor', lastActive: '3 days ago' },
              { name: 'Raj Patel', initials: 'RP', color: 'green', status: 'Active', statusColor: 'green', role: 'Admin', lastActive: 'Just now' },
            ].map((member) => (
              <Table.Row key={member.name}>
                <Table.RowHeaderCell>
                  <Flex gap="2" align="center">
                    <Avatar size="2" fallback={member.initials} color={member.color} radius="full" />
                    <Text>{member.name}</Text>
                  </Flex>
                </Table.RowHeaderCell>
                <Table.Cell>
                  <Badge color={member.statusColor} variant="soft">{member.status}</Badge>
                </Table.Cell>
                <Table.Cell>{member.role}</Table.Cell>
                <Table.Cell>
                  <Text color="gray">{member.lastActive}</Text>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Column Width Variation</Heading>
        <Text size="2" color="gray" as="p" mb="3">Narrow and wide columns with maxWidth styles</Text>
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeaderCell style={{ width: 200 }}>Project</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Description</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell style={{ width: 120 }}>Status</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell style={{ width: 100 }}>Progress</Table.ColumnHeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.RowHeaderCell>Design System</Table.RowHeaderCell>
              <Table.Cell>
                <Text color="gray" size="2">
                  Build a comprehensive design system with reusable components, tokens, and documentation for the entire organization.
                </Text>
              </Table.Cell>
              <Table.Cell><Badge color="blue" variant="soft">Active</Badge></Table.Cell>
              <Table.Cell>65%</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeaderCell>Mobile App</Table.RowHeaderCell>
              <Table.Cell>
                <Text color="gray" size="2">
                  Develop the cross-platform mobile application for iOS and Android.
                </Text>
              </Table.Cell>
              <Table.Cell><Badge color="green" variant="soft">Completed</Badge></Table.Cell>
              <Table.Cell>100%</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeaderCell>API v2</Table.RowHeaderCell>
              <Table.Cell>
                <Text color="gray" size="2">
                  Rewrite the backend API for improved performance and developer experience.
                </Text>
              </Table.Cell>
              <Table.Cell><Badge color="orange" variant="soft">On Hold</Badge></Table.Cell>
              <Table.Cell>30%</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </Box>
    </Box>
  );
}