import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { MainLayout } from '@/shared/layout/MainLayout';
import Login from '@/features/auth/Login';
import PasswordRecovery from '@/features/auth/PasswordRecovery';
import { Home } from '@/features/dashboard/Home';
import { DashboardsPage } from '@/features/dashboard/DashboardsPage';
import { CIPage } from '@/features/ci/CIPage';
import { DependencyMapPage } from '@/features/dependency-map/DependencyMapPage';
import { HistoryPage } from '@/features/history/HistoryPage';
import { SettingsPage } from '@/features/settings/SettingsPage';
import { ROUTES } from './routes';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }
  
  return <>{children}</>;
};

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Публичные роуты */}
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.PASSWORD_RECOVERY} element={<PasswordRecovery />} />
        
        {/* Защищённые роуты */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="dashboards" element={<DashboardsPage />} />
          <Route path="ci" element={<CIPage />} />
          <Route path="dependency-map" element={<DependencyMapPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
