import { NavLink } from '@mantine/core';
import {
  Bookmark,
  BriefcaseBusiness,
  CalendarClock,
  CircleX,
  LayoutDashboard,
  Send,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const navigationItems = [
  { label: 'Overview', view: 'overview', icon: LayoutDashboard },
  { label: 'All Applications', view: 'all', icon: BriefcaseBusiness },
  { label: 'Applied', view: 'applied', icon: Send },
  { label: 'Interviewing', view: 'interviewing', icon: CalendarClock },
  { label: 'Rejected', view: 'rejected', icon: CircleX },
  { label: 'Saved Jobs', view: 'saved', icon: Bookmark },
];

function DashboardNav({ onNavigate }) {
  const [searchParams] = useSearchParams();
  const currentView = searchParams.get('view') || 'overview';

  return (
    <>
      {navigationItems.map(({ label, view, icon: Icon }) => (
        <NavLink
          key={view}
          component={Link}
          to={view === 'overview' ? '/dashboard' : `/dashboard?view=${view}`}
          label={label}
          leftSection={<Icon size={18} strokeWidth={1.8} />}
          active={currentView === view}
          color="indigo"
          className="dashboard-nav-link"
          onClick={onNavigate}
        />
      ))}
    </>
  );
}

export default DashboardNav;
