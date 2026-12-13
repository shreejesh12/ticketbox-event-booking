const SEATED_CATEGORIES = new Set(['movie', 'concert', 'theatre']);

export function usesSeatSelection(category: string): boolean {
  return SEATED_CATEGORIES.has(category.toLowerCase());
}
