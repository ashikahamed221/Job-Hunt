import { Stack, Text, Title } from '@mantine/core';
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
    searchQuery,
    onViewApplication,
    onEditApplication,
  } = useOutletContext();
  const currentView = searchParams.get('view') || 'overview';
  const normalizedQuery = searchQuery.trim().toLowerCase();
  let visibleApplications = applications;

  if (currentView === 'saved') {
    visibleApplications = applications.filter((application) => application.saved);
  } else if (['applied', 'interviewing', 'rejected'].includes(currentView)) {
    const status = currentView === 'applied'
      ? 'Applied'
      : currentView === 'interviewing'
        ? 'Interviewing'
        : 'Rejected';
    visibleApplications = applications.filter((application) => application.status === status);
  }

  if (currentView === 'all') {
    visibleApplications = applications;
  }

  if (normalizedQuery) {
    visibleApplications = visibleApplications.filter((application) => (
      `${application.company} ${application.role} ${application.location}`
        .toLowerCase()
        .includes(normalizedQuery)
    ));
  }

  const table = (
      <RecentApplicationsTable
        applications={visibleApplications}
        title={viewTitles[currentView] || viewTitles.overview}
        onView={onViewApplication}
        onEdit={onEditApplication}
      />
  );

  if (currentView !== 'overview') {
    return table;
  }

  return (
    <Stack gap="xl">
      <Stack gap={4}>
        <Title order={2} size="h2" fw={650}>Your job search at a glance</Title>
        <Text size="sm" c="dimmed">A clear view of your progress and recent activity.</Text>
      </Stack>

      <ApplicationStats applications={applications} />
      {table}
    </Stack>
  );
}

export default DashboardPage;
