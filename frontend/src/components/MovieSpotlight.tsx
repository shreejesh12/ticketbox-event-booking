import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../lib/api';

function synopsis(movie: Movie) {
  const text = movie.overview.trim();
  return text.length > 300 ? `${text.slice(0, 297).trimEnd()}…` : text;
}
export default function MovieSpotlight({ movies }: { movies: Movie[] }) {
  const picks = movies.slice(0, 5);
  const [index, setIndex] = useState(0);
  const current = picks[index];
  const previous = () => setIndex((value) => (value - 1 + picks.length) % picks.length);
  const next = () => setIndex((value) => (value + 1) % picks.length);
  useEffect(() => {
    if (picks.length < 2) return undefined;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % picks.length), 6500);
    return () => window.clearInterval(timer);
  }, [picks.length]);
  if (!current) return null;
  const language = current.originalLanguageLabel || current.originalLanguage.toUpperCase();
  const meta = [current.certification || 'UA', language, ...(current.genres ?? []).slice(0, 2), current.runtime ? `${current.runtime} min` : ''].filter(Boolean).join(' · ');
  return (
    <section className="movie-split-showcase" aria-label="Featured movie">
      <div className="movie-split-backdrop" style={{ backgroundImage: `url(${current.backdropUrl || current.posterUrl || ''})` }} />
      <button type="button" onClick={previous} className="movie-split-arrow is-left" aria-label="Previous movie">‹</button>
      <div className="movie-split-content">
        <div className="movie-split-copy">
          <p className="eyebrow text-brand-600 dark:text-brand-300">NOW SHOWING</p>
          <h2>{current.title}</h2>
          <p className="movie-split-meta">{meta}</p>
          <p className="movie-split-synopsis">{synopsis(current)}</p>
          <Link to={`/movies/${current.id}`} className="movie-split-book">Book now</Link>
        </div>
        <div className="movie-split-poster-wrap"><img src={current.posterUrl || current.backdropUrl || ''} alt={`Poster for ${current.title}`} className="movie-split-poster" /></div>
      </div>
      <button type="button" onClick={next} className="movie-split-arrow is-right" aria-label="Next movie">›</button>
      <div className="movie-split-dots" aria-label="Featured movies">{picks.map((movie, i) => <button key={movie.id} type="button" className={i === index ? 'is-active' : ''} aria-label={`Show ${movie.title}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} />)}</div>
    </section>
  );
}
