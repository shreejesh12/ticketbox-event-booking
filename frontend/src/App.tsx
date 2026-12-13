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
import MovieDetailPage from './pages/MovieDetailPage';
import EventCollectionPage from './pages/EventCollectionPage';
import MyBookingsPage from './pages/MyBookingsPage';
import ProfilePage from './pages/ProfilePage';
import SeatSelectionPage from './pages/SeatSelectionPage';
import TicketSelectionPage from './pages/TicketSelectionPage';
import CheckoutPage from './pages/CheckoutPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import AccountPage from './pages/AccountPage';
import RegisterPage from './pages/RegisterPage';
<<<<<<< HEAD
import SavedPage from './pages/SavedPage';
import TheatrePage from './pages/TheatrePage';
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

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
<<<<<<< HEAD
          <Route path="/theatre" element={<TheatrePage />} />
          <Route path="/events/:id" element={<EventPage />} />
          <Route path="/movies" element={<EventCollectionPage mode="movies" />} />
          <Route path="/movies/:id" element={<MovieDetailPage />} />
          <Route path="/shows" element={<Navigate to="/theatre" replace />} />
          <Route path="/saved" element={<SavedPage />} />
=======
          <Route path="/events/:id" element={<EventPage />} />
          <Route path="/movies" element={<EventCollectionPage mode="movies" />} />
          <Route path="/movies/:id" element={<MovieDetailPage />} />
          <Route path="/shows" element={<EventCollectionPage mode="shows" />} />
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          <Route
            path="/bookings"
            element={
              <RequireAuth>
                <MyBookingsPage />
              </RequireAuth>
            }
          />
          <Route
            path="/bookings/:id"
            element={
              <RequireAuth>
                <BookingConfirmationPage />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />
          <Route
            path="/book/:eventId/seats"
            element={
              <RequireAuth>
                <SeatSelectionPage />
              </RequireAuth>
            }
          />
          <Route
            path="/book/:eventId/tickets"
            element={
              <RequireAuth>
                <TicketSelectionPage />
              </RequireAuth>
            }
          />
          <Route
            path="/book/:eventId/checkout"
            element={
              <RequireAuth>
                <CheckoutPage />
              </RequireAuth>
            }
          />
          <Route
            path="/account/:section"
            element={
              <RequireAuth>
                <AccountPage />
              </RequireAuth>
            }
          />
          <Route path="/admin" element={<RequireAuth><AdminRoute /></RequireAuth>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </ToastProvider>
  );
}
