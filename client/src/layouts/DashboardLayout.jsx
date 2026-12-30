import { useState } from 'react';
import {
  AppShell,
  Avatar,
  Box,
  Burger,
  Button,
  Drawer,
  Group,
  Notification,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ChevronDown, Plus, Search } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import DashboardNav from '../components/navigation/DashboardNav.jsx';
import SiteBrand from '../components/common/SiteBrand.jsx';
import AddEditJobModal from '../components/dashboard/AddEditJobModal.jsx';
import ApplicationDetailsModal from '../components/dashboard/ApplicationDetailsModal.jsx';
import { sampleApplications } from '../data/sampleApplications.js';

const headerStyles = `
/* Mobile: [menu + brand] [Add Job]
           [-------- search --------] */
.cc-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    "brand  action"
    "search search";
  align-content: center;
  align-items: center;
  gap: 10px 12px;
  height: 100%;
  padding: 0 var(--mantine-spacing-sm);
}

.cc-header-brand  { grid-area: brand; min-width: 0; }
.cc-header-search { grid-area: search; min-width: 0; }
.cc-header-action { grid-area: action; justify-self: end; }

@media (min-width: 48em) {
  .cc-header { padding: 0 var(--mantine-spacing-lg); }
}

/* Desktop: one row, search on the left, Add Job on the right */
@media (min-width: 62em) {
  .cc-header {
    grid-template-columns: minmax(0, 420px) 1fr;
    grid-template-areas: "search action";
  }

  .cc-header-brand { display: none !important; }
}

@media (min-width: 75em) {
  .cc-header { padding: 0 var(--mantine-spacing-xl); }
}
`;

function DashboardLayout() {
  const [navbarOpened, { toggle: toggleNavbar, close: closeNavbar }] = useDisclosure(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [applications, setApplications] = useState(sampleApplications);
  const [jobFormOpened, setJobFormOpened] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [viewingApplication, setViewingApplication] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  function openNewJobForm() {
    setEditingApplication(null);
    setJobFormOpened(true);
  }

  function openEditJobForm(application) {
    setEditingApplication(application);
    setJobFormOpened(true);
  }

  function saveApplication(formValues) {
    const initials = formValues.company
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase();

    if (editingApplication) {
      setApplications((currentApplications) => currentApplications.map((application) => (
        application.id === editingApplication.id
          ? {
            ...application,
            ...formValues,
            initials,
            saved: formValues.status === 'Saved',
          }
          : application
      )));
    } else {
      const colors = ['indigo', 'cyan', 'teal', 'grape', 'orange'];
      setApplications((currentApplications) => ([
        {
          id: Date.now(),
          ...formValues,
          initials,
          color: colors[currentApplications.length % colors.length],
          saved: formValues.status === 'Saved',
        },
        ...currentApplications,
      ]));
    }

    setJobFormOpened(false);
    setEditingApplication(null);
    setSuccessMessage(editingApplication ? 'Application updated.' : 'Job saved.');
  }

  return (
    <AppShell
      layout="alt"
      header={{ height: { base: 112, md: 72 } }}
      navbar={{
        width: 252,
        breakpoint: 'md',
        collapsed: { mobile: true },
      }}
      padding={{ base: 'sm', sm: 'lg', lg: 'xl' }}
    >
      <AppShell.Header className="dashboard-header">
        <style>{headerStyles}</style>
        <Box className="cc-header">
          <Group className="cc-header-brand" gap="sm" wrap="nowrap">
            <Burger
              opened={navbarOpened}
              onClick={toggleNavbar}
              hiddenFrom="md"
              size="sm"
              aria-label="Toggle navigation"
            />
            <Text size="md" fw={700} truncate>Campus Connect</Text>
          </Group>

          <TextInput
            className="cc-header-search"
            placeholder="Search applications"
            aria-label="Search applications"
            leftSection={<Search size={17} />}
            leftSectionPointerEvents="none"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.currentTarget.value)}
            radius="md"
            size="sm"
          />

          <Button
            className="cc-header-action"
            leftSection={<Plus size={17} />}
            color="indigo"
            radius="md"
            size="sm"
            onClick={openNewJobForm}
          >
            Add Job
          </Button>
        </Box>
      </AppShell.Header>

      <AppShell.Navbar className="dashboard-navbar" p="md">
        <Stack h="100%" gap="md">
          <Box px="xs" py={4}>
            <SiteBrand color="white" />
          </Box>

          <Text className="dashboard-nav-caption" size="xs" fw={700} tt="uppercase" px="sm">
            Workspace
          </Text>
          <Stack gap={4}>
            <DashboardNav onNavigate={closeNavbar} />
          </Stack>

          <Box className="dashboard-sidebar-profile">
            <Avatar color="indigo.2" variant="light" radius="xl" size={38}>AC</Avatar>
            <Box className="dashboard-sidebar-user-copy">
              <Text size="sm" fw={600} c="white">Alex Carter</Text>
              <Text size="xs" c="gray.5">Student account</Text>
            </Box>
            <ChevronDown size={16} className="dashboard-profile-chevron" />
          </Box>
        </Stack>
      </AppShell.Navbar>

      <Drawer
        opened={navbarOpened}
        onClose={closeNavbar}
        position="left"
        size={280}
        title={<SiteBrand color="white" />}
        className="dashboard-mobile-drawer"
        lockScroll
        withOverlay
        overlayProps={{ opacity: 0.58, backgroundOpacity: 0.58, blur: 1 }}
        zIndex={1300}
        padding="md"
      >
        <Stack className="dashboard-drawer-content" gap="md">
          <Text className="dashboard-nav-caption" size="xs" fw={700} tt="uppercase" px="sm">
            Workspace
          </Text>
          <Stack gap={4}>
            <DashboardNav onNavigate={closeNavbar} />
          </Stack>
          <Box className="dashboard-sidebar-profile">
            <Avatar color="indigo.2" variant="light" radius="xl" size={38}>AC</Avatar>
            <Box className="dashboard-sidebar-user-copy">
              <Text size="sm" fw={600} c="white">Alex Carter</Text>
              <Text size="xs" c="gray.5">Student account</Text>
            </Box>
            <ChevronDown size={16} className="dashboard-profile-chevron" />
          </Box>
        </Stack>
      </Drawer>

      <AppShell.Main>
        <Outlet
          context={{
            applications,
            searchQuery,
            onViewApplication: setViewingApplication,
            onEditApplication: openEditJobForm,
          }}
        />
      </AppShell.Main>

      <AddEditJobModal
        key={`${jobFormOpened ? 'open' : 'closed'}-${editingApplication?.id || 'new'}`}
        opened={jobFormOpened}
        application={editingApplication}
        onClose={() => {
          setJobFormOpened(false);
          setEditingApplication(null);
        }}
        onSave={saveApplication}
      />
      <ApplicationDetailsModal
        application={viewingApplication}
        opened={Boolean(viewingApplication)}
        onClose={() => setViewingApplication(null)}
      />
      {successMessage && (
        <Notification
          className="dashboard-success-notice"
          color="teal"
          title="Saved"
          onClose={() => setSuccessMessage('')}
        >
          {successMessage}
        </Notification>
      )}
    </AppShell>
  );
}

export default DashboardLayout;