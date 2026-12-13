import type { ReactNode } from 'react';
import TicketMascots from './TicketMascots';

type AuthShellProps = { children: ReactNode } & (
  | { fullBleed: true; eyebrow?: never; headline?: never; blurb?: never; highlights?: never }
  | { fullBleed?: false; eyebrow: string; headline: string; blurb: string; highlights?: string[] }
);

export default function AuthShell({ fullBleed, eyebrow, headline, blurb, highlights = [], children }: AuthShellProps) {
  return (
    <section className={fullBleed ? 'auth-paper grid min-h-screen min-h-[100dvh] place-items-center px-4 py-6 sm:py-10' : 'mx-auto w-full max-w-3xl'}>
      <div className="ticket-frame grid w-full max-w-[46rem] overflow-hidden rounded-2xl motion-safe:animate-rise-in sm:grid-cols-[12rem_minmax(0,1fr)]">
        <div className="relative isolate overflow-hidden bg-gradient-to-br from-brand-500 via-brand-700 to-ink-950 px-6 py-5 text-white sm:p-7">
          <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-20 z-0 h-48 w-48 rounded-full border border-white/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-5 -top-11 z-0 h-32 w-32 rounded-full border border-white/10" />
          <div className="relative z-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.23em] text-brand-100">TicketBox · live experiences</p>
            <p className="mt-2 font-display text-3xl tracking-tight sm:mt-5 sm:text-[2.15rem]">Make room for a good night.</p>
          </div>
          {fullBleed ? (
            <TicketMascots className="relative z-10 mx-auto -mb-3 mt-2 w-full max-w-[15rem] sm:mb-0 sm:mt-4" />
          ) : null}
          {!fullBleed ? <>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-widest">{eyebrow}</p>
            <p className="mt-1 font-display text-xl leading-tight">{headline}</p>
            <p className="mt-2 text-sm">{blurb}</p>
            {highlights.length > 0 ? <ul className="mt-3 list-inside list-disc text-xs">{highlights.map((item) => <li key={item}>{item}</li>)}</ul> : null}
          </> : null}
        </div>
        <div className="auth-card ticket-perforation ticket-perforation-side min-w-0 px-6 py-5 sm:p-8">
          {children}
        </div>
      </div>
    </section>
  );
}
