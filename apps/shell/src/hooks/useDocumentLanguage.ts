import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/** Keeps the page language, title and description in step with the chosen language. */
export function useDocumentLanguage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.title = t('meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  }, [t, i18n.language]);
}
