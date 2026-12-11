export type Page = 'home' | 'assessment' | 'assumptions';

const PAGE_HREFS: Record<Page, string> = {
  home: '#/',
  assessment: '#/assessment',
  assumptions: '#/assumptions',
};

export function pageHref(page: Page): string {
  return PAGE_HREFS[page];
}

export function pageFromHash(hash: string): Page {
  const normalized = hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase();
  if (normalized === 'assessment') return 'assessment';
  if (normalized === 'assumptions') return 'assumptions';
  return 'home';
}
