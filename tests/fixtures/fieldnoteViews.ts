import type { FnSummary, FnView } from '@/fieldnotes/getFieldnotes';

const credit = {
  photographer: 'Jane Doe', source: 'https://commons.wikimedia.org/wiki/File:X.jpg', licence: 'CC BY-SA 4.0' as const,
  licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', attribution: 'Jane Doe, CC BY-SA 4.0, via Wikimedia Commons',
};
export const image = (n = 1) => ({ url: `/fieldnotes/s${n}/1.jpg`, alt: `Sign ${n}`, width: 2000, height: 1500, credit });
export const summary = (n: number, over: Partial<FnSummary> = {}): FnSummary => ({
  slug: `s${n}`, number: n, title: `Sign ${n}`, category: 'signage-wayfinding', categoryName: 'Signage & Wayfinding', where: 'London',
  featured: false, image: image(n), lead: `Lead ${n}.`, ...over,
});
export const counts = (over: Record<string, number> = {}) => ([
  ['signage-wayfinding', 'Signage & Wayfinding'], ['editorial-publishing', 'Editorial & Publishing'], ['branding-packaging', 'Branding & Packaging'],
  ['food-hospitality-retail', 'Food, Hospitality & Retail'], ['digital-interfaces', 'Digital Interfaces'], ['posters-graphic-art', 'Posters & Graphic Art'],
] as const).map(([key, name]) => ({ key, name, count: over[key] ?? 0 }));
export const view = (over: Partial<FnView> = {}): FnView => ({
  ...summary(3), where: 'Victoria station, London', application: 'Platform sign', year: null, designer: null,
  images: [image(3), { ...image(4), alt: 'Detail' }], observation: [{ text: 'Para one.', sources: [] }, { text: 'Para two.', sources: ['https://example.org/s'] }],
  typography: null, catalogue: null, similar: [], related: [summary(1), summary(2)], ...over,
});
