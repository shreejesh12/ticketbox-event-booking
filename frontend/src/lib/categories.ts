export interface CategoryStyle {
  label: string;
  badge: string;
  dot: string;
}

const labels: Record<string, string> = {
  concert: 'Concert', conference: 'Conference', sports: 'Sports', theatre: 'Theatre', movie: 'Movie', other: 'Other',
};

const styles: Record<string, Pick<CategoryStyle, 'badge' | 'dot'>> = {
  concert: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  conference: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  sports: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  theatre: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  movie: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  other: { badge: 'bg-ink-100 text-ink-600 ring-ink-200 dark:bg-ink-800 dark:text-ink-200 dark:ring-ink-600', dot: 'bg-ink-400' },
};

export const CATEGORY_OPTIONS = ['concert', 'conference', 'sports', 'theatre', 'movie', 'other'] as const;

export function categoryStyle(category: string): CategoryStyle {
  const key = category.toLowerCase();
  return {
    label: labels[key] ?? 'Other',
    ...(styles[key] ?? styles.other),
  };
}
