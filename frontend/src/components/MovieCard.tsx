import { Link } from 'react-router-dom';
import type { Movie } from '../lib/api';
import SaveButton from './SaveButton';

export default function MovieCard({ movie, hype, hypeLine, language, certification }: { movie: Movie; hype?: string; hypeLine?: string; language: string; certification: string }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-listing-card group block overflow-hidden rounded-2xl border border-ink-200 bg-ink-900 text-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift dark:border-ink-700">
      <div className="movie-listing-poster relative overflow-hidden bg-black">
        {movie.posterUrl ? <img src={movie.posterUrl} alt={`Poster for ${movie.title}`} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]" /> : <div className="grid h-full place-items-center px-6 text-center"><span className="font-display text-2xl">{movie.title}</span></div>}
      </div>
      <div className="p-3.5 sm:p-4">
        <div className="flex min-h-12 items-start justify-between gap-2">
          <h3 className="line-clamp-2 pt-1 font-sans text-sm font-bold leading-snug sm:text-base">{movie.title}</h3>
          <SaveButton item={movie} type="movie" className="movie-card-action" />
        </div>
        <p className="mt-1 text-xs text-ink-300">{certification} | {language}</p>
        <p className="mt-3 text-xs font-semibold text-brand-400">{hypeLine ?? `${hype ?? ''} are hyped!`}</p>
      </div>
    </Link>
  );
}
