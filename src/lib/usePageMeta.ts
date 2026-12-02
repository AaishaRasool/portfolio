import { useEffect } from 'react';

/**
 * Keeps the document title and meta description in step with the current
 * route — a small thing, but it makes shared links behave properly.
 */
export function usePageMeta(title: string, description?: string): void {
  useEffect(() => {
    document.title = title;
    if (!description) return;
    const tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute('content', description);
  }, [title, description]);
}
