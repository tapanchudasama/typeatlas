import { eq } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { fieldnotes } from '@/db/schema';
import type { FieldnoteContentT } from '@/content/fieldnote';
import { getPlate } from '@/plate/getPlate';
import { fullPlace, issueLabel, published, toImage, toSummary, type FnImage, type FnSummary, type IssueRef } from './summary';

export type { FnImage, FnSummary, IssueRef };
export { issueLabel };

export type Issue = IssueRef & { count: number; entries: FnSummary[] };
export type FnView = Omit<FnSummary, 'issue'> & {
  issue: IssueRef & { current: boolean };
  application: string | null; year: FieldnoteContentT['year']; designer: FieldnoteContentT['designer'];
  images: FnImage[]; observation: FieldnoteContentT['observation']; typography: FieldnoteContentT['typography'];
  catalogue: { slug: string; name: string; fontUrl: string; wght: { min: number; max: number } | null } | null;
  similar: { slug: string; name: string; shared: string[] }[];
  related: FnSummary[];
};

const newestFirst = (a: FieldnoteContentT, b: FieldnoteContentT) => b.number - a.number;

async function load(db: Db, now: Date) {
  const all = (await db.select().from(fieldnotes)).map(r => r.content);
  return published(all, now);
}

/** Published issues, newest first. */
async function issues(db: Db, now: Date): Promise<Issue[]> {
  const { entries, ref } = await load(db, now);
  const months = [...new Set(entries.map(f => f.issue))].sort().reverse();
  return months.map(m => {
    const own = entries.filter(f => f.issue === m).sort(newestFirst);
    const lead = own.find(f => f.featured) ?? own[0];
    const ordered = [lead, ...own.filter(f => f !== lead)];
    return { ...ref(m), count: own.length, entries: ordered.map(f => toSummary(f, ref(m))) };
  });
}

/** The issue on /fieldnotes now: its lead entry and the rest. Null before the first issue. */
export async function currentIssue(db: Db, now = new Date()) {
  const [issue] = await issues(db, now);
  if (!issue) return null;
  const [featured, ...items] = issue.entries;
  return { issue: { number: issue.number, month: issue.month, label: issue.label, count: issue.count }, featured, items };
}

/** Every published issue before the current one, newest first. */
export async function archive(db: Db, now = new Date()): Promise<Issue[]> {
  return (await issues(db, now)).slice(1);
}

export async function getFieldnote(db: Db, slug: string, now = new Date()): Promise<FnView | null> {
  const [row] = await db.select().from(fieldnotes).where(eq(fieldnotes.slug, slug));
  if (!row) return null;
  const { entries, ref } = await load(db, now);
  const c = row.content;
  if (!entries.some(f => f.slug === c.slug)) return null;               // its issue has not come out yet
  const latest = entries.map(f => f.issue).sort().at(-1);

  const typefaceSlug = c.typography?.typeface ?? null;
  const plate = typefaceSlug ? await getPlate(db, typefaceSlug, now) : null;
  const w = plate?.measured.axes.find(a => a.tag === 'wght');

  const others = entries.filter(f => f.slug !== c.slug);
  const listed = c.related.map(s => others.find(f => f.slug === s)).filter((f): f is FieldnoteContentT => !!f);
  const sameIssue = others.filter(f => f.issue === c.issue).sort(newestFirst);
  const sameCategory = others.filter(f => f.issue !== c.issue && f.category === c.category).sort(newestFirst);
  const related = (listed.length ? listed : [...sameIssue, ...sameCategory]).slice(0, 3).map(f => toSummary(f, ref(f.issue)));

  return {
    ...toSummary(c, ref(c.issue)), issue: { ...ref(c.issue), current: c.issue === latest },
    where: fullPlace(c.location), application: c.application, year: c.year, designer: c.designer,
    images: c.images.map(toImage), observation: c.observation, typography: c.typography,
    catalogue: plate ? { slug: plate.slug, name: plate.name, fontUrl: plate.fontUrl, wght: w ? { min: w.min, max: w.max } : null } : null,
    similar: plate ? plate.similar.slice(0, 3).map(({ slug: s, name, shared }) => ({ slug: s, name, shared })) : [],
    related,
  };
}

/** Published fieldnotes that verifiably show a catalogue typeface: its Usage. */
export async function fieldnotesUsing(db: Db, typeface: string, now = new Date()): Promise<FnSummary[]> {
  const { entries, ref } = await load(db, now);
  return entries.filter(f => f.typography?.typeface === typeface).sort(newestFirst).map(f => toSummary(f, ref(f.issue)));
}
