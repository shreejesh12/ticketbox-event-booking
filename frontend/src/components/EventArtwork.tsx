import { categoryPhotoUrl } from '../lib/categoryPhotos';

interface EventArtworkProps {
  category: string;
  title?: string;
  className?: string;
  showDetails?: boolean;
  imageUrl?: string | null;
}

const artwork: Record<string, { label: string; kicker: string; title: string }> = {
  concert: { label: 'Concert', kicker: 'LIVE MUSIC', title: 'Find your rhythm' },
  sports: { label: 'Sports', kicker: 'GAME DAY', title: 'Feel the moment' },
  theatre: { label: 'Theatre', kicker: 'ON STAGE', title: 'Take your seat' },
  movie: { label: 'Movie', kicker: 'ON THE BIG SCREEN', title: 'Find your next story' },
  conference: { label: 'Conference', kicker: 'IDEAS LIVE HERE', title: 'Meet what is next' },
  other: { label: 'Event', kicker: 'MAKE A DAY OF IT', title: 'Something to remember' },
};

export default function EventArtwork({ category, title, className = '', showDetails = true, imageUrl }: EventArtworkProps) {
  const art = artwork[category.toLowerCase()] ?? artwork.other;
  const photoUrl = imageUrl || categoryPhotoUrl(category);

  return (
    <div
      role="img"
      aria-label={imageUrl ? `${art.label} listing photo${title ? ` for ${title}` : ''}` : `${art.label} category photo`}
      aria-hidden={!showDetails}
      className={`event-artwork relative isolate overflow-hidden bg-brand-900 text-white ${className}`}
    >
      <img src={photoUrl} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-900/20 to-ink-900/10" />
      <div aria-hidden="true" className="absolute -right-14 -top-24 h-64 w-64 rounded-full border border-white/15" />
      <div aria-hidden="true" className="absolute -right-2 -top-12 h-40 w-40 rounded-full border border-white/15" />

      {showDetails ? (
        <>
          <div className="absolute left-5 top-5">
            <span className="rounded-full border border-white/20 bg-ink-950/35 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-white/90 backdrop-blur">
              {art.kicker}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
            <div className="min-w-0">
              <p className="eyebrow text-white/65">{imageUrl ? 'LISTING PHOTO' : 'CATEGORY PHOTO'}</p>
              <p className="mt-1 truncate font-display text-xl leading-tight tracking-tight sm:text-2xl">
                {title || art.title}
              </p>
            </div>
            {!imageUrl ? (
              <span className="hidden shrink-0 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] tracking-wider text-white/75 sm:inline-flex">
                UNSPLASH PHOTO
              </span>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
