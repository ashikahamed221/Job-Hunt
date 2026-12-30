import { Card, Group, SimpleGrid, Stack, Text, ThemeIcon } from '@mantine/core';
import {
  BriefcaseBusiness,
  CalendarClock,
  CircleX,
  Clock3,
  Send,
} from 'lucide-react';

function ApplicationStats({ stats }) {
  const statistics = [
    { label: 'Total Applications', value: stats?.totalJobs ?? 0, note: 'Across your job search', color: 'indigo', icon: BriefcaseBusiness },
    { label: 'Applied', value: stats?.applied ?? 0, note: 'Applications submitted', color: 'blue', icon: Send },
    { label: 'Interviewing', value: stats?.interviewing ?? 0, note: 'Keep the momentum going', color: 'violet', icon: CalendarClock },
    { label: 'Rejected', value: stats?.rejected ?? 0, note: 'Every step is progress', color: 'red', icon: CircleX },
    { label: 'No Response', value: 0, note: 'Not tracked by the API yet', color: 'gray', icon: Clock3 },
  ];

  return (
    <SimpleGrid cols={{ base: 1, xs: 2, lg: 3, xl: 5 }} spacing="md">
      {statistics.map(({ label, value, note, color, icon: Icon }) => (
        <Card key={label} className="dashboard-stat-card" withBorder radius="md" p="md">
          <Stack gap="md">
            <Group justify="space-between" align="flex-start" wrap="nowrap">
              <Text size="sm" c="dimmed" fw={500}>{label}</Text>
              <ThemeIcon color={color} variant="light" radius="md" size={36}>
                <Icon size={18} strokeWidth={1.8} />
              </ThemeIcon>
            </Group>
            <Stack gap={2}>
              <Text className="dashboard-stat-value" fw={700}>{value}</Text>
              <Text size="xs" c="dimmed">{note}</Text>
            </Stack>
          </Stack>
        </Card>
      ))}
    </SimpleGrid>
  );
}

export default ApplicationStats;
