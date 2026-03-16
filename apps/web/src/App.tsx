import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import { AppLayout } from './components/layout/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { LandingPage } from './pages/landing/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { SalonsPage } from './pages/superadmin/SalonsPage';
import { SalonCreatePage } from './pages/superadmin/SalonCreatePage';
import { SalonDetailPage } from './pages/superadmin/SalonDetailPage';
import { AdminsPage } from './pages/superadmin/AdminsPage';
import { BookingsPage } from './pages/salon/BookingsPage';
import { BarbersPage } from './pages/salon/BarbersPage';
import { ServicesPage } from './pages/salon/ServicesPage';
import { ClientsPage } from './pages/salon/ClientsPage';
import { BotPage } from './pages/salon/BotPage';

export default function App() {
  const { loadFromStorage } = useAuthStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />

        {/* Admin auth */}
        <Route path="/private/admin/login" element={<LoginPage />} />

        {/* Admin dashboard (protected) */}
        <Route path="/private/admin" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          {/* Super admin routes */}
          <Route path="salons" element={<SalonsPage />} />
          <Route path="salons/create" element={<SalonCreatePage />} />
          <Route path="salons/:id" element={<SalonDetailPage />} />
          <Route path="admins" element={<AdminsPage />} />
          {/* Salon admin routes */}
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="barbers" element={<BarbersPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="bot" element={<BotPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
