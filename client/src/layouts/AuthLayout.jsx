import { Box, Container, Stack } from '@mantine/core';
import { Outlet } from 'react-router-dom';
import SiteBrand from '../components/common/SiteBrand.jsx';

function AuthLayout() {
  return (
    <Box className="auth-layout">
      <Container size={440} px="md" py="xl">
        <Stack gap="xl">
          <SiteBrand />
          <Outlet />
        </Stack>
      </Container>
    </Box>
  );
}

export default AuthLayout;
