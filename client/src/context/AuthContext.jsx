import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AuthContext from './authContext.js';
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/authService.js';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const refreshCurrentUser = useCallback(async () => {
    setIsLoading(true);

    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setAuthError(null);
      return currentUser;
    } catch (error) {
      setUser(null);
      setAuthError(error.status === 401 ? null : error.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadCurrentUser() {
      try {
        const currentUser = await getCurrentUser();
        if (isMounted) {
          setUser(currentUser);
          setAuthError(null);
        }
      } catch (error) {
        if (isMounted) {
          setUser(null);
          setAuthError(error.status === 401 ? null : error.message);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadCurrentUser();
    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const authenticatedUser = await loginUser(credentials);
    setUser(authenticatedUser);
    setAuthError(null);
    return authenticatedUser;
  }, []);

  const register = useCallback((details) => registerUser(details), []);

  const logout = useCallback(async () => {
    let logoutError;

    try {
      await logoutUser();
    } catch (error) {
      logoutError = error;
    } finally {
      setUser(null);
      setAuthError(null);
      setIsLoading(false);
    }

    if (logoutError) throw logoutError;
  }, []);

  const value = useMemo(() => ({
    user,
    isLoading,
    isAuthenticated: Boolean(user),
    authError,
    login,
    register,
    logout,
    refreshCurrentUser,
  }), [user, isLoading, authError, login, register, logout, refreshCurrentUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
