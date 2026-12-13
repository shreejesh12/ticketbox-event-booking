import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Event, Movie } from '../lib/api';
import { formatDay, formatPrice } from '../lib/format';

type Item = { kind: 'movie'; data: Movie } | { kind: 'event'; data: Event };
function getName(item: Item) { return item.kind === 'movie' ? item.data.title : item.data.name; }
function getImage(item: Item) { if (item.kind === 'movie') { const local: Record<string,string> = { 'The Batman':'/movies/the-batman.jpg', 'Interstellar':'/movies/interstellar.jpg', Inception:'/movies/inception.jpg', 'Spider-Man: Across the Spider-Verse':'/movies/spider-man-across-the-spider-verse.jpg', 'The Dark Knight':'/movies/the-dark-knight.jpg', Oppenheimer:'/movies/oppenheimer.jpg', 'Top Gun: Maverick':'/movies/top-gun-maverick.jpg' }; return item.data.posterUrl || local[item.data.title] || null; } return item.data.imageUrl; }
function getLink(item: Item) { return item.kind === 'movie' ? `/movies/${item.data.id}` : `/events/${item.data.id}`; }
function getRating(item: Item) { return item.kind === 'movie' ? item.data.voteAverage.toFixed(1) : null; }
function getMeta(item: Item) {
  if (item.kind === 'movie') {
    const m = item.data;
    return `${m.originalLanguageLabel || m.originalLanguage.toUpperCase()} · ${(m.genres ?? []).slice(0, 2).join(' · ') || 'Movie'} · ${m.runtime ? `${m.runtime} min` : m.certification || 'Movie'}`;
  }
  return `${item.data.category === 'theatre' ? 'Show' : item.data.category === 'sports' ? 'Sport' : item.data.category === 'concert' ? 'Concert' : 'Event'} · ${formatDay(item.data.startsAt)}`;
}
function getLocation(item: Item) { if (item.kind === 'movie') return 'Mumbai · Book at local cinemas'; const venue = item.data.venue.trim(); return /,\s*Mumbai$/i.test(venue) ? venue : `${venue}, Mumbai`; }
function getPrice(item: Item) { return item.kind === 'movie' ? 'Tickets from ₹250' : `${formatPrice(item.data.price)} per ticket`; }
export default function TrendingCarousel({ title, items, wide = false }: { title: string; items: Item[]; wide?: boolean }) {
  const [page, setPage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(items.length / 4));
  const next = () => setPage((value) => (value + 1) % pageCount);
  const visible = items.slice(page * 4, page * 4 + 4);
  return <section className="home-carousel" aria-label={title}>
    <div className="mb-4 flex items-end justify-between gap-3"><h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2><button type="button" className="home-carousel-next" onClick={next} aria-label={`Next ${title}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button></div>
    <div className={`home-carousel-track ${wide ? 'is-wide' : ''}`}>
      {visible.map((item) => <Link key={`${item.kind}-${item.data.id}`} to={getLink(item)} className="home-trending-card">
        <div className="home-trending-art">{getImage(item) ? <img src={getImage(item) ?? ''} alt="" loading="eager" /> : <span className="home-art-fallback">{getName(item)}</span>}</div>
        <div className="home-trending-copy"><h3>{getName(item)}</h3>{getRating(item) ? <div className="home-trending-rating"><span aria-hidden="true">★</span> {getRating(item)} <span className="home-trending-kind">Movie</span></div> : null}<p className="home-trending-meta">{getMeta(item)}</p><p className="home-trending-place"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18s6-6 6-10a6 6 0 1 0-12 0c0 4 6 10 6 10Z"/><circle cx="10" cy="8" r="2"/></svg>{getLocation(item)}</p><span className="home-trending-offer">{getPrice(item)}</span></div>
      </Link>)}
    </div>
    <div className="home-carousel-controls" aria-label={`${title} pages`}><div className="home-carousel-dots">{Array.from({ length: pageCount }, (_, index) => <button key={index} type="button" className={index === page ? 'is-active' : ''} aria-label={`Show ${title} page ${index + 1}`} aria-current={index === page ? 'true' : undefined} onClick={() => setPage(index)} />)}</div></div>
  </section>;
}
