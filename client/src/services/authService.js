import api from './api.js';

let currentUserRequest;

function toAuthError(error, fallbackMessage) {
  const status = error?.response?.status;
  let message;

  if (!error?.response) {
    message = 'Something went wrong while contacting Campus Connect. Please try again.';
  } else if (status >= 500) {
    message = 'The server is temporarily unavailable. Please try again.';
  } else {
    message = error.response.data?.message || fallbackMessage;
  }

  const authError = new Error(message);
  authError.status = status;
  return authError;
}

export async function registerUser({ name, email, password, confirmPassword }) {
  try {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
      confirmPassword,
    });

    return response.data.data.user;
  } catch (error) {
    throw toAuthError(error, 'We could not create your account. Please try again.');
  }
}

export async function loginUser({ email, password }) {
  try {
    const response = await api.post('/auth/login', { email, password });
    return response.data.data.user;
  } catch (error) {
    throw toAuthError(error, 'We could not sign you in. Please try again.');
  }
}

export async function logoutUser() {
  try {
    const response = await api.post('/auth/logout');
    return response.data;
  } catch (error) {
    throw toAuthError(error, 'We could not confirm that you were signed out.');
  }
}

export async function getCurrentUser() {
  if (!currentUserRequest) {
    currentUserRequest = api.get('/auth/me')
      .then((response) => response.data.data.user)
      .catch((error) => {
        throw toAuthError(error, 'We could not check your sign-in status.');
      })
      .finally(() => {
        currentUserRequest = undefined;
      });
  }

  return currentUserRequest;
}
