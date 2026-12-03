import Link from 'next/link';
import { FieldImage } from './FieldImage';
import type { FnSummary } from './summary';
import css from './fieldnotes.module.css';

export const pad = (n: number) => String(n).padStart(3, '0');

/** The free-flowing archive grid used on the landing page and in the archive. */
export function Grid({ items, label }: { items: FnSummary[]; label: string }) {
  return (
    <ul className={css.archive} aria-label={label}>
      {items.map(f => (
        <li key={f.slug} className={css.item}>
          <Link href={`/fieldnotes/${f.slug}`}>
            <FieldImage image={f.image} title={f.title} sizes="(max-width: 900px) 100vw, 40vw" />
            <span className={css.cap}><span>FN {pad(f.number)}</span><span>{f.categoryName}</span>{f.where && <span>{f.where}</span>}</span>
            <span className={css.itemTitle}>{f.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
