import { describe, expect, it } from 'vitest';
import { pageFromHash, pageHref } from './pageRoute';

describe('page routing', () => {
  it('maps the empty hash and root path to the landing page', () => {
    expect(pageFromHash('')).toBe('home');
    expect(pageFromHash('#')).toBe('home');
    expect(pageFromHash('#/')).toBe('home');
  });

  it('maps assessment and assumptions hashes', () => {
    expect(pageFromHash('#/assessment')).toBe('assessment');
    expect(pageFromHash('#/assumptions')).toBe('assumptions');
    expect(pageFromHash('#assessment')).toBe('assessment');
    expect(pageFromHash('#/assumptions/')).toBe('assumptions');
  });

  it('falls back to the landing page for unknown or section hashes', () => {
    expect(pageFromHash('#/unknown')).toBe('home');
    expect(pageFromHash('#main')).toBe('home');
  });

  it('returns canonical hrefs', () => {
    expect(pageHref('home')).toBe('#/');
    expect(pageHref('assessment')).toBe('#/assessment');
    expect(pageHref('assumptions')).toBe('#/assumptions');
  });
});
