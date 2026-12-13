import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }

<<<<<<< HEAD
  return 'light';
=======
  return 'dark';
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
}

export function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

<<<<<<< HEAD
export function useTheme(): { theme: Theme; toggleTheme: () => void; setTheme: (theme: Theme) => void } {
=======
export function useTheme(): { theme: Theme; toggleTheme: () => void } {
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    applyTheme(theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

<<<<<<< HEAD
  const setThemeChoice = useCallback((next: Theme) => setTheme(next), []);

=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

<<<<<<< HEAD
  return { theme, toggleTheme, setTheme: setThemeChoice };
=======
  return { theme, toggleTheme };
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
}
