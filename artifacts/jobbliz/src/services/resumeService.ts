/**
 * Resume service.
 *
 * Handles PDF upload to the FastAPI backend using multipart/form-data.
 * PDF parsing and AI analysis are performed server-side — the browser
 * only sends the raw file.
 */

import { apiClient } from './api';
import type { ProfileAnalysis } from '@/types';

const ENDPOINTS = {
  upload: '/api/resume/upload',
  analyze: '/api/resume/analyze',
} as const;

export interface UploadResumeResult {
  fileId: string;
  filename: string;
  uploadedAt: string;
}

export interface AnalyzeResumeResult extends ProfileAnalysis {
  fileId: string;
}

/**
 * Upload a PDF resume.
 * The UI restricts selection to PDF files (`accept=".pdf"`).
 * The server handles text extraction and storage — no parsing in the browser.
 */
export async function uploadResume(file: File): Promise<UploadResumeResult> {
  const formData = new FormData();
  formData.append('file', file);
  return apiClient.upload<UploadResumeResult>(ENDPOINTS.upload, formData);
}

/**
 * Trigger AI analysis of a previously uploaded resume.
 */
export async function analyzeResume(fileId: string): Promise<AnalyzeResumeResult> {
  return apiClient.post<AnalyzeResumeResult>(ENDPOINTS.analyze, { fileId });
}
