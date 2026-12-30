import { Group, Notification, Pagination, Stack, Text, Title } from '@mantine/core';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import ApplicationStats from '../components/dashboard/ApplicationStats.jsx';
import RecentApplicationsTable from '../components/dashboard/RecentApplicationsTable.jsx';

const viewTitles = {
  overview: 'Recent Applications',
  all: 'All Applications',
  applied: 'Applied Applications',
  interviewing: 'Interviewing',
  rejected: 'Rejected Applications',
  saved: 'Saved Jobs',
};

function DashboardPage() {
  const [searchParams] = useSearchParams();
  const {
    applications,
    stats,
    searchQuery,
    loading,
    loadError,
    page,
    totalPages,
    onPageChange,
    onViewApplication,
    onEditApplication,
    onDeleteApplication,
  } = useOutletContext();
  const currentView = searchParams.get('view') || 'overview';
  const title = viewTitles[currentView] || viewTitles.overview;
  const hasSearch = Boolean(searchQuery.trim());
  const visibleApplications = hasSearch
    ? applications.filter((application) => `${application.company} ${application.role}`.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    : applications;

  const table = (
    <>
      {loadError && <Notification color="red" title="Could not load applications" withCloseButton>{loadError}</Notification>}
      <RecentApplicationsTable
        applications={visibleApplications}
        title={title}
        onView={onViewApplication}
        onEdit={onEditApplication}
        onDelete={onDeleteApplication}
        loading={loading}
        error={loadError}
      />
      {currentView !== 'overview' && totalPages > 1 && (
        <Group justify="flex-end">
          <Pagination value={page} onChange={onPageChange} total={totalPages} size="sm" />
        </Group>
      )}
      {!loading && visibleApplications.length === 0 && !loadError && hasSearch && (
        <Text size="sm" c="dimmed" ta="center">No applications match “{searchQuery.trim()}”.</Text>
      )}
    </>
  );

  if (currentView !== 'overview') return table;

  return (
    <Stack gap="xl">
      <Stack gap={4}>
        <Title order={2} size="h2" fw={650}>Your job search at a glance</Title>
        <Text size="sm" c="dimmed">A clear view of your progress and recent activity.</Text>
      </Stack>
      <ApplicationStats stats={stats} />
      {table}
    </Stack>
  );
}

export default DashboardPage;
