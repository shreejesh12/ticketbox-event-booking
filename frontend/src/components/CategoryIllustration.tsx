<<<<<<< HEAD
=======
import { categoryPhotoUrl } from '../lib/categoryPhotos';
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

export type ExploreCategoryId =
  | 'music'
  | 'nightlife'
  | 'sports'
  | 'performances'
  | 'fests'
  | 'food'
  | 'social'
  | 'screenings'
  | 'movies'
  | 'fitness'
  | 'conferences';

const backgrounds: Record<ExploreCategoryId, string> = {
  music: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  nightlife: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  sports: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  performances: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  fests: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  food: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  social: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  screenings: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  movies: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  fitness: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
  conferences: 'from-ink-50 to-brand-100 dark:from-ink-800 dark:to-ink-900',
};

export function categoryBackground(category: ExploreCategoryId): string {
  return backgrounds[category];
}

export default function CategoryIllustration({ category }: { category: ExploreCategoryId }) {
  return (
    <div
      role="img"
      aria-label={`${category} category photo`}
      className="relative h-full w-full overflow-hidden rounded-xl bg-ink-800"
    >
<<<<<<< HEAD
      <div aria-hidden="true" className={`category-art-fallback category-art-${category}`}><span/><span/><span/></div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-black/10" />
=======
      <img src={categoryPhotoUrl(category, 500)} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-brand-900/10" />
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
    </div>
  );
}
