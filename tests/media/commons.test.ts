import { describe, it, expect } from 'vitest';
import { creditFromCommons } from '@/media/commons';

const page = 'https://commons.wikimedia.org/wiki/File:X.jpg';
const meta = (over: Record<string, string> = {}) => ({
  Artist: { value: '<a href="//commons.wikimedia.org/wiki/User:Jane">Jane Doe</a>' }, LicenseShortName: { value: 'CC BY-SA 4.0' },
  LicenseUrl: { value: 'https://creativecommons.org/licenses/by-sa/4.0' }, ...Object.fromEntries(Object.entries(over).map(([k, v]) => [k, { value: v }])),
});

describe('creditFromCommons', () => {
  it('builds a credit from the Commons metadata, stripping HTML from the photographer', () => {
    expect(creditFromCommons(meta(), page)).toEqual({
      photographer: 'Jane Doe', source: page, licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      attribution: 'Jane Doe, CC BY-SA 4.0, via Wikimedia Commons',
    });
  });
  it('accepts public domain and CC0 without a licence link', () => {
    const c = creditFromCommons({ Artist: { value: 'J. C. Leyendecker' }, LicenseShortName: { value: 'Public domain' } }, page);
    expect(c.licence).toBe('Public domain');
    expect(c.licenceUrl).toBeNull();
    expect(c.attribution).toBe('J. C. Leyendecker, Public domain, via Wikimedia Commons');
  });
  it('upgrades an http licence link to https', () => {
    expect(creditFromCommons(meta({ LicenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en', LicenseShortName: 'CC0' }), page).licenceUrl)
      .toBe('https://creativecommons.org/publicdomain/zero/1.0/deed.en');
  });
  it('refuses licences we may not use', () => {
    for (const l of ['CC BY-NC 4.0', 'CC BY-ND 2.0', 'All rights reserved', 'Fair use']) {
      expect(() => creditFromCommons(meta({ LicenseShortName: l }), page), l).toThrow(/licence/i);
    }
  });
  it('refuses a missing, URL-only or run-on photographer unless one is given by hand', () => {
    expect(() => creditFromCommons(meta({ Artist: 'https://www.flickr.com/photos/terrazzo/' }), page)).toThrow(/photographer/i);
    expect(() => creditFromCommons(meta({ Artist: 'x'.repeat(120) }), page)).toThrow(/photographer/i);
    expect(creditFromCommons(meta({ Artist: 'https://www.flickr.com/photos/terrazzo/' }), page, 'terrazzo (Flickr)').photographer).toBe('terrazzo (Flickr)');
  });
});
