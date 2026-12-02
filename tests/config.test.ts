import { describe, it, expect } from 'vitest';
import config from '../next.config';

describe('next.config', () => {
  it('lets browsers cache font files instead of re-checking them on every page', async () => {
    const rules = await config.headers!();
    const fonts = rules.find(r => r.source === '/fonts/:path*');
    expect(fonts?.headers).toContainEqual({ key: 'Cache-Control', value: expect.stringMatching(/max-age=604800/) });
  });
});
