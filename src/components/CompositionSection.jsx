import React from 'react'
import { Box, Flex, Text, Heading, Card, Badge, Button, TextField, Select, Checkbox, Switch, Table, Separator, Avatar, Progress, Callout, DataList } from '@radix-ui/themes'

export function CompositionSection({ palette, appearance }) {
  return (
    <Box className="section-enter">
      <Heading size="6" mb="1">Compositions</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Real-world UI layouts composed from Radix components. Evaluate how components work together at scale.
      </Text>

      {/* Dashboard Cards */}
      <Box mb="6">
        <Heading size="4" mb="3">Dashboard Cards</Heading>
        <Flex gap="4" wrap="wrap">
          {[
            { title: 'Active Users', value: '2,847', change: '+12%', icon: '👥' },
            { title: 'Revenue', value: '$48.2K', change: '+8.3%', icon: '💰' },
            { title: 'Conversion', value: '3.24%', change: '-0.5%', icon: '📈' },
            { title: 'Avg. Session', value: '4m 32s', change: '+22%', icon: '⏱️' },
          ].map((card) => (
            <Card key={card.title} size="2" style={{ flex: '1 1 220px', minWidth: 200 }}>
              <Flex direction="column" gap="2">
                <Flex justify="between" align="center">
                  <Text size="2" color="gray">{card.title}</Text>
                  <Text size="3">{card.icon}</Text>
                </Flex>
                <Heading size="6">{card.value}</Heading>
                <Badge color={card.change.startsWith('+') ? 'green' : 'red'} variant="soft" size="1">
                  {card.change}
                </Badge>
              </Flex>
            </Card>
          ))}
        </Flex>
      </Box>

      {/* Settings Form */}
      <Box mb="6">
        <Heading size="4" mb="3">Settings Form</Heading>
        <Card size="2" style={{ maxWidth: 500 }}>
          <Flex direction="column" gap="4">
            <Heading size="3">Profile Settings</Heading>

            <DataList.Root size="2">
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Display Name</DataList.Label>
                <DataList.Value>
                  <TextField.Root placeholder="Enter display name" defaultValue="Kaleb" size="2" style={{ width: '100%' }} />
                </DataList.Value>
              </DataList.Item>
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Email</DataList.Label>
                <DataList.Value>
                  <TextField.Root placeholder="Enter email" defaultValue="kaleb@kaleb.one" size="2" style={{ width: '100%' }} />
                </DataList.Value>
              </DataList.Item>
              <DataList.Item align="center">
                <DataList.Label minWidth="100px">Timezone</DataList.Label>
                <DataList.Value>
                  <Select.Root defaultValue="pst">
                    <Select.Trigger style={{ width: '100%' }} />
                    <Select.Content>
                      <Select.Item value="pst">PST (UTC-8)</Select.Item>
                      <Select.Item value="mst">MST (UTC-7)</Select.Item>
                      <Select.Item value="cst">CST (UTC-6)</Select.Item>
                      <Select.Item value="est">EST (UTC-5)</Select.Item>
                    </Select.Content>
                  </Select.Root>
                </DataList.Value>
              </DataList.Item>
            </DataList.Root>

            <Separator size="4" />

            <Flex direction="column" gap="2">
              <Flex align="center" justify="between">
                <Text size="2">Email notifications</Text>
                <Switch defaultChecked />
              </Flex>
              <Flex align="center" justify="between">
                <Text size="2">Dark mode</Text>
                <Switch defaultChecked={appearance === 'dark'} />
              </Flex>
              <Flex align="center" justify="between">
                <Text size="2">Auto-save drafts</Text>
                <Switch defaultChecked />
              </Flex>
            </Flex>

            <Flex gap="3" mt="2">
              <Button>Save Changes</Button>
              <Button variant="outline" color="gray">Cancel</Button>
            </Flex>
          </Flex>
        </Card>
      </Box>

      {/* Data Table */}
      <Box mb="6">
        <Heading size="4" mb="3">Data Table</Heading>
        <Card size="2">
          <Flex justify="between" align="center" mb="3">
            <Heading size="3">Recent Deployments</Heading>
            <Flex gap="2">
              <Select.Root defaultValue="all">
                <Select.Trigger />
                <Select.Content>
                  <Select.Item value="all">All Status</Select.Item>
                  <Select.Item value="success">Success</Select.Item>
                  <Select.Item value="failed">Failed</Select.Item>
                  <Select.Item value="building">Building</Select.Item>
                </Select.Content>
              </Select.Root>
              <Button size="2" variant="soft">Export</Button>
            </Flex>
          </Flex>
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>Project</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Branch</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Duration</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Deployed</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {[
                { project: 'theme-kaleb-one-m3', branch: 'main', status: 'success', duration: '1m 23s', time: '2 min ago' },
                { project: 'dashboard', branch: 'feat/charts', status: 'success', duration: '2m 05s', time: '15 min ago' },
                { project: 'fanfiction-fyi', branch: 'main', status: 'failed', duration: '0m 42s', time: '1 hour ago' },
                { project: 'pages-kaleb-one', branch: 'main', status: 'success', duration: '0m 58s', time: '3 hours ago' },
                { project: 'status-board', branch: 'fix/docker', status: 'building', duration: '—', time: 'just now' },
              ].map((row) => (
                <Table.Row key={`${row.project}-${row.branch}-${row.time}`}>
                  <Table.RowHeaderCell>
                    <Flex align="center" gap="2">
                      <Avatar size="1" fallback={row.project[0]} radius="full" />
                      {row.project}
                    </Flex>
                  </Table.RowHeaderCell>
                  <Table.Cell><Text family="mono" size="2">{row.branch}</Text></Table.Cell>
                  <Table.Cell>
                    <Badge
                      color={row.status === 'success' ? 'green' : row.status === 'failed' ? 'red' : 'yellow'}
                      variant="soft"
                    >
                      {row.status}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>{row.duration}</Table.Cell>
                  <Table.Cell><Text color="gray" size="2">{row.time}</Text></Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Card>
      </Box>
    </Box>
  )
}