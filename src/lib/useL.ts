import { useTranslation } from 'react-i18next';
import type { L } from '../data/types';
import type { Lang } from '../i18n';

/** Returns a helper that picks the current language from a { uz, ru, en } object. */
export function useL(): (l: L) => string {
  const { i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage ?? 'uz') as Lang;
  return (l) => l[lang] ?? l.en;
}

export function useTArray<T = string>() {
  const { t } = useTranslation();
  return (key: string): T[] => t(key, { returnObjects: true }) as unknown as T[];
}
