import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { setBaseUrl, setAuthTokenGetter } from '@workspace/api-client-react';
import ProfilePage from '@/pages/Profile';
import ExtensionPage from '@/pages/Extension';
import DashboardPage from '@/pages/Dashboard';
import ResumePage from '@/pages/Resume';
import ApplicationsPage from '@/pages/Applications';
import SettingsPage from '@/pages/Settings';
import HelpPage from '@/pages/Help';
import LoginPage from '@/pages/Login';
import RegisterPage from '@/pages/Register';
import NotFoundPage from '@/pages/NotFound';

// Wire up the API client to the backend URL and stored token
const apiBase = import.meta.env.VITE_API_BASE_URL as string | undefined;
if (apiBase) setBaseUrl(apiBase);
setAuthTokenGetter(() => localStorage.getItem('jb_token'));

const queryClient = new QueryClient();

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <BrowserRouter basename={base || '/'}>
            <Routes>
              {/* Auth pages — no sidebar layout, no protection */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected app shell */}
              <Route
                path="/*"
                element={
                  <ProtectedRoute>
                    <AppLayout>
                      <Routes>
                        <Route index element={<Navigate to="/profile" replace />} />
                        <Route path="profile" element={<ProfilePage />} />
                        <Route path="dashboard" element={<DashboardPage />} />
                        <Route path="resume" element={<ResumePage />} />
                        <Route path="applications" element={<ApplicationsPage />} />
                        <Route path="extension" element={<ExtensionPage />} />
                        <Route path="settings" element={<SettingsPage />} />
                        <Route path="help" element={<HelpPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                      </Routes>
                    </AppLayout>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </BrowserRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
