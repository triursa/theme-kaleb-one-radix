import {
  Callout,
  Badge,
  Progress,
  Spinner,
  Skeleton,
  Flex,
  Box,
  Heading,
  Text,
} from '@radix-ui/themes';

const colors = ['red', 'crimson', 'orange', 'amber', 'yellow', 'lime', 'green', 'teal', 'cyan', 'blue', 'indigo', 'violet', 'purple', 'pink', 'gray'];

export function FeedbackShowcase() {
  return (
    <Box>
      <Heading size="6" mb="1">Feedback</Heading>
      <Text size="3" color="gray" mb="5" as="p">
        Callouts, badges, progress indicators, spinners, and skeleton loading.
      </Text>

      <Box mb="6">
        <Heading size="4" mb="2">Callout Variants</Heading>
        <Text size="2" color="gray" as="p" mb="3">Callout colors imply semantic meaning</Text>
        <Flex direction="column" gap="3">
          <Callout.Root color="blue">
            <Callout.Icon>ℹ️</Callout.Icon>
            <Callout.Text>
              This is an informational callout. Use it to highlight important notes or tips.
            </Callout.Text>
          </Callout.Root>
          <Callout.Root color="orange">
            <Callout.Icon>⚠️</Callout.Icon>
            <Callout.Text>
              Warning: This action cannot be undone. Proceed with caution.
            </Callout.Text>
          </Callout.Root>
          <Callout.Root color="red">
            <Callout.Icon>🚨</Callout.Icon>
            <Callout.Text>
              Error: Something went wrong. Please check your input and try again.
            </Callout.Text>
          </Callout.Root>
          <Callout.Root color="green">
            <Callout.Icon>✅</Callout.Icon>
            <Callout.Text>
              Success! Your changes have been saved successfully.
            </Callout.Text>
          </Callout.Root>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Callout Sizes</Heading>
        <Text size="2" color="gray" as="p" mb="3">Size 1 (compact) and size 2 (default)</Text>
        <Flex direction="column" gap="3">
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Size 1</Text>
            <Callout.Root size="1" color="blue">
              <Callout.Icon>ℹ️</Callout.Icon>
              <Callout.Text>Compact informational callout.</Callout.Text>
            </Callout.Root>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Size 2</Text>
            <Callout.Root size="2" color="blue">
              <Callout.Icon>ℹ️</Callout.Icon>
              <Callout.Text>Default size informational callout with more breathing room.</Callout.Text>
            </Callout.Root>
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Callout with Title</Heading>
        <Text size="2" color="gray" as="p" mb="3">Using highContrast and custom content</Text>
        <Flex direction="column" gap="3">
          <Callout.Root color="red" highContrast>
            <Callout.Icon>🔒</Callout.Icon>
            <Callout.Text>
              Your account has been locked due to too many failed login attempts. Please contact support.
            </Callout.Text>
          </Callout.Root>
          <Callout.Root color="amber" highContrast>
            <Callout.Icon>⚡</Callout.Icon>
            <Callout.Text>
              Your subscription is expiring in 3 days. Renew now to avoid service interruption.
            </Callout.Text>
          </Callout.Root>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Badge — Variants</Heading>
        <Text size="2" color="gray" as="p" mb="3">All four badge variants</Text>
        <Flex direction="column" gap="3">
          {['solid', 'soft', 'surface', 'outline'].map((variant) => (
            <Flex key={variant} align="center" gap="2" wrap="wrap">
              <Text size="2" style={{ minWidth: 70 }} weight="bold">{variant}</Text>
              {colors.slice(0, 8).map((color) => (
                <Badge key={color} variant={variant} color={color}>
                  {color}
                </Badge>
              ))}
            </Flex>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Badge — All Colors</Heading>
        <Text size="2" color="gray" as="p" mb="3">Every color per variant</Text>
        <Flex direction="column" gap="3">
          {['solid', 'soft', 'surface', 'outline'].map((variant) => (
            <Box key={variant}>
              <Text size="2" weight="bold" mb="1" as="p">{variant}</Text>
              <Flex gap="2" wrap="wrap">
                {colors.map((color) => (
                  <Badge key={`${variant}-${color}`} variant={variant} color={color}>
                    {color}
                  </Badge>
                ))}
              </Flex>
            </Box>
          ))}
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Badge — Sizes and highContrast</Heading>
        <Text size="2" color="gray" as="p" mb="3">Size 1 and 2, with highContrast toggle</Text>
        <Flex direction="column" gap="3">
          <Flex align="center" gap="2" wrap="wrap">
            <Text size="2" weight="bold" style={{ minWidth: 100 }}>Size 1:</Text>
            <Badge size="1" variant="solid" color="blue">Blue</Badge>
            <Badge size="1" variant="soft" color="green">Green</Badge>
            <Badge size="1" variant="surface" color="orange">Orange</Badge>
            <Badge size="1" variant="outline" color="red">Red</Badge>
          </Flex>
          <Flex align="center" gap="2" wrap="wrap">
            <Text size="2" weight="bold" style={{ minWidth: 100 }}>Size 2:</Text>
            <Badge size="2" variant="solid" color="blue">Blue</Badge>
            <Badge size="2" variant="soft" color="green">Green</Badge>
            <Badge size="2" variant="surface" color="orange">Orange</Badge>
            <Badge size="2" variant="outline" color="red">Red</Badge>
          </Flex>
          <Flex align="center" gap="2" wrap="wrap">
            <Text size="2" weight="bold" style={{ minWidth: 100 }}>High contrast:</Text>
            <Badge highContrast variant="soft" color="blue">Blue</Badge>
            <Badge highContrast variant="soft" color="green">Green</Badge>
            <Badge highContrast variant="soft" color="orange">Orange</Badge>
            <Badge highContrast variant="soft" color="red">Red</Badge>
            <Badge highContrast variant="surface" color="purple">Purple</Badge>
          </Flex>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Progress</Heading>
        <Text size="2" color="gray" as="p" mb="3">Progress bars with different values and colors</Text>
        <Flex direction="column" gap="4">
          <Box>
            <Text size="2" color="gray" as="p" mb="2">25% — Blue (default)</Text>
            <Progress value={25} />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">50% — Green</Text>
            <Progress value={50} color="green" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">75% — Orange</Text>
            <Progress value={75} color="orange" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">100% — Purple</Text>
            <Progress value={100} color="purple" />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Indeterminate (no value)</Text>
            <Progress />
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Size variations</Text>
            <Flex direction="column" gap="2">
              <Progress size="1" value={60} />
              <Progress size="2" value={60} />
              <Progress size="3" value={60} />
            </Flex>
          </Box>
          <Box>
            <Text size="2" color="gray" as="p" mb="2">Max prop (max=200)</Text>
            <Progress value={150} max={200} />
          </Box>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Spinner</Heading>
        <Text size="2" color="gray" as="p" mb="3">Loading spinners with different sizes</Text>
        <Flex direction="column" gap="4">
          <Flex align="center" gap="4">
            <Text size="2" weight="bold" style={{ minWidth: 60 }}>Size 1</Text>
            <Spinner size="1" />
            <Spinner size="1" color="blue" />
            <Spinner size="1" color="green" />
          </Flex>
          <Flex align="center" gap="4">
            <Text size="2" weight="bold" style={{ minWidth: 60 }}>Size 2</Text>
            <Spinner size="2" />
            <Spinner size="2" color="blue" />
            <Spinner size="2" color="green" />
          </Flex>
          <Flex align="center" gap="4">
            <Text size="2" weight="bold" style={{ minWidth: 60 }}>Size 3</Text>
            <Spinner size="3" />
            <Spinner size="3" color="blue" />
            <Spinner size="3" color="green" />
          </Flex>
          <Flex align="center" gap="2">
            <Button disabled>
              <Spinner /> Loading…
            </Button>
            <Button variant="soft" disabled>
              <Spinner color="gray" /> Saving…
            </Button>
          </Flex>
        </Flex>
      </Box>

      <Box mb="6">
        <Heading size="4" mb="2">Skeleton</Heading>
        <Text size="2" color="gray" as="p" mb="3">Loading placeholder animations</Text>
        <Flex direction="column" gap="5">
          <Box>
            <Text size="2" weight="bold" mb="2" as="p">Text skeleton</Text>
            <Flex direction="column" gap="2">
              <Skeleton width="60%" height="20px" />
              <Skeleton width="100%" height="16px" />
              <Skeleton width="80%" height="16px" />
              <Skeleton width="45%" height="16px" />
            </Flex>
          </Box>

          <Box>
            <Text size="2" weight="bold" mb="2" as="p">Avatar + lines</Text>
            <Flex gap="3" align="center">
              <Skeleton width="48px" height="48px" borderRadius="50%" />
              <Flex direction="column" gap="2" style={{ flex: 1 }}>
                <Skeleton width="40%" height="16px" />
                <Skeleton width="60%" height="12px" />
              </Flex>
            </Flex>
          </Box>

          <Box>
            <Text size="2" weight="bold" mb="2" as="p">Card skeleton</Text>
            <Flex direction="column" gap="3" p="4" style={{ border: '1px solid var(--gray-a5)', borderRadius: 'var(--radius-3)' }}>
              <Skeleton width="100%" height="120px" borderRadius="var(--radius-2)" />
              <Skeleton width="65%" height="20px" />
              <Skeleton width="100%" height="14px" />
              <Skeleton width="90%" height="14px" />
              <Flex gap="2" mt="2">
                <Skeleton width="70px" height="24px" borderRadius="var(--radius-full)" />
                <Skeleton width="80px" height="24px" borderRadius="var(--radius-full)" />
              </Flex>
            </Flex>
          </Box>

          <Box>
            <Text size="2" weight="bold" mb="2" as="p">Table skeleton</Text>
            <Flex direction="column" gap="2">
              <Flex gap="3">
                <Skeleton width="30%" height="16px" />
                <Skeleton width="25%" height="16px" />
                <Skeleton width="20%" height="16px" />
                <Skeleton width="25%" height="16px" />
              </Flex>
              {Array.from({ length: 4 }, (_, i) => (
                <Flex key={i} gap="3" align="center">
                  <Skeleton width="30%" height="14px" />
                  <Skeleton width="25%" height="14px" />
                  <Skeleton width="20%" height="14px" />
                  <Skeleton width="25%" height="14px" />
                </Flex>
              ))}
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
}