import { Center, Loader, Stack, Text } from '@mantine/core';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth.js';

function AuthLoadingScreen() {
  return (
    <Center mih="100vh" px="md">
      <Stack align="center" gap="sm">
        <Loader color="indigo" />
        <Text size="sm" c="dimmed">Checking your sign-in status...</Text>
      </Stack>
    </Center>
  );
}

function AuthGate({ publicOnly = false }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <AuthLoadingScreen />;

  if (publicOnly && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  if (!publicOnly && !isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default AuthGate;
