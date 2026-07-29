/**
 * AuthContext — provides authentication state to the entire component tree.
 *
 * Wrap your app root with <AuthProvider>.
 * Consume with the `useAuth()` hook anywhere inside.
 */

import { createContext, useContext, useEffect, useState } from 'react';
import {
  getCurrentUser,
  login as loginService,
  logout as logoutService,
  register as registerService,
} from '@/services/authService';
import type { User } from '@/types';
import type { LoginPayload, RegisterPayload } from '@/services/authService';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => void;
  register: (payload: RegisterPayload) => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session from stored token on mount
  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .finally(() => setIsLoading(false));
  }, []);

  async function login(payload: LoginPayload) {
    const u = await loginService(payload);
    setUser(u);
  }

  async function register(payload: RegisterPayload) {
    const u = await registerService(payload);
    setUser(u);
  }

  function logout() {
    logoutService();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: user !== null, isLoading, login, logout, register }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
