<<<<<<< HEAD
import { Outlet, useLocation } from 'react-router-dom';
import SharedHeader from './SharedHeader';

export default function Layout() {
  const { pathname } = useLocation();
  const isLandingPage = pathname === '/';
  return <div className="site-layout flex min-h-full flex-col">
    <SharedHeader />
    <main className={isLandingPage ? 'w-full flex-1' : 'mx-auto w-full max-w-screen-2xl flex-1 px-4 py-8 sm:px-6 lg:px-8'}><Outlet /></main>
    <footer className="border-t border-ink-200 bg-white dark:border-ink-800 dark:bg-black"><div className="mx-auto flex max-w-screen-2xl flex-col gap-2 px-4 py-7 text-xs text-ink-500 dark:text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"><span className="font-display text-sm tracking-tight text-ink-900 dark:text-white/85">TicketBox <span className="text-ink-400">·</span> Make the night yours.</span><span>Browse events freely. Your seat is one sign-in away.</span></div></footer>
  </div>;
=======
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { initials } from '../lib/format';
import ThemeToggle from './ThemeToggle';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition duration-150',
    isActive
      ? 'bg-brand-400 text-ink-950 ring-1 ring-brand-300/60'
      : 'text-white/70 hover:bg-white/10 hover:text-white',
  ].join(' ');

export default function Layout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isLandingPage = pathname === '/';

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-ink-950/90 text-white shadow-[0_8px_32px_rgba(0,0,0,0.16)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center gap-2 px-4 py-3 sm:flex-nowrap sm:gap-6 sm:px-6 lg:px-8">
          <NavLink to="/" className="group flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center brand-ticket bg-brand-500 font-display text-sm font-bold leading-none text-ink-950 shadow-btn transition-transform duration-200 group-hover:-translate-y-px">
              TB
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-xl font-semibold leading-none tracking-tight">TicketBox</span>
              <span className="mt-1 block font-mono text-[9px] tracking-[0.18em] text-white/45">LIVE A LITTLE</span>
            </span>
          </NavLink>

          <nav className="order-3 -mx-1 flex w-full items-center gap-0.5 overflow-x-auto pb-0.5 sm:order-none sm:mx-0 sm:w-auto sm:flex-1 sm:gap-1 sm:pb-0">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/movies" className={navLinkClass}>
              Movies
            </NavLink>
            <NavLink to="/shows" className={navLinkClass}>
              Shows
            </NavLink>
            <NavLink to="/events" className={navLinkClass}>
              Events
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
                <NavLink to="/profile" className="hidden items-center gap-2 rounded-xl px-2 py-1 hover:bg-white/10 sm:flex">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[11px] font-semibold text-white ring-1 ring-white/15">
                    {initials(user.name)}
                  </span>
                  <span className="max-w-[9rem] truncate text-sm font-medium">{user.name}</span>
                </NavLink>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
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

      <main className={isLandingPage ? 'w-full flex-1' : 'mx-auto w-full max-w-screen-2xl flex-1 px-4 py-8 sm:px-6 lg:px-8'}>
        <Outlet />
      </main>

      <footer className="border-t border-white/[0.07] bg-ink-950">
        <div className="mx-auto flex max-w-screen-2xl flex-col gap-2 px-4 py-7 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="font-display text-sm tracking-tight text-white/85">
            TicketBox <span className="text-brand-400">·</span> Make the night yours.
          </span>
          <span>Browse events freely. Your seat is one sign-in away.</span>
        </div>
      </footer>
    </div>
  );
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
}
