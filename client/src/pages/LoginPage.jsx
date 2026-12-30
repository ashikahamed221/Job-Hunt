import { useState } from 'react';
import {
  Anchor,
  Button,
  Group,
  Notification,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { LockKeyhole, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

function LoginPage() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.currentTarget;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!values.email.trim()) nextErrors.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!values.password) nextErrors.password = 'Enter your password.';
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  return (
    <Paper className="login-card" withBorder radius="lg" p={{ base: 'lg', sm: 'xl' }} shadow="sm">
      <Stack gap="lg">
        <Stack gap={6}>
          <Title order={1} size="h2">Welcome back</Title>
          <Text c="dimmed" size="sm">
            Sign in to keep your job search moving forward.
          </Text>
        </Stack>

        <form onSubmit={handleSubmit} noValidate>
          <Stack gap="md">
            <TextInput
              name="email"
              label="Email address"
              placeholder="you@example.com"
              type="email"
              autoComplete="email"
              leftSection={<Mail size={18} />}
              leftSectionPointerEvents="none"
              size="md"
              radius="md"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
            />

            <PasswordInput
              name="password"
              label="Password"
              placeholder="Enter your password"
              autoComplete="current-password"
              leftSection={<LockKeyhole size={18} />}
              leftSectionPointerEvents="none"
              size="md"
              radius="md"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
            />

            <Group justify="flex-end" align="center" mt={2}>
              <Anchor href="#forgot-password" size="sm" fw={500}>
                Forgot password?
              </Anchor>
            </Group>

            <Button type="submit" fullWidth size="md" radius="md" color="indigo" mt="xs">
              Login
            </Button>
            {submitted && (
              <Notification color="teal" title="Form is valid" withCloseButton={false}>
                Sign-in is not connected yet.
              </Notification>
            )}
          </Stack>
        </form>

        <Text ta="center" size="sm" c="dimmed">
          Don&apos;t have an account?{' '}
          <Anchor component={Link} to="/signup" fw={600}>
            Create account
          </Anchor>
        </Text>
      </Stack>
    </Paper>
  );
}

export default LoginPage;
