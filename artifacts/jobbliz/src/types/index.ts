// ─── Core domain types ────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export interface SocialLink {
  platform: 'linkedin' | 'github';
  url: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  gpa?: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface Profile {
  socialLinks: SocialLink[];
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  certifications: Certification[];
  profileComplete: boolean;
}

export interface ProfileCompletion {
  score: number; // 0–100
  improvements: string[];
}

export interface ProfileAnalysis {
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

// ─── Application tracking ──────────────────────────────────────────────────────

export type ApplicationStatus =
  | 'applied'
  | 'screening'
  | 'interview'
  | 'offer'
  | 'rejected'
  | 'withdrawn';

export interface Application {
  id: string;
  company: string;
  position: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
  url?: string;
  notes?: string;
}

// ─── API response envelopes ────────────────────────────────────────────────────

export interface ApiError {
  message: string;
  statusCode: number;
}
