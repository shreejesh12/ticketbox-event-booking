import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import RequireAuth from './components/RequireAuth';
import { ToastProvider } from './components/Toast';
import { useAuth } from './context/AuthContext';
import AdminPage from './pages/AdminPage';
import EventPage from './pages/EventPage';
import EventsPage from './pages/EventsPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import MyBookingsPage from './pages/MyBookingsPage';
import RegisterPage from './pages/RegisterPage';

function AdminRoute() {
  const { user } = useAuth();

  if (user?.role !== 'admin') {
    return (
      <div className="card mx-auto max-w-md text-center">
        <h1 className="text-base font-semibold">Admins only</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
          This area manages the event catalogue. Sign in with an admin account to use it.
        </p>
      </div>
    );
  }

  return <AdminPage />;
}

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventPage />} />
          <Route
            path="/bookings"
            element={
              <RequireAuth>
                <MyBookingsPage />
              </RequireAuth>
            }
          />
          <Route path="/admin" element={<RequireAuth><AdminRoute /></RequireAuth>} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </ToastProvider>
  );
}
