import { useCallback, useEffect, useState } from 'react';
import type { Locale } from '../data/profile';

const STORAGE_KEY = 'tb-locale';

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    return localStorage.getItem(STORAGE_KEY) === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

export function useLocale() {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }, [locale]);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'en' ? 'vi' : 'en'));
  }, []);

  return { locale, toggleLocale };
}
