/**
 * Authentication service.
 *
 * Calls the FastAPI backend for register / login / logout.
 * On login / register success the JWT token is persisted to localStorage.
 *
 * All endpoint paths are centralised here — update once, affects the whole app.
 */

import { apiClient } from './api';
import type { User } from '@/types';

// ─── Endpoint paths ────────────────────────────────────────────────────────────
const ENDPOINTS = {
  register: '/api/auth/register',
  login: '/api/auth/login',
  me: '/api/auth/me',
} as const;

export const TOKEN_KEY = 'jb_token';

// ─── Payload types ─────────────────────────────────────────────────────────────

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

// ─── Functions ─────────────────────────────────────────────────────────────────

export async function register(payload: RegisterPayload): Promise<User> {
  const res = await apiClient.post<AuthResponse>(ENDPOINTS.register, payload);
  localStorage.setItem(TOKEN_KEY, res.access_token);
  return res.user;
}

export async function login(payload: LoginPayload): Promise<User> {
  const res = await apiClient.post<AuthResponse>(ENDPOINTS.login, payload);
  localStorage.setItem(TOKEN_KEY, res.access_token);
  return res.user;
}

export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const token = getToken();
  if (!token) return null;
  try {
    return await apiClient.get<User>(ENDPOINTS.me);
  } catch {
    logout();
    return null;
  }
}
