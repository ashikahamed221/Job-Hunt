import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Card,
  Group,
  Menu,
  Stack,
  Table,
  Text,
} from '@mantine/core';
import { Ellipsis, Eye, MapPin, Pencil, Trash2 } from 'lucide-react';
import { formatApplicationDate } from '../../utils/applicationDates.js';

const statusColors = {
  Applied: 'blue',
  Interviewing: 'violet',
  Rejected: 'red',
  Saved: 'indigo',
};

function RecentApplicationsTable({ applications, title = 'Recent Applications', onView, onEdit, onDelete, loading = false, error = '' }) {
  return (
    <Card withBorder radius="md" p={0} className="dashboard-applications-card">
      <Group justify="space-between" align="center" p="md" className="dashboard-table-heading">
        <Stack gap={2}>
          <Text fw={650} size="md">{title}</Text>
          <Text size="xs" c="dimmed">Track the latest updates across your applications.</Text>
        </Stack>
        <Text size="sm" c="dimmed">{applications.length} applications</Text>
      </Group>

      <Box className="dashboard-table-scroll">
        <Table verticalSpacing="sm" horizontalSpacing="md" highlightOnHover miw={900}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Company</Table.Th>
              <Table.Th>Job Role</Table.Th>
              <Table.Th>Location</Table.Th>
              <Table.Th>Applied Date</Table.Th>
              <Table.Th>Application Deadline</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th aria-label="Actions" />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
              {!loading && applications.length > 0 ? applications.map((application) => (
              <Table.Tr
                key={application.id}
                tabIndex={0}
                aria-label={`View application for ${application.company}`}
                style={{ cursor: 'pointer' }}
                onClick={() => onView(application)}
                onKeyDown={(event) => {
                  if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    onView(application);
                  }
                }}
              >
                <Table.Td>
                  <Group gap="sm" wrap="nowrap">
                    <Avatar color={application.color} variant="light" radius="md" size={36}>
                      {application.initials}
                    </Avatar>
                    <Text size="sm" fw={600} c="dark.8" className="dashboard-company-name">
                      {application.company}
                    </Text>
                  </Group>
                </Table.Td>
                <Table.Td><Text size="sm">{application.role}</Text></Table.Td>
                <Table.Td>
                  <Group gap={5} wrap="nowrap" c="dimmed">
                    <MapPin size={14} />
                    <Text size="sm" c="dimmed" style={{ whiteSpace: 'nowrap' }}>{application.location || '—'}</Text>
                  </Group>
                </Table.Td>
                <Table.Td><Text size="sm" c="dimmed" style={{ whiteSpace: 'nowrap' }}>{formatApplicationDate(application.appliedDate)}</Text></Table.Td>
                <Table.Td><Text size="sm" c="dimmed" style={{ whiteSpace: 'nowrap' }}>{formatApplicationDate(application.deadline)}</Text></Table.Td>
                <Table.Td>
                  <Badge color={statusColors[application.status] || 'gray'} variant="light" radius="sm">
                    {application.status}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Menu shadow="md" width={180} position="bottom-end" withinPortal>
                    <Menu.Target>
                      <ActionIcon
                        variant="subtle"
                        color="gray"
                        aria-label={`Actions for ${application.company}`}
                        onClick={(event) => event.stopPropagation()}
                      >
                        <Ellipsis size={18} />
                      </ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item leftSection={<Eye size={15} />} onClick={() => onView(application)}>
                        View application
                      </Menu.Item>
                      <Menu.Item leftSection={<Pencil size={15} />} onClick={() => onEdit(application)}>
                        Edit details
                      </Menu.Item>
                      <Menu.Item color="red" leftSection={<Trash2 size={15} />} onClick={() => onDelete(application)}>
                        Delete application
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </Table.Td>
              </Table.Tr>
            )) : (
              <Table.Tr>
                <Table.Td colSpan={7}>
                  <Text c="dimmed" ta="center" py="xl" size="sm">
                    {loading ? 'Loading applications…' : (error || 'No applications found.')}
                  </Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Box>
    </Card>
  );
}

export default RecentApplicationsTable;
