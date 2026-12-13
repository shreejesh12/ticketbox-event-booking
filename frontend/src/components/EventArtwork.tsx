<<<<<<< HEAD
=======
import { categoryPhotoUrl } from '../lib/categoryPhotos';
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

interface EventArtworkProps {
  category: string;
  title?: string;
  className?: string;
  showDetails?: boolean;
<<<<<<< HEAD
  showListingLabel?: boolean;
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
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

<<<<<<< HEAD
export default function EventArtwork({ category, title, className = '', showDetails = true, showListingLabel = true, imageUrl }: EventArtworkProps) {
  const art = artwork[category.toLowerCase()] ?? artwork.other;

=======
export default function EventArtwork({ category, title, className = '', showDetails = true, imageUrl }: EventArtworkProps) {
  const art = artwork[category.toLowerCase()] ?? artwork.other;
  const photoUrl = imageUrl || categoryPhotoUrl(category);
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

  return (
    <div
      role="img"
      aria-label={imageUrl ? `${art.label} listing photo${title ? ` for ${title}` : ''}` : `${art.label} category photo`}
      aria-hidden={!showDetails}
<<<<<<< HEAD
      className={`event-artwork relative isolate overflow-hidden bg-ink-900 text-white ${className}`}
    >
      {imageUrl ? <img src={imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer" /> : <div aria-hidden="true" className={`event-art-fallback event-art-fallback-${category.toLowerCase()}`}><span className="event-art-fallback-orb"/><span className="event-art-fallback-line"/><span className="event-art-fallback-glyph">{art.label.slice(0,1)}</span></div>}
      {showDetails ? <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" /> : null}
      {!showDetails ? <div aria-hidden="true" className="absolute -right-14 -top-24 h-64 w-64 rounded-full border border-white/15" /> : null}
      {!showDetails ? <div aria-hidden="true" className="absolute -right-2 -top-12 h-40 w-40 rounded-full border border-white/15" /> : null}
=======
      className={`event-artwork relative isolate overflow-hidden bg-brand-900 text-white ${className}`}
    >
      <img src={photoUrl} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-900/20 to-ink-900/10" />
      <div aria-hidden="true" className="absolute -right-14 -top-24 h-64 w-64 rounded-full border border-white/15" />
      <div aria-hidden="true" className="absolute -right-2 -top-12 h-40 w-40 rounded-full border border-white/15" />
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

      {showDetails ? (
        <>
          <div className="absolute left-5 top-5">
            <span className="rounded-full border border-white/20 bg-ink-950/35 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-white/90 backdrop-blur">
              {art.kicker}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
            <div className="min-w-0">
<<<<<<< HEAD
              {imageUrl ? (showListingLabel ? <p className="eyebrow text-white/65">LISTING PHOTO</p> : null) : <p className="eyebrow text-white/65">TICKETBOX PICK</p>}
=======
              <p className="eyebrow text-white/65">{imageUrl ? 'LISTING PHOTO' : 'CATEGORY PHOTO'}</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
              <p className="mt-1 truncate font-display text-xl leading-tight tracking-tight sm:text-2xl">
                {title || art.title}
              </p>
            </div>
            {!imageUrl ? (
              <span className="hidden shrink-0 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] tracking-wider text-white/75 sm:inline-flex">
<<<<<<< HEAD
                EVENT PICK
=======
                UNSPLASH PHOTO
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
              </span>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
