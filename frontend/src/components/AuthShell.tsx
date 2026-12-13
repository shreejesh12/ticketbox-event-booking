import type { ReactNode } from 'react';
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
}
