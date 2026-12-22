import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SiteProvider } from './context/SiteContext';
import ProtectedRoute from './components/common/ProtectedRoute';

import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

// The admin area is only needed by staff: load it on demand so public visitors download less.
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const DashboardOverview = lazy(() => import('./pages/admin/DashboardOverview'));
const AchievementsManager = lazy(() => import('./pages/admin/AchievementsManager'));
const CoursesManager = lazy(() => import('./pages/admin/CoursesManager'));
const ServicesManager = lazy(() => import('./pages/admin/ServicesManager'));
const ProjectsManager = lazy(() => import('./pages/admin/ProjectsManager'));
const EnquiriesManager = lazy(() => import('./pages/admin/EnquiriesManager'));
const SettingsManager = lazy(() => import('./pages/admin/SettingsManager'));
const PromoVideosManager = lazy(() => import('./pages/admin/PromoVideosManager'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center" role="status" aria-live="polite">
      <span className="w-10 h-10 rounded-full border-4 border-zyn-line border-t-zyn-blue animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SiteProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<DashboardOverview />} />
                <Route path="achievements" element={<AchievementsManager />} />
                <Route path="courses" element={<CoursesManager />} />
                <Route path="services" element={<ServicesManager />} />
                <Route path="projects" element={<ProjectsManager />} />
                <Route path="enquiries" element={<EnquiriesManager />} />
                <Route path="videos" element={<PromoVideosManager />} />
                <Route path="settings" element={<SettingsManager />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SiteProvider>
    </AuthProvider>
  );
}
