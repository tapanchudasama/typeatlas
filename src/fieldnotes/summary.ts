import { CATEGORIES, type CategoryKey, type FieldnoteContentT } from '@/content/fieldnote';
import { publicUrl } from '@/media/publicUrl';

export type FnImage = Omit<FieldnoteContentT['images'][number], 'file'> & { url: string };
export type IssueRef = { number: number; month: string; label: string };
export type FnSummary = {
  slug: string; number: number; title: string; category: CategoryKey; categoryName: string; where: string | null;
  featured: boolean; image: FnImage; lead: string; issue: IssueRef;
};

/** "2026-12" → "December 2026". */
export const issueLabel = (month: string) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
/** An issue is published from 00:00 UTC on the 1st of its month. */
export const isPublished = (month: string, now: Date) => Date.parse(`${month}-01T00:00:00Z`) <= now.getTime();

/** Published fieldnotes, with their issue numbers counted from the first issue. Future issues are dropped. */
export function published(all: FieldnoteContentT[], now: Date) {
  const months = [...new Set(all.map(f => f.issue))].sort();
  const numberOf = new Map(months.map((m, i) => [m, i + 1]));
  const ref = (month: string): IssueRef => ({ number: numberOf.get(month)!, month, label: issueLabel(month) });
  return { entries: all.filter(f => isPublished(f.issue, now)), ref };
}

export const toImage = ({ file, ...rest }: FieldnoteContentT['images'][number]): FnImage => ({ ...rest, url: publicUrl(file) });
export const placeOf = (l: FieldnoteContentT['location']) => (l ? (l.city ?? l.place ?? l.country) : null);
export const fullPlace = (l: FieldnoteContentT['location']) => (l ? ([l.place, l.city, l.country].filter(Boolean).join(', ') || null) : null);

export function toSummary(c: FieldnoteContentT, issue: IssueRef): FnSummary {
  return {
    slug: c.slug, number: c.number, title: c.title, category: c.category, categoryName: CATEGORIES[c.category], where: placeOf(c.location),
    featured: c.featured, image: toImage(c.images[0]), lead: c.observation[0].text, issue,
  };
}
