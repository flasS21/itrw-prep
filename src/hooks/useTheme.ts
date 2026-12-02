import { useState, useEffect } from 'react';

export type Theme = 'light' | 'warm-light' | 'dark' | 'warm-dark';

const STORAGE_KEY = 'dsa-theme';

const isTheme = (value: string | null): value is Theme =>
  value === 'light' ||
  value === 'warm-light' ||
  value === 'dark' ||
  value === 'warm-dark';

const isDarkTheme = (theme: Theme) => theme === 'dark' || theme === 'warm-dark';

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isTheme(stored)) return stored;
  } catch {
    // Storage may be unavailable in private or restricted browsing modes.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'warm-dark'
    : 'warm-light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const dark = isDarkTheme(theme);

    root.classList.toggle('dark', dark);
    root.classList.toggle('light', !dark);
    root.dataset.theme = theme;

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Keep the theme applied even when persistence is unavailable.
    }
  }, [theme]);

  return { theme, setTheme };
}
