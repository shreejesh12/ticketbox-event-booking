import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { initials } from '../lib/format';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { label: 'Home', to: '/', active: (path: string) => path === '/' },
  { label: 'Movies', to: '/movies', active: (path: string) => path.startsWith('/movies') },
  { label: 'Events', to: '/theatre', active: (path: string) => ['/theatre', '/shows', '/events'].some((base) => path === base || path.startsWith(`${base}/`)) },
  { label: 'Saved', to: '/saved', active: (path: string) => path === '/saved' },
  { label: 'My bookings', to: '/bookings', active: (path: string) => path === '/bookings' || path.startsWith('/bookings/') || path.startsWith('/book/') },
];

export default function SharedHeader() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [accountOpen, setAccountOpen] = useState(false);
  return <header className="shared-header sticky top-0 z-30 border-b border-ink-200 bg-white/95 text-ink-900 shadow-card backdrop-blur-xl dark:border-ink-800 dark:bg-black/95 dark:text-white">
    <div className="shared-header-inner relative mx-auto flex max-w-screen-2xl flex-wrap items-center gap-2 px-4 py-3 sm:flex-nowrap sm:gap-6 sm:px-6 lg:px-8">
      <Link to="/" aria-label="TicketBox home" className="shared-brand group flex shrink-0 items-center gap-2.5"><span className="grid h-10 w-10 place-items-center brand-ticket brand-mark bg-brand-500 font-display text-sm font-bold leading-none text-ink-950 shadow-btn transition-transform duration-200 group-hover:-translate-y-px">TB</span><span className="hidden sm:block"><span className="block font-display text-xl font-semibold leading-none tracking-tight">TicketBox</span><span className="mt-1 block font-mono text-[9px] tracking-[0.18em] text-ink-500 dark:text-white/45">LIVE A LITTLE</span></span></Link>
      <nav aria-label="Main navigation" className="shared-nav order-3 -mx-1 flex w-full items-center justify-center gap-1 overflow-x-auto pb-0.5 sm:order-none sm:absolute sm:left-1/2 sm:top-1/2 sm:mx-0 sm:w-auto sm:-translate-x-1/2 sm:-translate-y-1/2 sm:overflow-visible sm:pb-0">{navItems.map((item) => <NavLink key={item.label} to={item.to} end={item.to === '/'} className={() => `shared-nav-link whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium transition duration-150 sm:px-3 sm:text-sm ${item.active(pathname) ? 'is-active' : ''}`}>{item.label}</NavLink>)}</nav>
      <div className="shared-actions ml-auto flex shrink-0 items-center gap-2 sm:ml-auto"><Link to={pathname.startsWith('/movies') ? '/movies' : '/theatre'} aria-label="Search" title="Search" className="shared-icon-button inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-600 ring-1 ring-ink-300 transition hover:bg-ink-100 hover:text-brand-600 dark:text-ink-200 dark:ring-ink-700 dark:hover:bg-ink-800 dark:hover:text-brand-400"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg></Link><ThemeToggle />
        {user ? <div className="account-control relative"><button type="button" aria-label={`Account menu for ${user.name}`} aria-expanded={accountOpen} onClick={() => setAccountOpen((open) => !open)} className="shared-avatar grid h-10 w-10 place-items-center rounded-full border border-ink-300 bg-ink-100 text-xs font-bold text-ink-800 dark:border-ink-700 dark:bg-ink-900 dark:text-white">{initials(user.name)}</button>{accountOpen ? <div className="account-menu absolute right-0 top-[calc(100%+.65rem)] z-50 w-52 rounded-xl border border-ink-200 bg-white p-2 text-ink-900 shadow-lift dark:border-ink-700 dark:bg-ink-900 dark:text-white"><p className="account-menu-name truncate px-3 py-2 text-sm font-semibold" title={user.name}>{user.name}</p><Link to="/bookings" className="account-menu-link block rounded-lg px-3 py-2 text-sm hover:bg-ink-100 dark:hover:bg-ink-800">My bookings</Link><button type="button" onClick={() => { logout(); setAccountOpen(false); navigate('/'); }} className="account-menu-link block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-ink-100 dark:hover:bg-ink-800">Sign out</button></div> : null}</div> : <Link to="/login" className="shared-signin btn-primary gap-2 px-5 py-2.5 text-sm">Sign in<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5"><path d="M2.5 8h11M9.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></Link>}
      </div>
    </div>
  </header>;
}
