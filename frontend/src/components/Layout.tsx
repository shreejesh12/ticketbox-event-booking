import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { initials } from '../lib/format';
import ThemeToggle from './ThemeToggle';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition duration-150',
    isActive
      ? 'bg-brand-500/10 text-brand-800 ring-1 ring-brand-500/20 dark:text-brand-200'
      : 'text-ink-500 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-ink-800 dark:hover:text-white',
  ].join(' ');

export default function Layout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isLandingPage = pathname === '/';

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-30 border-b border-ink-200/70 bg-ink-50/85 backdrop-blur-xl dark:border-white/[0.06] dark:bg-ink-950/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 sm:flex-nowrap sm:gap-6 sm:px-6 lg:px-8">
          <NavLink to="/" className="group flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center brand-ticket bg-brand-500 font-display text-sm font-bold leading-none text-ink-950 shadow-btn transition-transform duration-200 group-hover:-translate-y-px">
              TB
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-xl font-semibold leading-none tracking-tight">TicketBox</span>
              <span className="mt-1 block font-mono text-[9px] tracking-[0.18em] text-ink-500 dark:text-ink-400">LIVE A LITTLE</span>
            </span>
          </NavLink>

          <nav className="order-3 -mx-1 flex w-full items-center gap-0.5 overflow-x-auto pb-0.5 sm:order-none sm:mx-0 sm:w-auto sm:flex-1 sm:gap-1 sm:pb-0">
            <NavLink to="/events" className={navLinkClass}>
              Discover
            </NavLink>
            {user ? (
              <NavLink to="/bookings" className={navLinkClass}>
                My bookings
              </NavLink>
            ) : null}
            {user?.role === 'admin' ? (
              <NavLink to="/admin" className={navLinkClass}>
                Admin
              </NavLink>
            ) : null}
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:ml-0">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-2 rounded-xl px-2 py-1 sm:flex">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-200 text-[11px] font-semibold text-ink-700 ring-1 ring-ink-300/60 dark:bg-ink-700 dark:text-ink-100 dark:ring-ink-600/60">
                    {initials(user.name)}
                  </span>
                  <span className="max-w-[9rem] truncate text-sm font-medium">{user.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="btn-ghost whitespace-nowrap px-2 text-sm sm:px-4"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <NavLink to="/login" className="btn-primary gap-2 px-5 py-2.5 text-sm">
                Sign in
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
                  <path d="M2.5 8h11M9.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </NavLink>
            )}
          </div>
        </div>
      </header>

      <main className={isLandingPage ? 'w-full flex-1' : 'mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8'}>
        <Outlet />
      </main>

      <footer className="border-t border-ink-200/70 dark:border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-7 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-ink-400">
          <span className="font-display text-sm tracking-tight text-ink-700 dark:text-ink-200">
            TicketBox <span className="text-brand-600 dark:text-brand-300">·</span> Make the night yours.
          </span>
          <span>Browse events freely. Your seat is one sign-in away.</span>
        </div>
      </footer>
    </div>
  );
}
