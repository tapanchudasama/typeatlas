import { CATEGORIES, type CategoryKey, type FieldnoteContentT } from '@/content/fieldnote';
import { publicUrl } from '@/media/publicUrl';

export type FnImage = Omit<FieldnoteContentT['images'][number], 'file'> & { url: string };
export type FnSummary = {
  slug: string; number: number; title: string; category: CategoryKey; categoryName: string; where: string | null;
  featured: boolean; image: FnImage; lead: string;
};

export const toImage = ({ file, ...rest }: FieldnoteContentT['images'][number]): FnImage => ({ ...rest, url: publicUrl(file) });
export const placeOf = (l: FieldnoteContentT['location']) => (l ? ([l.city ?? l.place, l.country].filter(Boolean).join(', ') || null) : null);
export const fullPlace = (l: FieldnoteContentT['location']) => (l ? ([l.place, l.city, l.country].filter(Boolean).join(', ') || null) : null);

export function toSummary(c: FieldnoteContentT): FnSummary {
  return {
    slug: c.slug, number: c.number, title: c.title, category: c.category, categoryName: CATEGORIES[c.category], where: placeOf(c.location),
    featured: c.featured, image: toImage(c.images[0]), lead: c.observation[0].text,
  };
}
