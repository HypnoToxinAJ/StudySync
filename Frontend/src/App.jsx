import React, { lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { DataProvider } from './context/DataContext';

import { AppShell } from './components/layout/AppShell';
import { AuthPage } from './pages/AuthPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { OnboardingModal } from './components/auth/OnboardingModal';
import { TermsAndConditionsPage } from './pages/TermsAndConditionsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

const DashboardPage = lazy(() => import('./pages/DashboardPage').then(module => ({ default: module.DashboardPage })));
const RoutinePage = lazy(() => import('./pages/RoutinePage').then(module => ({ default: module.RoutinePage })));
const AttendancePage = lazy(() => import('./pages/AttendancePage').then(module => ({ default: module.AttendancePage })));
const AssessmentsPage = lazy(() => import('./pages/AssessmentsPage').then(module => ({ default: module.AssessmentsPage })));
const CGPAPage = lazy(() => import('./pages/CGPAPage').then(module => ({ default: module.CGPAPage })));
const TuitionPage = lazy(() => import('./pages/TuitionPage').then(module => ({ default: module.TuitionPage })));
const ExpensesPage = lazy(() => import('./pages/ExpensesPage').then(module => ({ default: module.ExpensesPage })));
const FocusPage = lazy(() => import('./pages/FocusPage').then(module => ({ default: module.FocusPage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then(module => ({ default: module.SettingsPage })));

const MathToolsPage = lazy(() => import('./pages/MathToolsPage'));

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user || !user.isLoggedIn) return <Navigate to="/login" replace />;
  return (
    <>
      {children}
      {user && !user.onboarded && <OnboardingModal isOpen={true} onClose={() => {}} />}
    </>
  );
};

export const App = () => {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.2, ease: 'easeOut' }}>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <DataProvider>
              <BrowserRouter>
                <Routes>
                  <Route path="/login" element={<AuthPage />} />
                  <Route path="/reset-password" element={<ResetPasswordPage />} />
                  <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

                  <Route
                    path="/"
                    element={
                      <ProtectedRoute>
                        <AppShell />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<DashboardPage />} />
                    <Route path="routine" element={<RoutinePage />} />
                    <Route path="attendance" element={<AttendancePage />} />
                    <Route path="assessments" element={<AssessmentsPage />} />
                    <Route path="cgpa" element={<CGPAPage />} />
                    <Route path="tuition" element={<TuitionPage />} />
                    <Route path="expenses" element={<ExpensesPage />} />
                    <Route path="focus" element={<FocusPage />} />
                    <Route path="math-tools" element={<MathToolsPage />} />
                    <Route path="app/math-tools" element={<MathToolsPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                  </Route>

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </BrowserRouter>
            </DataProvider>
          </ToastProvider>
        </ThemeProvider>
      </AuthProvider>
    </MotionConfig>
  );
};

export default App;
