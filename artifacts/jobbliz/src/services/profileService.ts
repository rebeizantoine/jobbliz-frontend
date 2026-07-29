/**
 * Profile service.
 *
 * All profile-related API calls.
 * Components call these functions rather than hitting the API directly.
 */

import { apiClient } from './api';
import type { Profile, ProfileCompletion, ProfileAnalysis } from '@/types';

const ENDPOINTS = {
  profile: '/api/profile',
  completion: '/api/profile/completion',
  analyze: '/api/profile/analyze',
} as const;

export async function getProfile(): Promise<Profile> {
  return apiClient.get<Profile>(ENDPOINTS.profile);
}

export async function updateProfile(data: Partial<Profile>): Promise<Profile> {
  return apiClient.put<Profile>(ENDPOINTS.profile, data);
}

export async function getProfileCompletion(): Promise<ProfileCompletion> {
  return apiClient.get<ProfileCompletion>(ENDPOINTS.completion);
}

export async function analyzeProfile(): Promise<ProfileAnalysis> {
  return apiClient.post<ProfileAnalysis>(ENDPOINTS.analyze);
}
