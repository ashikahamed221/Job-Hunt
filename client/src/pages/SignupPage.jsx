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
import { LockKeyhole, Mail, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';

const initialValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function validateSignup(values) {
  const errors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.fullName.trim()) {
    errors.fullName = 'Enter your full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Enter a password.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

function SignupPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.currentTarget;
    const nextValues = { ...values, [name]: value };

    setValues(nextValues);
    setServerError('');

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: undefined,
      ...(name === 'password' ? { confirmPassword: undefined } : {}),
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateSignup(values);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setServerError('');
    setIsSubmitting(true);

    try {
      await register({
        name: values.fullName.trim(),
        email: values.email.trim(),
        password: values.password,
        confirmPassword: values.confirmPassword,
      });
      navigate('/login', {
        replace: true,
        state: {
          authNotice: {
            color: 'teal',
            title: 'Account created',
            message: 'Your account has been created. Sign in to continue.',
          },
        },
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Paper className="login-card" withBorder radius="lg" p={{ base: 'lg', sm: 'xl' }} shadow="sm">
      <Stack gap="lg">
        <Stack gap={6}>
          <Title order={1} size="h2">Create your account</Title>
          <Text c="dimmed" size="sm">
            Get organized and stay on top of every opportunity.
          </Text>
        </Stack>

        {serverError && (
          <Notification color="red" title="Could not create account" withCloseButton>
            {serverError}
          </Notification>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <Stack gap="md">
            <TextInput
              name="fullName"
              label="Full name"
              placeholder="Your full name"
              autoComplete="name"
              value={values.fullName}
              onChange={handleChange}
              error={errors.fullName}
              leftSection={<UserRound size={18} />}
              leftSectionPointerEvents="none"
              size="md"
              radius="md"
            />

            <TextInput
              name="email"
              label="Email address"
              placeholder="you@example.com"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              leftSection={<Mail size={18} />}
              leftSectionPointerEvents="none"
              size="md"
              radius="md"
            />

            <PasswordInput
              name="password"
              label="Password"
              placeholder="Create a password"
              autoComplete="new-password"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              leftSection={<LockKeyhole size={18} />}
              leftSectionPointerEvents="none"
              size="md"
              radius="md"
            />

            <PasswordInput
              name="confirmPassword"
              label="Confirm password"
              placeholder="Enter your password again"
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              leftSection={<LockKeyhole size={18} />}
              leftSectionPointerEvents="none"
              size="md"
              radius="md"
            />

            <Button
              type="submit"
              fullWidth
              size="md"
              radius="md"
              color="indigo"
              mt="xs"
              loading={isSubmitting}
              disabled={isSubmitting}
            >
              Create Account
            </Button>
          </Stack>
        </form>

        <Group justify="center" gap={4}>
          <Text size="sm" c="dimmed">Already have an account?</Text>
          <Anchor component={Link} to="/login" size="sm" fw={600}>
            Login
          </Anchor>
        </Group>
      </Stack>
    </Paper>
  );
}

export default SignupPage;
