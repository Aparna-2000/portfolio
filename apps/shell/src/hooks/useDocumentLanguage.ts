import { useEffect } from 'react';
import { useText } from '@portfolio/i18n/useText';

/** Keeps the page language, title and description in step with the chosen language. */
export function useDocumentLanguage() {
  const text = useText();

  useEffect(() => {
    document.documentElement.lang = text.LANGUAGE;
    document.title = text.PAGE_TITLE;
    document.querySelector('meta[name="description"]')?.setAttribute('content', text.PAGE_DESCRIPTION);
  }, [text.LANGUAGE, text.PAGE_TITLE, text.PAGE_DESCRIPTION]);
}
