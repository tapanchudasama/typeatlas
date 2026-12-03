import { LICENCES } from '@/content/fieldnote';

type Meta = Record<string, { value?: string } | undefined>;
const strip = (h: string) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/**
 * Turn Wikimedia Commons `extmetadata` into the credit stored with an image. Anything we cannot take at face
 * value (an unusable licence, a photographer field that is a URL or a paragraph) stops the import so that a
 * person checks the file page and supplies the name by hand.
 */
export function creditFromCommons(meta: Meta, page: string, photographerOverride?: string) {
  const licence = strip(meta.LicenseShortName?.value ?? '');
  if (!(LICENCES as readonly string[]).includes(licence)) throw new Error(`licence "${licence}" is not one we can use (${LICENCES.join(', ')})`);
  const artist = photographerOverride ?? strip(meta.Artist?.value ?? '');
  if (!artist || /^https?:\/\//.test(artist) || artist.length > 80) {
    throw new Error(`photographer field is empty, a link, or too long ("${artist.slice(0, 40)}"); read ${page} and pass the name with --photographer`);
  }
  const licenceUrl = strip(meta.LicenseUrl?.value ?? '').replace(/^http:/, 'https:') || null;
  return { photographer: artist, source: page, licence, licenceUrl, attribution: `${artist}, ${licence}, via Wikimedia Commons` };
}
