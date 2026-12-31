import { useEffect, useState } from 'react';
import {
  AppShell,
  Box,
  Burger,
  Button,
  Drawer,
  Group,
  Modal,
  Notification,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { CalendarDays, CalendarRange, Plus, Search } from 'lucide-react';
import { DatePickerInput } from '@mantine/dates';
import { Outlet, useNavigate, useSearchParams } from 'react-router-dom';
import DashboardNav from '../components/navigation/DashboardNav.jsx';
import UserProfileMenu from '../components/navigation/UserProfileMenu.jsx';
import SiteBrand from '../components/common/SiteBrand.jsx';
import AddEditJobModal from '../components/dashboard/AddEditJobModal.jsx';
import ApplicationDetailsModal from '../components/dashboard/ApplicationDetailsModal.jsx';
import {
  createJob,
  deleteJob,
  filterJobs,
  getAllJobs,
  getDashboardStats,
  getJobById,
  searchJobs,
  updateJob,
} from '../services/jobService.js';
import { useAuth } from '../context/useAuth.js';

const headerStyles = `
.cc-header { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); grid-template-areas:"brand action" "search search" "month custom"; align-content:center; align-items:center; gap:8px 10px; height:100%; padding:0 var(--mantine-spacing-sm); }
.cc-header-brand { grid-area:brand; min-width:0; }
.cc-header-search { grid-area:search; min-width:0; }
.cc-header-current-month { grid-area:month; min-width:0; }
.cc-header-custom-range { grid-area:custom; min-width:0; }
.cc-header-action { grid-area:action; justify-self:end; }
@media (min-width:48em) { .cc-header { padding:0 var(--mantine-spacing-lg); } }
@media (min-width:62em) { .cc-header { grid-template-columns:minmax(240px,1fr) 150px 170px auto; grid-template-areas:"search month custom action"; } .cc-header-brand { display:none!important; } }
@media (min-width:75em) { .cc-header { padding:0 var(--mantine-spacing-xl); } }
`;

const viewStatuses = {
  applied: 'Applied',
  interviewing: 'Interviewing',
  rejected: 'Rejected',
  saved: 'Saved',
};

function DashboardLayout() {
  const { logout, refreshCurrentUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentView = searchParams.get('view') || 'overview';
  const [navbarOpened, { toggle: toggleNavbar, close: closeNavbar }] = useDisclosure(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [currentMonthFilter, setCurrentMonthFilter] = useState(false);
  const [dateRangeFilter, setDateRangeFilter] = useState([null, null]);
  const [customRangeDraft, setCustomRangeDraft] = useState([null, null]);
  const [dateRangeModalOpened, setDateRangeModalOpened] = useState(false);
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [jobFormOpened, setJobFormOpened] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [jobSaving, setJobSaving] = useState(false);
  const [jobSubmitError, setJobSubmitError] = useState('');
  const [viewState, setViewState] = useState({ opened: false, application: null, loading: false, error: '' });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState(null);
  const activeSearch = viewStatuses[currentView] ? '' : debouncedSearch;
  const hasDateFilter = currentMonthFilter || Boolean(dateRangeFilter[0] && dateRangeFilter[1]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchQuery.trim()), 350);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    let active = true;
    async function loadDashboardData() {
      setLoading(true);
      setLoadError('');
      try {
        let result;
        const pagination = { page: currentView === 'overview' ? 1 : page, limit: currentView === 'overview' ? 5 : 10 };
        if (viewStatuses[currentView]) {
          result = { jobs: await filterJobs(viewStatuses[currentView]), totalPages: 1 };
        } else if (hasDateFilter) {
          const fetchPage = (requestedPage) => (activeSearch
            ? searchJobs(activeSearch, { page: requestedPage, limit: 100 })
            : getAllJobs({ page: requestedPage, limit: 100 }));
          const firstPage = await fetchPage(1);
          const remainingPages = await Promise.all(
            Array.from({ length: Math.max(0, (firstPage.totalPages || 1) - 1) }, (_, index) => (
              fetchPage(activeSearch || undefined, { page: index + 2, limit: 100 })
            )),
          );
          result = {
            jobs: [...(firstPage.jobs || []), ...remainingPages.flatMap((pageResult) => pageResult.jobs || [])],
            totalPages: 1,
          };
        } else if (activeSearch) {
          result = await searchJobs(activeSearch, pagination);
        } else {
          result = await getAllJobs(pagination);
        }
        if (active) {
          setApplications(result.jobs || []);
          setTotalPages(result.totalPages || 1);
        }

        if (currentView === 'overview') {
          try {
            const nextStats = await getDashboardStats();
            if (active) setStats(nextStats);
          } catch (error) {
            if (active) setLoadError(error.message);
          }
        }
      } catch (error) {
        if (active) {
          setApplications([]);
          setTotalPages(1);
          setLoadError(error.message);
        }
        if (error.status === 401) await refreshCurrentUser();
      } finally {
        if (active) setLoading(false);
      }
    }
    loadDashboardData();
    return () => { active = false; };
  }, [currentView, activeSearch, hasDateFilter, page, refreshKey, refreshCurrentUser]);

  function openNewJobForm() {
    setJobSubmitError('');
    setEditingApplication(null);
    setJobFormOpened(true);
  }

  async function openEditJobForm(application) {
    setJobSubmitError('');
    setEditingApplication(application);
    setJobFormOpened(true);
    try {
      setEditingApplication(await getJobById(application.id));
    } catch (error) {
      setJobFormOpened(false);
      setNotice({ color: 'red', title: 'Could not open application', message: error.message });
      if (error.status === 401) await refreshCurrentUser();
    }
  }

  async function handleViewApplication(application) {
    setViewState({ opened: true, application: null, loading: true, error: '' });
    try {
      const fullApplication = await getJobById(application.id);
      setViewState({ opened: true, application: fullApplication, loading: false, error: '' });
    } catch (error) {
      setViewState({ opened: true, application: null, loading: false, error: error.message });
      if (error.status === 401) await refreshCurrentUser();
    }
  }

  async function handleSaveJob(values) {
    setJobSubmitError('');
    setJobSaving(true);
    try {
      if (editingApplication) await updateJob(editingApplication.id, values);
      else await createJob(values);
      setJobFormOpened(false);
      setEditingApplication(null);
      setNotice({ color: 'teal', title: editingApplication ? 'Application updated' : 'Job saved', message: editingApplication ? 'Your changes were saved.' : 'The application was added.' });
      setRefreshKey((current) => current + 1);
    } catch (error) {
      setJobSubmitError(error.message);
      setNotice({ color: 'red', title: 'Could not save application', message: error.message });
      if (error.status === 401) await refreshCurrentUser();
    } finally {
      setJobSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteJob(deleteTarget.id);
      setDeleteTarget(null);
      setNotice({ color: 'teal', title: 'Application deleted', message: 'The application was removed.' });
      setRefreshKey((current) => current + 1);
    } catch (error) {
      setNotice({ color: 'red', title: 'Could not delete application', message: error.message });
      if (error.status === 401) await refreshCurrentUser();
    } finally {
      setDeleting(false);
    }
  }

  async function handleLogout() {
    try {
      await logout();
      navigate('/login', { replace: true, state: { authNotice: { color: 'teal', title: 'Signed out', message: 'You have been signed out successfully.' } } });
    } catch {
      navigate('/login', { replace: true, state: { authNotice: { color: 'yellow', title: 'Signed out on this page', message: 'The server could not confirm cookie cleanup.' } } });
    }
  }

  return (
    <AppShell
      layout="alt"
      header={{ height: { base: 150, lg: 72 } }}
      navbar={{ width: 252, breakpoint: 'md', collapsed: { mobile: true } }}
      padding={{ base: 'sm', sm: 'lg', lg: 'xl' }}
    >
      <AppShell.Header className="dashboard-header">
        <style>{headerStyles}</style>
        <Box className="cc-header">
          <Group className="cc-header-brand" gap="sm" wrap="nowrap">
            <Burger opened={navbarOpened} onClick={toggleNavbar} hiddenFrom="md" size="sm" aria-label="Toggle navigation" />
            <Text size="md" fw={700} truncate>Job Connect</Text>
          </Group>
          <TextInput
            className="cc-header-search"
            placeholder="Search applications"
            aria-label="Search applications"
            leftSection={<Search size={17} />}
            leftSectionPointerEvents="none"
            value={searchQuery}
            onChange={(event) => { setSearchQuery(event.currentTarget.value); setPage(1); }}
            radius="md"
            size="sm"
          />
          <Button
            className="cc-header-current-month"
            variant={currentMonthFilter ? 'light' : 'default'}
            color={currentMonthFilter ? 'indigo' : 'gray'}
            leftSection={<CalendarDays size={16} />}
            size="sm"
            radius="md"
            onClick={() => {
              setCurrentMonthFilter((active) => !active);
              setDateRangeFilter([null, null]);
              setPage(1);
            }}
          >
            Current Month
          </Button>
          <Button
            className="cc-header-custom-range"
            variant={dateRangeFilter[0] && dateRangeFilter[1] ? 'light' : 'default'}
            color={dateRangeFilter[0] && dateRangeFilter[1] ? 'indigo' : 'gray'}
            leftSection={<CalendarRange size={16} />}
            size="sm"
            radius="md"
            onClick={() => {
              setCustomRangeDraft(dateRangeFilter);
              setDateRangeModalOpened(true);
            }}
          >
            Custom Range
          </Button>
          <Button className="cc-header-action" leftSection={<Plus size={17} />} color="indigo" radius="md" size="sm" onClick={openNewJobForm}>
            Add Opportunity
          </Button>
        </Box>
      </AppShell.Header>

      <AppShell.Navbar className="dashboard-navbar" p="md">
        <Stack h="100%" gap="md">
          <Box px="xs" py={4}><SiteBrand color="white" /></Box>
          <Text className="dashboard-nav-caption" size="xs" fw={700} tt="uppercase" px="sm">Workspace</Text>
          <Stack gap={4}><DashboardNav onNavigate={closeNavbar} /></Stack>
          <UserProfileMenu onLogout={handleLogout} />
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
          <Text className="dashboard-nav-caption" size="xs" fw={700} tt="uppercase" px="sm">Workspace</Text>
          <Stack gap={4}><DashboardNav onNavigate={closeNavbar} /></Stack>
          <UserProfileMenu onLogout={handleLogout} />
        </Stack>
      </Drawer>

      <AppShell.Main>
        {notice && <Notification color={notice.color} title={notice.title} onClose={() => setNotice(null)} mb="md">{notice.message}</Notification>}
        <Outlet context={{
          applications,
          stats,
          searchQuery,
          currentMonthFilter,
          dateRangeFilter,
          loading,
          loadError,
          page,
          totalPages,
          onPageChange: setPage,
          onViewApplication: handleViewApplication,
          onEditApplication: openEditJobForm,
          onDeleteApplication: setDeleteTarget,
        }} />
      </AppShell.Main>

      <AddEditJobModal
        key={`${jobFormOpened ? 'open' : 'closed'}-${editingApplication?.id || 'new'}`}
        opened={jobFormOpened}
        application={editingApplication}
        onClose={() => { setJobFormOpened(false); setEditingApplication(null); }}
        onSave={handleSaveJob}
        loading={jobSaving}
        submitError={jobSubmitError}
      />
      <ApplicationDetailsModal
        application={viewState.application}
        opened={viewState.opened}
        loading={viewState.loading}
        error={viewState.error}
        onClose={() => setViewState({ opened: false, application: null, loading: false, error: '' })}
      />
      <Modal
        opened={dateRangeModalOpened}
        onClose={() => setDateRangeModalOpened(false)}
        title="Choose a date range"
        centered
        size="sm"
        radius="md"
      >
        <Stack>
          <DatePickerInput
            type="range"
            label="Start and end date"
            placeholder="Select date range"
            value={customRangeDraft}
            onChange={setCustomRangeDraft}
            numberOfColumns={1}
            clearable
          />
          <Group justify="flex-end">
            {dateRangeFilter[0] && dateRangeFilter[1] && (
              <Button
                variant="subtle"
                color="gray"
                mr="auto"
                onClick={() => {
                  setDateRangeFilter([null, null]);
                  setCustomRangeDraft([null, null]);
                  setPage(1);
                  setDateRangeModalOpened(false);
                }}
              >
                Clear range
              </Button>
            )}
            <Button variant="default" onClick={() => setDateRangeModalOpened(false)}>Cancel</Button>
            <Button
              color="indigo"
              disabled={!customRangeDraft[0] || !customRangeDraft[1]}
              onClick={() => {
                setDateRangeFilter(customRangeDraft);
                setCurrentMonthFilter(false);
                setPage(1);
                setDateRangeModalOpened(false);
              }}
            >
              Apply range
            </Button>
          </Group>
        </Stack>
      </Modal>
      <Modal opened={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Delete application?" centered radius="md">
        <Stack>
          <Text size="sm" c="dimmed">This will permanently remove {deleteTarget?.company || 'this application'} from your account.</Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setDeleteTarget(null)} disabled={deleting}>Cancel</Button>
            <Button color="red" onClick={confirmDelete} loading={deleting}>Delete</Button>
          </Group>
        </Stack>
      </Modal>
    </AppShell>
  );
}

export default DashboardLayout;
