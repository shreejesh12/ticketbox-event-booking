import { Link } from 'react-router-dom';
import EventArtwork from '../components/EventArtwork';
import LiveVideoBackdrop from '../components/LiveVideoBackdrop';
import TicketMascots from '../components/TicketMascots';
import { CATEGORY_OPTIONS, categoryStyle } from '../lib/categories';

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative isolate flex min-h-[calc(100svh-4.25rem)] items-center overflow-hidden bg-ink-950 text-white">
        <LiveVideoBackdrop className="z-0" />
        <div aria-hidden="true" className="stage-glow pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="stage-beam absolute -top-32 left-[18%] h-[42rem] w-40 bg-gradient-to-b from-brand-300/20 to-transparent [clip-path:polygon(35%_0,65%_0,100%_100%,0_100%)]" />
          <div className="stage-beam absolute -top-40 right-[20%] h-[46rem] w-52 bg-gradient-to-b from-[#d58d58]/20 to-transparent [clip-path:polygon(35%_0,65%_0,100%_100%,0_100%)] [animation-delay:-3s]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,transparent_12%,rgba(10,13,10,.72)_90%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-2 px-5 pb-12 pt-10 sm:px-8 md:grid-cols-[1fr_1.05fr] md:gap-0 md:px-12 md:py-12">
          <div className="relative z-10 max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-300/25 bg-brand-300/[0.08] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-brand-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-300" />
              THE NIGHT IS YOURS
            </p>
            <h1 className="mt-6 font-display text-[3.4rem] leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]">
              Your next
              <br />
              <span className="text-brand-300">great story</span>
              <br />
              starts here.
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-ink-200 sm:text-base">
              Big shows, game days, and nights that turn into stories. Find something worth going out for — no sign-in needed to look around.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/events" className="btn-primary px-6 py-3.5 text-sm">
                Check events
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
                  <path d="M2.5 8h11M9.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <span className="text-xs text-ink-300">Browse first. Book when you’re ready.</span>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-5 text-xs text-ink-300">
              <span><strong className="font-display text-lg text-brand-200">01</strong><span className="ml-2">Explore freely</span></span>
              <span><strong className="font-display text-lg text-brand-200">02</strong><span className="ml-2">Find your moment</span></span>
              <span><strong className="font-display text-lg text-brand-200">03</strong><span className="ml-2">Book your seat</span></span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[42rem] lg:ml-auto">
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-300/10 blur-3xl" />
            <TicketMascots className="relative z-10 w-full drop-shadow-[0_24px_40px_rgba(0,0,0,.28)]" />
            <div className="relative z-10 mx-auto -mt-2 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[10px] font-mono tracking-[0.16em] text-ink-200 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
              GOOD TIMES, RIGHT THIS WAY
            </div>
          </div>
        </div>
        <a href="#discover" aria-label="Scroll to discover event categories" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-ink-300 transition hover:text-white sm:block">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          href="https://commons.wikimedia.org/wiki/File:Traditional_Music_in_the_Plaza_San_Francisco,_Quito.webm"
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-5 left-5 z-20 font-mono text-[9px] tracking-wide text-white/55 transition hover:text-white"
        >
          Footage: Angela Drake · CC BY 3.0
        </a>
      </section>

      <section id="discover" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow font-mono text-brand-600 dark:text-brand-300">Pick your kind of night</p>
            <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">There’s a moment for everyone.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-ink-500 dark:text-ink-300">
              Find a live show, cheer from the stands, or discover something completely new.
            </p>
          </div>
          <Link to="/events" className="btn-outline self-start sm:self-auto">
            Browse all events
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_OPTIONS.map((category) => {
            const label = categoryStyle(category).label;
            return (
              <Link
                key={category}
                to="/events"
                className="group overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-ink-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-lift dark:bg-ink-800 dark:ring-ink-700/70"
              >
                <EventArtwork category={category} title={label} className="aspect-[16/8] w-full transition duration-500 group-hover:scale-[1.02]" />
                <div className="flex items-center justify-between px-4 py-3.5">
                  <span className="font-display text-lg">{label}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-brand-800 transition-transform group-hover:translate-x-1 dark:bg-brand-500/15 dark:text-brand-200" aria-hidden="true">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="how-it-works" className="border-t border-ink-200/70 bg-ink-100/60 dark:border-white/[0.06] dark:bg-ink-950/50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6 sm:py-12 lg:px-8">
          {[
            ['Look around', 'See dates, venues, and prices before you create an account.'],
            ['Pick your event', 'Compare what is coming up and choose the experience that fits.'],
            ['Save your seat', 'Sign in only when you are ready to complete a booking.'],
          ].map(([title, description], index) => (
            <div key={title} className="flex gap-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500/10 font-mono text-xs font-semibold text-brand-700 dark:text-brand-200">{`0${index + 1}`}</span>
              <div>
                <h3 className="font-display text-lg">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-ink-500 dark:text-ink-300">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
