import { readFileSync } from 'node:fs';

// A real typeface file without its pairings, for tests that seed a typeface on its own
// (seeding rejects a pairing whose partner is missing).
export const withoutPairings = (yaml: string) => yaml.replace(/^pairings:[\s\S]*?(?=^\S|(?![\s\S]))/m, '');
export const readTypeface = (slug: string) => withoutPairings(readFileSync(`content/typefaces/${slug}.yaml`, 'utf8'));
