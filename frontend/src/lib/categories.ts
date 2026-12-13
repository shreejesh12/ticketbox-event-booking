export interface CategoryStyle {
  label: string;
  badge: string;
  dot: string;
}

const labels: Record<string, string> = {
  concert: 'Concert', conference: 'Conference', sports: 'Sports', theatre: 'Theatre', other: 'Other',
};

const styles: Record<string, Pick<CategoryStyle, 'badge' | 'dot'>> = {
  concert: { badge: 'bg-fuchsia-500/10 text-fuchsia-700 ring-fuchsia-500/20 dark:text-fuchsia-300', dot: 'bg-fuchsia-400' },
  conference: { badge: 'bg-brand-500/10 text-brand-800 ring-brand-500/20 dark:text-brand-200', dot: 'bg-brand-400' },
  sports: { badge: 'bg-lime-500/10 text-lime-800 ring-lime-500/20 dark:text-lime-300', dot: 'bg-lime-400' },
  theatre: { badge: 'bg-rose-500/10 text-rose-700 ring-rose-500/20 dark:text-rose-300', dot: 'bg-rose-400' },
  other: { badge: 'bg-ink-100 text-ink-600 ring-ink-200 dark:bg-ink-800 dark:text-ink-200 dark:ring-ink-600', dot: 'bg-ink-400' },
};

export const CATEGORY_OPTIONS = ['concert', 'conference', 'sports', 'theatre', 'other'] as const;

export function categoryStyle(category: string): CategoryStyle {
  const key = category.toLowerCase();
  return {
    label: labels[key] ?? 'Other',
    ...(styles[key] ?? styles.other),
  };
}
