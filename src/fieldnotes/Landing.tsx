import Link from 'next/link';
import { FieldImage } from './FieldImage';
import { Credit } from './Credit';
import type { listFieldnotes, FnSummary } from './getFieldnotes';
import css from './fieldnotes.module.css';

type Data = Awaited<ReturnType<typeof listFieldnotes>>;
const pad = (n: number) => String(n).padStart(3, '0');
const href = (category: string | null, page = 1) => {
  const q = new URLSearchParams();
  if (category) q.set('category', category);
  if (page > 1) q.set('page', String(page));
  return q.size ? `/fieldnotes?${q}` : '/fieldnotes';
};

function Item({ f }: { f: FnSummary }) {
  return (
    <li className={css.item}>
      <Link href={`/fieldnotes/${f.slug}`}>
        <FieldImage image={f.image} title={f.title} sizes="(max-width: 900px) 100vw, 40vw" />
        <span className={css.cap}><span>FN {pad(f.number)}</span><span>{f.categoryName}</span>{f.where && <span>{f.where}</span>}</span>
        <span className={css.itemTitle}>{f.title}</span>
      </Link>
    </li>
  );
}

export function Landing({ data }: { data: Data }) {
  const { featured, items, counts, total, page, pages, category } = data;
  const current = counts.find(c => c.key === category);
  return (
    <>
      <header className={css.intro}>
        <h1>Fieldnotes</h1>
        <p className={css.lede}>Typography, observed in the world.</p>
        <p className={css.sub}>A visual collection of type in its natural habitat: on streets, in publications, across identities and in everyday spaces.</p>
      </header>

      {featured && (
        <section className={css.feature} aria-label="Featured fieldnote">
          <FieldImage image={featured.image} title={featured.title} sizes="100vw" priority className={css.featureImg} />
          <div className={css.featureCard}>
            <p className={css.cap}><span>FN {pad(featured.number)}</span><span>{featured.categoryName}</span>{featured.where && <span>{featured.where}</span>}</p>
            <h2>{featured.title}</h2>
            <p>{featured.lead}</p>
            <Link href={`/fieldnotes/${featured.slug}`}>View fieldnote →</Link>
          </div>
          <Credit image={featured.image} className={css.featureCredit} />
        </section>
      )}

      <nav className={`${css.index} ${featured ? css.indexAfterFeature : ''}`} aria-label="Categories">
        <Link href="/fieldnotes" aria-current={category ? undefined : 'page'}>All <sup>{counts.reduce((n, c) => n + c.count, 0)}</sup></Link>
        {counts.map(c => (
          <Link key={c.key} href={href(c.key)} aria-current={category === c.key ? 'page' : undefined} className={c.count === 0 ? css.zero : undefined}>
            {c.name} <sup>{c.count}</sup>
          </Link>
        ))}
      </nav>

      {items.length > 0 && <ul className={css.archive} aria-label="Archive">{items.map(f => <Item key={f.slug} f={f} />)}</ul>}

      {total === 0 && featured === null && (
        <section className={css.empty} aria-label="No fieldnotes here">
          <p>{current ? `Nothing filed under ${current.name} yet.` : 'No fieldnotes yet.'}</p>
          <div className={css.emptyLinks}>
            {counts.filter(c => c.count > 0 && c.key !== category).map(c => <Link key={c.key} href={href(c.key)}>{c.name}</Link>)}
            {category && <Link href="/fieldnotes">All fieldnotes</Link>}
          </div>
        </section>
      )}

      {page < pages && <p className={css.more}><Link href={href(category, page + 1)}>More fieldnotes →</Link></p>}
    </>
  );
}
