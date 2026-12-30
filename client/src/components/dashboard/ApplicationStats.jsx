import { Card, Group, SimpleGrid, Stack, Text, ThemeIcon } from '@mantine/core';
import {
  BriefcaseBusiness,
  CalendarClock,
  CircleX,
  Clock3,
  Send,
} from 'lucide-react';

function ApplicationStats({ applications }) {
  const countByStatus = (status) => applications.filter((application) => application.status === status).length;
  const statistics = [
    { label: 'Total Applications', value: applications.length, note: 'Across your job search', color: 'indigo', icon: BriefcaseBusiness },
    { label: 'Applied', value: countByStatus('Applied'), note: 'Applications submitted', color: 'blue', icon: Send },
    { label: 'Interviewing', value: countByStatus('Interviewing'), note: 'Keep the momentum going', color: 'violet', icon: CalendarClock },
    { label: 'Rejected', value: countByStatus('Rejected'), note: 'Every step is progress', color: 'red', icon: CircleX },
    { label: 'No Response', value: countByStatus('No Response'), note: 'Waiting to hear back', color: 'gray', icon: Clock3 },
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
