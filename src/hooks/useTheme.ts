import { useCallback, useEffect, useState } from 'react';

export function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.localStorage.getItem('daham-theme') !== 'light';
    } catch {
      return true;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('daham-theme', isDark ? 'dark' : 'light');
    } catch {
      /* Theme still works when storage is unavailable. */
    }
  }, [isDark]);
  const toggleTheme = useCallback(() => setIsDark((current) => !current), []);
  return { isDark, toggleTheme };
}
