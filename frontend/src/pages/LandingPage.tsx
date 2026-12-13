import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { api, type Event, type Movie } from '../lib/api';
import TrendingCarousel from '../components/TrendingCarousel';
import SaveButton from '../components/SaveButton';
import { formatDay, formatPrice, formatTime } from '../lib/format';

const categories = [
  { label: 'Music', category: 'concert', icon: <><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></> },
  { label: 'Comedy', category: 'other', icon: <><path d="M5 7c4-3 10-3 14 0v8c-4 4-10 4-14 0V7Z"/><path d="M9 11h.01M15 11h.01m-6 2c1 3 5 3 6 0"/></> },
  { label: 'Theatre', category: 'theatre', icon: <><path d="M4 5c4 0 5 2 8 2s4-2 8-2v12c-4 0-5-2-8-2s-4 2-8 2V5Z"/><path d="M9 9c1-1 2-1 3 0m2 0c1-1 2-1 3 0m-8 4c1 1 2 1 3 0m2 0c1 1 2 1 3 0"/></> },
  { label: 'Movies', category: 'movie', icon: <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 4v4m8-4v4M4 10h16m-9 3v4l4-2-4-2Z"/></> },
  { label: 'Workshops', category: 'other', icon: <><path d="M4 5h16v14H4zM8 9h8m-8 4h5"/><circle cx="17" cy="15" r="2"/></> },
  { label: 'More', category: 'all', icon: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></> },
];

export default function LandingPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [activeCategory, setActiveCategory] = useState('concert');
  const [query, setQuery] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    void Promise.all([api.listEvents(controller.signal), api.listMovies(controller.signal)])
      .then(([eventResponse, movieResponse]) => {
        if (!controller.signal.aborted) { setEvents(eventResponse.events); setMovies(movieResponse.movies); }
      }).catch(() => undefined);
    return () => controller.abort();
  }, []);
  const heroEvent = events.find((event) => event.imageUrl && event.category === 'concert') ?? events.find((event) => event.imageUrl) ?? events[0];
  const eventPicks = events.filter((event) => event.imageUrl).slice(0, 12);
  const trendingEvents = useMemo(() => eventPicks.filter((event) => {
    const selected = categories.find((item) => item.label === activeCategory);
    const categoryMatch = !selected || selected.category === 'all' || event.category === selected.category;
    const textMatch = !query.trim() || `${event.name} ${event.venue} ${event.category}`.toLowerCase().includes(query.trim().toLowerCase());
    return categoryMatch && textMatch;
  }).slice(0, 3), [eventPicks, activeCategory, query]);
  const venuePickIds = new Set(eventPicks.slice(0, 4).map((event) => event.id));
  const moreShows = events.filter((event) => event.imageUrl && !venuePickIds.has(event.id) && (event.category === 'theatre' || event.category === 'other')).slice(0, 8);
  const trending = [...movies.map((data) => ({ kind: 'movie' as const, data })), ...events.filter((event) => event.imageUrl).map((data) => ({ kind: 'event' as const, data }))];
  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => { event.preventDefault(); setActiveCategory('More'); document.getElementById('trending-events')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return (
    <div className="home-page">
      <section className="home-hero relative isolate overflow-hidden">
        <div className="home-hero-glow" aria-hidden="true"/><div className="home-hero-shade" aria-hidden="true"/>
        <div className="home-hero-inner mx-auto grid max-w-screen-2xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-8 lg:px-12 lg:py-14">
          <div className="home-hero-copy">
            <div className="home-live-pill"><i/>Live in Mumbai</div>
            <h1>Your next<br/><span>great night out.</span><svg className="home-scribble" viewBox="0 0 300 20" aria-hidden="true"><path d="M3 13c55-12 106 7 154-1 40-7 84-10 140-3"/></svg></h1>
            <p className="home-hero-subline">Find your people, your plans, and the moments worth remembering.</p>
            <form className="home-search-box" onSubmit={handleSearch}>
              <svg className="home-search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
              <input aria-label="Search events, artists, venues" placeholder="Search events, artists, venues..." value={query} onChange={(event) => setQuery(event.target.value)}/>
              <span className="home-search-divider"/>
              <button className="home-location-button" type="button" aria-label="Location: Mumbai"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><span>Mumbai</span><b>⌄</b></button>
              <button className="home-search-submit" type="submit" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-6 6 6-6 6"/></svg></button>
            </form>
            <div className="home-category-picker" aria-label="Browse by category">{categories.map((item) => <button type="button" key={item.label} className={activeCategory === item.label || (item.label === 'Music' && activeCategory === 'concert') ? 'is-active' : ''} onClick={() => setActiveCategory(item.label)}><svg viewBox="0 0 24 24" aria-hidden="true">{item.icon}</svg><span>{item.label}</span></button>)}</div>
          </div>
          <div className="home-hero-artwork-wrap" aria-label={heroEvent?.name ?? 'Featured event'}>
            <div className="home-art-back-card"/><div className="home-art-frame"/>
            <svg className="home-art-crown" viewBox="0 0 72 50" aria-hidden="true"><path d="m7 37 5-25 16 15L36 5l9 22 16-15 4 25H7Zm4 7h50"/></svg>
            <svg className="home-art-spark home-art-spark-one" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2v10M20 28v10M2 20h10m16 0h10M7 7l7 7m12 12 7 7m0-26-7 7m-12 12-7 7"/></svg>
            <svg className="home-art-spark home-art-spark-two" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3v9m0 16v9M3 20h9m16 0h9"/></svg>
            {heroEvent?.imageUrl ? <img className="home-hero-feature-art" src={heroEvent.imageUrl} alt={`Artwork for ${heroEvent.name}`}/> : <div className="home-hero-feature-fallback">TicketBox</div>}
            <div className="home-art-dots" aria-label="Featured events"><i className="active"/><i/><i/><i/></div>
          </div>
        </div>
      </section>

      <section id="trending-events" className="home-event-discovery mx-auto max-w-screen-2xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="home-section-title-row"><div><h2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c4.4 0 7-3.3 7-7.4 0-2.5-1.1-4.8-3.5-6.6.1 2.1-.5 3.1-1.3 3.6C14 7.6 12.8 4.4 8.7 2 9 5.1 7.6 7 5.7 9.3 3.7 11.7 3 13.2 3 15.4 3 19.3 6.4 22 12 22Z"/><path d="M12 19c2 0 3-1.5 3-3.1 0-1.3-.7-2.4-1.9-3.4-.1 1.2-.7 1.9-1.5 2.1-.2-1.4-1-2.1-2-2.8-.2 1.4-1.1 2.2-1.1 4 0 1.8 1.3 3.2 3.5 3.2Z"/></svg>Trending Events in Mumbai</h2><p>Find the next thing worth getting out for.</p></div><Link to="/events" className="home-view-all-link">View All <span>→</span></Link></div>
        <div className="home-featured-event-grid">{trendingEvents.map((event) => <article className="home-featured-event-card" key={event.id}><Link className="home-featured-art-link" to={`/events/${event.id}`}><img src={event.imageUrl ?? ''} alt=""/><span className="home-featured-date"><b>{formatDay(event.startsAt).split(' ')[0]}</b><small>{new Date(event.startsAt).toLocaleDateString('en-IN',{month:'short',timeZone:'Asia/Kolkata'}).toUpperCase()}</small></span></Link><div className="home-featured-event-copy"><span className="home-featured-category">{event.category}</span><SaveButton item={event} type="event" className="home-featured-heart"/><h3>{event.name}</h3><p className="home-featured-detail"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>{formatDay(event.startsAt)} · {formatTime(event.startsAt)}</p><p className="home-featured-detail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>{event.venue}</p><div className="home-featured-card-footer"><span>From <strong>{formatPrice(event.price)}</strong></span><Link to={`/events/${event.id}`}>Book Now <b>→</b></Link></div></div></article>)}</div>
        {!trendingEvents.length ? <p className="home-empty-events">No matching events right now. Try another category or search.</p> : null}
      </section>

      {trending.length ? <section className="home-secondary-row mx-auto max-w-screen-2xl px-4 pb-10 sm:px-6 lg:px-8"><TrendingCarousel title="Now trending" items={trending}/></section> : null}
      {moreShows.length ? <section className="home-secondary-row mx-auto max-w-screen-2xl px-4 pb-14 sm:px-6 lg:px-8"><TrendingCarousel title="More shows & events" items={moreShows.map((data) => ({kind:'event' as const,data}))}/></section> : null}
      <section className="home-how-it-works border-t border-ink-200/70 bg-ink-100/60 dark:border-white/[0.06] dark:bg-ink-950/50"><div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6 sm:py-12 lg:px-8">{[['Look around','See dates, venues, and prices before you create an account.'],['Pick your event','Compare what is coming up and choose the experience that fits.'],['Save your seat','Sign in only when you are ready to complete a booking.']].map(([title,description],index)=><div key={title} className="flex gap-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink-200 font-mono text-xs font-semibold text-ink-800 dark:text-ink-200">{`0${index+1}`}</span><div><h3 className="font-display text-lg">{title}</h3><p className="mt-1 text-sm leading-6 text-ink-500 dark:text-ink-300">{description}</p></div></div>)}</div></section>
    </div>
  );
}
