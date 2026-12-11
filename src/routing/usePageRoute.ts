import { useCallback, useEffect, useState } from 'react';
import { pageFromHash, pageHref, type Page } from './pageRoute';

export function usePageRoute() {
  const [page, setPage] = useState<Page>(() => pageFromHash(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => setPage(pageFromHash(window.location.hash));
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((next: Page) => {
    const href = pageHref(next);
    if (window.location.hash !== href) {
      window.location.hash = href;
      return;
    }
    setPage(next);
  }, []);

  return { page, navigate };
}
