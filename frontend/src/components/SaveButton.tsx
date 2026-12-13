import type { Event, Movie } from '../lib/api';
import { useIsSaved, toggleSaved } from '../lib/savedItems';

export default function SaveButton({ item, type, className = '' }: { item: Movie | Event; type: 'movie' | 'event'; className?: string }) {
  const saved = useIsSaved(type, item.id);
  const label = 'title' in item ? item.title : item.name;
  return (
    <button
      type="button"
      aria-label={saved ? `Remove ${label} from Saved` : `Save ${label}`}
      aria-pressed={saved}
      title={saved ? 'Remove from Saved' : 'Save'}
      onClick={(click) => { click.preventDefault(); click.stopPropagation(); toggleSaved(item, type); }}
      className={`save-heart ${saved ? 'is-saved' : ''} ${className}`}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8"><path d="M10 17s-6.5-3.9-6.5-9A3.5 3.5 0 0 1 10 6a3.5 3.5 0 0 1 6.5 2c0 5.1-6.5 9-6.5 9Z" /></svg>
    </button>
  );
}
