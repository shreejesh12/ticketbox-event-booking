import type { ReactNode } from 'react';
<<<<<<< HEAD
import { useNavigate, useNavigationType } from 'react-router-dom';
import SharedHeader from './SharedHeader';

interface AuthShellProps { children: ReactNode; eyebrow?: string; headline?: string; blurb?: string; highlights?: string[] }

export default function AuthShell({ children }: AuthShellProps) {
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  return <div className="auth-paper auth-cinema-bg relative isolate min-h-screen min-h-[100dvh] overflow-hidden">
    <SharedHeader />
    <div className="auth-page-content relative z-10 flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-7 sm:px-7 sm:py-9">
      <button type="button" onClick={() => { if (navigationType !== 'POP') navigate(-1); else navigate('/'); }} className="auth-back-link" aria-label="Back to previous page">← <span>Back</span></button>
      <main className="relative z-10 w-full max-w-6xl">
        <section className="auth-frame grid overflow-hidden rounded-[1.75rem] bg-white shadow-lift ring-1 ring-white/35 dark:bg-ink-950 lg:min-h-[42rem] lg:grid-cols-[1fr_0.9fr]">
          <aside className="auth-promo relative isolate flex min-h-[22rem] flex-col overflow-hidden text-white sm:min-h-[25rem] lg:min-h-[42rem]">
            <div className="auth-promo-poster" aria-hidden="true" />
            <video className="auth-background-video" autoPlay muted loop playsInline preload="metadata" poster="/videos/comic-convention-poster.jpg" aria-hidden="true"><source src="/videos/comic-convention-cosplay.mp4" type="video/mp4"/></video>
            <div aria-hidden="true" className="auth-video-scrim" />
            <div aria-hidden="true" className="auth-projector-cone pointer-events-none absolute inset-0" />
            <div aria-hidden="true" className="auth-grain pointer-events-none absolute inset-0" />
            <div className="relative z-10 flex min-h-full flex-1 flex-col p-6 pb-5 sm:p-9 sm:pb-7 lg:p-12 lg:pb-8">
              <div className="inline-flex w-fit items-center gap-3 text-white"><span className="brand-mark brand-ticket grid h-11 w-11 place-items-center font-display text-sm font-bold shadow-btn">TB</span><span><span className="block font-display text-2xl font-semibold leading-none">TicketBox</span><span className="mt-1 block font-mono text-[9px] tracking-[0.2em] text-white/65">LIVE A LITTLE</span></span></div>
              <div className="auth-promo-copy relative z-10 mt-auto max-w-xl pb-2 pt-8 sm:pt-16 lg:pb-3"><p className="eyebrow mb-4 text-brand-300">TICKETS TO THE MOMENT</p><h1 className="max-w-[12ch] font-display text-[2.55rem] leading-[0.96] tracking-tight sm:text-5xl lg:text-[3.65rem]">Good nights start here.</h1><p className="mt-5 max-w-md text-sm leading-6 text-white/85 sm:text-base">Find your next movie, show or live event, all in one place.</p><div className="auth-promo-highlights mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/25 pt-3 text-xs font-medium tracking-wide text-white/80 sm:mt-8 sm:gap-x-7 sm:pt-4"><span>Movies</span><span>Live shows</span><span>Good seats</span></div></div>
              <svg aria-hidden="true" className="auth-filmstrip pointer-events-none relative z-10 mt-auto h-10 w-full shrink-0 sm:h-12" viewBox="0 0 900 80" preserveAspectRatio="xMidYMax slice"><path d="M0 17h900v50H0zM0 30h900M0 54h900" fill="none" stroke="currentColor" strokeWidth="2"/>{Array.from({length:15},(_,index)=><rect key={index} x={index*62+8} y="22" width="48" height="40" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/>)}</svg>
              <p className="relative z-10 mt-1 text-[9px] leading-4 text-white/70 sm:text-[10px]"><a className="underline decoration-white/40 underline-offset-2" href="https://www.pexels.com/video/cosplay-at-indoor-event-with-smoke-effects-34582664/" target="_blank" rel="noreferrer">Convention video by Andrés Camacho / Pexels</a></p>
            </div>
          </aside>
          <section className="auth-form-panel relative flex flex-col justify-center bg-white px-5 py-8 text-ink-900 dark:bg-black dark:text-white sm:px-9 sm:py-10 lg:px-11"><div className="mx-auto w-full max-w-[30rem]">{children}</div></section>
        </section>
      </main>
    </div>
  </div>;
=======
import { Link, NavLink, useLocation } from 'react-router-dom';
import TicketMascots from './TicketMascots';
import ThemeToggle from './ThemeToggle';
import LiveVideoBackdrop from './LiveVideoBackdrop';

interface AuthShellProps {
  children: ReactNode;
  eyebrow?: string;
  headline?: string;
  blurb?: string;
  highlights?: string[];
}

export default function AuthShell({
  children,
  eyebrow = 'TicketBox · live experiences',
  headline = 'Good nights start here.',
  blurb = 'Find the movie, match, show or event you want to remember. Browse first; sign in only when you are ready to book.',
  highlights = ['Real event and movie listings', 'Seat maps for seated experiences', 'Demo checkout only — no real payment'],
}: AuthShellProps) {
  const isRegister = useLocation().pathname === '/register';

  return (
    <div className="auth-paper min-h-screen min-h-[100dvh] text-ink-900">
      <header className="relative z-30 border-b border-white/10 bg-ink-950 text-white shadow-card">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center gap-3 px-4 py-3 sm:flex-nowrap sm:px-7 lg:px-10">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="brand-ticket grid h-10 w-10 place-items-center bg-brand-500 font-display text-sm font-bold text-white shadow-btn transition group-hover:-translate-y-px">TB</span>
            <span>
              <span className="block font-display text-xl font-semibold leading-none">TicketBox</span>
              <span className="mt-1 block font-mono text-[9px] tracking-[0.18em] text-white/45">LIVE A LITTLE</span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="order-3 flex w-full items-center gap-1 overflow-x-auto sm:order-none sm:ml-8 sm:w-auto sm:flex-1">
            {[
              ['Home', '/'],
              ['Movies', '/movies'],
              ['Shows', '/shows'],
              ['Events', '/events'],
            ].map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `whitespace-nowrap rounded-full px-3 py-2 text-sm transition ${
                  isActive ? 'bg-white/15 text-white' : 'text-white/65 hover:bg-white/10 hover:text-white'
                }`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <Link to={isRegister ? '/login' : '/register'} className="btn-primary whitespace-nowrap px-4 py-2 text-sm">
              {isRegister ? 'Sign in' : 'Create account'}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100dvh-72px)] w-full max-w-screen-2xl items-center px-4 py-8 sm:px-7 lg:px-10 lg:py-12">
        <div className="auth-frame grid w-full overflow-hidden rounded-[1.75rem] bg-[#fffdf8] shadow-lift ring-1 ring-ink-200/80 lg:min-h-[40rem] lg:grid-cols-[minmax(0,1.08fr)_minmax(24rem,0.92fr)]">
          <section className="auth-video-panel relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden bg-ink-950 p-6 text-white sm:min-h-[30rem] sm:p-9 lg:min-h-[40rem]">
            <LiveVideoBackdrop />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-900/70 to-ink-900/15" />
            <div className="relative z-10 max-w-xl">
              <p className="eyebrow text-brand-300">{eyebrow}</p>
              <h1 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">{headline}</h1>
              <p className="mt-4 max-w-lg text-sm leading-6 text-white/75 sm:text-base">{blurb}</p>
              {highlights.length > 0 ? (
                <ul className="mt-6 grid gap-2 text-sm text-white/85">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-400/20 text-brand-200">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <p className="relative z-10 mt-7 w-fit text-[10px] text-white/55">
              <a
                href="https://commons.wikimedia.org/wiki/File:Traditional_Music_in_the_Plaza_San_Francisco,_Quito.webm"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/25 underline-offset-2 hover:text-white"
              >
                Live music in San Francisco Plaza, Quito · Angela Drake
              </a>
              {' · '}
              <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer" className="underline decoration-white/25 underline-offset-2 hover:text-white">
                CC BY 3.0
              </a>
            </p>
          </section>

          <section className="auth-form-panel relative flex w-full flex-col justify-center bg-[#fffdf8] px-5 pb-8 pt-14 text-ink-900 sm:px-8 sm:pb-10 sm:pt-16 lg:px-11 lg:py-12">
            <TicketMascots className="pointer-events-none absolute left-1/2 top-1 z-20 w-52 -translate-x-1/2 sm:w-56" />
            <div className="mx-auto w-full max-w-[30rem] pt-8 lg:pt-10">
              {children}
            </div>
          </section>
        </div>
      </main>
      <footer className="px-4 pb-6 text-center text-[11px] text-ink-400">
        Live event video by Angela Drake, Wikimedia Commons · CC BY 3.0. TicketBox demo checkout never charges money.
      </footer>
    </div>
  );
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
}
