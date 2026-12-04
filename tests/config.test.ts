import { describe, it, expect } from 'vitest';
import config from '../next.config';

describe('next.config', () => {
  it('lets browsers cache font files instead of re-checking them on every page', async () => {
    const rules = await config.headers!();
    const fonts = rules.find(r => r.source === '/fonts/:path*');
    expect(fonts?.headers).toContainEqual({ key: 'Cache-Control', value: expect.stringMatching(/max-age=604800/) });
  });
});

describe('next.config redirects', () => {
  it('sends the retired Stories URLs to Fieldnotes, permanently', async () => {
    const rules = await config.redirects!();
    expect(rules).toContainEqual({ source: '/stories', destination: '/fieldnotes', permanent: true });
    expect(rules).toContainEqual({ source: '/stories/:slug*', destination: '/fieldnotes', permanent: true });
    expect(rules).toContainEqual({ source: '/explore', destination: '/', permanent: true });
    expect(rules).toContainEqual({ source: '/fieldnotes/archive', destination: '/fieldnotes', permanent: true });
  });
});
