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
}
