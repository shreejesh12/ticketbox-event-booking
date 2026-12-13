import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, type Event } from '../lib/api';
import { useBookingGate } from '../lib/bookingGate';
import { formatDay, formatPrice, formatTime } from '../lib/format';
import SaveButton from '../components/SaveButton';

interface TheatreInfo { description: string; duration?: string; language?: string; age?: string }
const theatreInfo: Record<string, TheatreInfo> = {
    'district-haunted-hours': { description: 'A chilling evening of paranormal stories, unexplained experiences and haunted objects, hosted by Desmond Fernandes and paranormal researcher Dr. Savio Furtado.', age: 'All ages' },
  'district-raasleela': { description: 'A theatrical spiritual stand-up experience blending storytelling, devotional music and dance to explore ancient stories and modern dilemmas.', age: '5+' },
  'district-confessional': { description: 'A live poetry and storytelling night about growing up, healing and the honest things we usually keep to ourselves.', age: '18+' },
  'district-a-woman-alone': { description: 'A dark comedy about a housewife navigating a jealous husband, a nosy neighbour and her own desire for freedom.', duration: '1 hour', language: 'Hindi', age: '18+' },
  'district-main-madhubala': { description: 'A moving solo performance tracing Madhubala’s dreams, love and struggles beyond the glamour, and celebrating the woman behind the icon.', duration: '1 hour', language: 'Hindi', age: '8+' },
  'bms-magic-singh': { description: 'International magician Magic Singh brings an intimate, interactive show of illusions, mind reading and psychological mysteries to Mumbai.', duration: '1 hr 30 min', language: 'English', age: '16+' },
};

function TheatreCard({ event, onBook, featured = false }: { event: Event; onBook: (event: Event) => void; featured?: boolean }) {
  const info = theatreInfo[event.eventCode.toLowerCase()] ?? theatreInfo[event.name.toLowerCase().replace(/ /g, '-')];
  return <article className={`theatre-card${featured ? ' theatre-feature-card' : ''}`}>
    <Link to={`/events/${event.id}`} className="theatre-card-art" aria-label={`View ${event.name}`}>
      <img src={event.imageUrl || ''} alt={`Artwork for ${event.name}`} loading="lazy" />
      <span className="theatre-card-category">Theatre</span>
    </Link>
    <SaveButton item={event} type="event" className="theatre-card-heart" />
    <div className="theatre-card-copy">
      <h3 title={event.name}><Link to={`/events/${event.id}`}>{event.name}</Link></h3>
      <p className="theatre-card-date">{formatDay(event.startsAt)} · {formatTime(event.startsAt)}</p>
      <p className="theatre-card-venue" title={event.venue}>{event.venue}</p>
      {featured ? <><p className="theatre-feature-description">{info?.description}</p>{[info?.duration, info?.language, info?.age].filter(Boolean).length ? <div className="theatre-meta-chips">{[info?.duration, info?.language, info?.age].filter(Boolean).map((label) => <span key={label}>{label}</span>)}</div> : null}</> : null}
      <div className="theatre-card-footer"><span>From <strong>{formatPrice(event.price)}</strong></span><button type="button" onClick={() => onBook(event)}>Book Now <b aria-hidden="true">→</b></button></div>
    </div>
  </article>;
}

export default function TheatrePage() {
  const { requestBooking } = useBookingGate();
  const [events, setEvents] = useState<Event[]>([]);
  const [query, setQuery] = useState('');
  const [searchText, setSearchText] = useState('');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    api.listEvents(controller.signal).then(({ events: all }) => {
      if (!controller.signal.aborted) setEvents(all.filter((event) => event.category === 'theatre'));
    }).catch((caught) => { if (!controller.signal.aborted) setError(caught instanceof Error ? caught.message : 'Could not load theatre events'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  const filtered = useMemo(() => events.filter((event) => `${event.name} ${event.venue}`.toLowerCase().includes(query.trim().toLowerCase())), [events, query]);
  useEffect(() => { setIndex(0); }, [query]);
  useEffect(() => {
    if (paused || filtered.length < 2) return undefined;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % filtered.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused, filtered.length]);
  const current = filtered[index];
  const previous = filtered[(index - 1 + filtered.length) % (filtered.length || 1)];
  const next = filtered[(index + 1) % (filtered.length || 1)];
  return <div className="theatre-page">
    <div className="theatre-intro">
      <p className="theatre-eyebrow">LIVE IN MUMBAI</p>
      <h1>Theatre in <span>Mumbai</span></h1>
      <p className="theatre-subtitle">Find a story worth stepping out for.</p>
      <form className="theatre-search" onSubmit={(event) => { event.preventDefault(); setQuery(searchText); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
        <input value={searchText} onChange={(event) => { setSearchText(event.target.value); setQuery(event.target.value); }} placeholder="Search theatre events or venues" aria-label="Search theatre events or venues"/>
        <span className="theatre-city"><b aria-hidden="true">⌖</b> Mumbai</span>
        <button className="theatre-search-submit" type="submit" aria-label="Search theatre"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-6 6 6-6 6"/></svg></button>
      </form>
    </div>
    <nav className="theatre-chips" aria-label="Event categories">
      <Link to="/events">All events</Link><Link to="/shows">Music</Link><Link to="/shows">Comedy</Link><Link to="/theatre" className="is-active" aria-current="page">Theatre</Link><Link to="/movies">Movies</Link><Link to="/shows">Workshops</Link>
    </nav>
    {error ? <div role="alert" className="card">Theatre events could not be loaded. {error}</div> : null}
    {loading ? <div className="theatre-loading" aria-label="Loading theatre events"/> : current ? <section className="theatre-spotlight-section" aria-label="Featured theatre events">
      <div className="theatre-section-heading"><div><p className="theatre-eyebrow">TAKE YOUR SEAT</p><h2>On stage now</h2></div><div className="theatre-arrow-row"><button type="button" aria-label="Previous featured event" onClick={() => setIndex((index - 1 + filtered.length) % filtered.length)}>←</button><button type="button" aria-label="Next featured event" onClick={() => setIndex((index + 1) % filtered.length)}>→</button></div></div>
      <div className="theatre-spotlight-viewport" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false); }}>
        {filtered.length > 1 ? <Link to={`/events/${previous.id}`} className="theatre-peek theatre-peek-left" aria-label={`Previous: ${previous.name}`}><img src={previous.imageUrl || ''} alt=""/></Link> : null}
        <TheatreCard event={current} onBook={requestBooking} featured />
        {filtered.length > 1 ? <Link to={`/events/${next.id}`} className="theatre-peek theatre-peek-right" aria-label={`Next: ${next.name}`}><img src={next.imageUrl || ''} alt=""/></Link> : null}
      </div>
      {filtered.length > 1 ? <div className="theatre-dots" aria-label="Choose featured event">{filtered.map((event, i) => <button key={event.id} className={i === index ? 'is-active' : ''} type="button" aria-label={`Show ${event.name}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)}/>)}</div> : null}
    </section> : null}
    <section className="theatre-all-section">
      <div className="theatre-section-heading"><div><p className="theatre-eyebrow">MAKE IT A NIGHT OUT</p><h2>All theatre events</h2></div><span className="theatre-count">{loading ? 'Loading…' : `${filtered.length} ${filtered.length === 1 ? 'event' : 'events'}`}</span></div>
      {!loading && filtered.length ? <div className="theatre-event-grid">{filtered.map((event) => <TheatreCard key={event.id} event={event} onBook={requestBooking}/>)}</div> : !loading ? <p className="theatre-empty">No theatre events match that search.</p> : null}
    </section>
  </div>;
}
