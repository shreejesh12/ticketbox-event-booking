export interface CategoryStyle {
  label: string;
  badge: string;
  dot: string;
}

const labels: Record<string, string> = {
<<<<<<< HEAD
  concert: 'Concert', conference: 'Conference', sports: 'Sports', theatre: 'Theatre', movie: 'Movie', other: 'Comedy & Other',
};

const styles: Record<string, Pick<CategoryStyle, 'badge' | 'dot'>> = {
  concert: { badge: 'bg-brand-500/10 text-brand-700 ring-brand-500/25 dark:text-brand-300', dot: 'bg-brand-500' },
  conference: { badge: 'bg-brand-500/10 text-brand-700 ring-brand-500/25 dark:text-brand-300', dot: 'bg-brand-500' },
  sports: { badge: 'bg-brand-500/10 text-brand-700 ring-brand-500/25 dark:text-brand-300', dot: 'bg-brand-500' },
  theatre: { badge: 'bg-brand-500/10 text-brand-700 ring-brand-500/25 dark:text-brand-300', dot: 'bg-brand-500' },
  movie: { badge: 'bg-brand-500/10 text-brand-700 ring-brand-500/25 dark:text-brand-300', dot: 'bg-brand-500' },
  other: { badge: 'bg-ink-100 text-ink-700 ring-ink-300 dark:bg-ink-800 dark:text-ink-200 dark:ring-ink-700', dot: 'bg-ink-400' },
=======
  concert: 'Concert', conference: 'Conference', sports: 'Sports', theatre: 'Theatre', movie: 'Movie', other: 'Other',
};

const styles: Record<string, Pick<CategoryStyle, 'badge' | 'dot'>> = {
  concert: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  conference: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  sports: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  theatre: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  movie: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  other: { badge: 'bg-ink-100 text-ink-600 ring-ink-200 dark:bg-ink-800 dark:text-ink-200 dark:ring-ink-600', dot: 'bg-ink-400' },
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
};

export const CATEGORY_OPTIONS = ['concert', 'conference', 'sports', 'theatre', 'movie', 'other'] as const;

export function categoryStyle(category: string): CategoryStyle {
  const key = category.toLowerCase();
  return {
    label: labels[key] ?? 'Other',
    ...(styles[key] ?? styles.other),
  };
}
