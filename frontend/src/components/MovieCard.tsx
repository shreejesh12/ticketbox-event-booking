import { Link } from 'react-router-dom';
import type { Movie } from '../lib/api';

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <article className="ticket-frame group overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link to={`/movies/${movie.id}`} className="block overflow-hidden bg-ink-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand-500">
        {movie.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={`Poster for ${movie.title}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="aspect-[2/3] w-full object-cover transition duration-500 group-hover:scale-[1.025]"
          />
        ) : (
          <div className="grid aspect-[2/3] place-items-center bg-gradient-to-br from-brand-100 via-ink-50 to-brand-200 px-6 text-center">
            <span className="font-display text-2xl text-ink-700">{movie.title}</span>
          </div>
        )}
      </Link>
      <div className="p-4 sm:p-5">
        <h3 className="line-clamp-2 font-sans text-lg font-semibold leading-tight">
          <Link to={`/movies/${movie.id}`} className="hover:text-brand-700">{movie.title}</Link>
        </h3>
        <p className="mt-2 text-xs text-ink-500">
          {movie.releaseDate ? new Date(`${movie.releaseDate}T00:00:00`).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : 'Release date TBA'}
          {movie.voteAverage > 0 ? ` · TMDb ${movie.voteAverage.toFixed(1)}/10` : ''}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-5 text-ink-500">{movie.overview || 'Synopsis not available.'}</p>
        <Link to={`/movies/${movie.id}`} className="btn-outline mt-4 w-full">Movie details</Link>
      </div>
    </article>
  );
}
