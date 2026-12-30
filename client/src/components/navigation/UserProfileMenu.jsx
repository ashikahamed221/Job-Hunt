import { Avatar, Box, Menu, Text, UnstyledButton } from '@mantine/core';
import { ChevronDown, LogOut } from 'lucide-react';
import { useAuth } from '../../context/useAuth.js';

function UserProfileMenu({ onLogout }) {
  const { user } = useAuth();
  const name = user?.name || 'Student';
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <Menu position="top-start" withinPortal>
      <Menu.Target>
        <UnstyledButton className="dashboard-sidebar-profile" aria-label="Open account menu">
          <Avatar color="indigo.2" variant="light" radius="xl" size={38}>{initials}</Avatar>
          <Box className="dashboard-sidebar-user-copy">
            <Text size="sm" fw={600} c="white" truncate>{name}</Text>
            <Text size="xs" c="gray.5" truncate>{user?.email || 'Student account'}</Text>
          </Box>
          <ChevronDown size={16} className="dashboard-profile-chevron" />
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>{user?.email}</Menu.Label>
        <Menu.Item color="red" leftSection={<LogOut size={16} />} onClick={onLogout}>
          Log out
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export default UserProfileMenu;
