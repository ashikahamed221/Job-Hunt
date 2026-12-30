import { MantineProvider } from '@mantine/core';
import { AuthProvider } from '../context/AuthContext.jsx';

function AppProviders({ children }) {
  return (
    <MantineProvider>
      <AuthProvider>{children}</AuthProvider>
    </MantineProvider>
  );
}

export default AppProviders;
