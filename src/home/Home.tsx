import Link from 'next/link';
import type { HomeView } from './getHome';
import { hrefFor, type Card, type Facet, type Filters } from './index';
import css from './home.module.css';

const pad = (n: number) => String(n).padStart(3, '0');

function faces(view: HomeView) {
  const rule = (family: string, url: string, wght: [number, number] | null) =>
    `@font-face{font-family:${JSON.stringify(family)};src:url(${JSON.stringify(url)}) format("truetype");font-weight:${wght ? wght.join(' ') : 'normal'};font-display:swap}`;
  const list = view.all.map(c => rule(`idx-${c.slug}`, c.fontUrl, c.wght));
  return list.join('');
}

function Search({ filters }: { filters: Filters }) {
  // A plain GET form: works without JavaScript and keeps the other filters as hidden fields.
  const keep = new URLSearchParams(hrefFor({ ...filters, q: undefined }).slice(2));
  return (
    <form role="search" action="/" method="get" className={css.search}>
      <label htmlFor="q">Search</label>
      <input id="q" name="q" type="search" defaultValue={filters.q ?? ''} placeholder="Name, designer or foundry" maxLength={60} />
      {[...keep].map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <button type="submit">Search</button>
    </form>
  );
}

function FacetGroup({ f }: { f: Facet }) {
  return (
    <div className={css.facet}>
      <span className={css.facetLabel}>{f.label}</span>
      <span>
        {f.options.map(o => (
          <Link key={o.value} href={o.href} aria-current={o.active ? 'true' : undefined} className={o.active ? css.on : undefined}>
            {o.label} <small>{o.count}</small>
          </Link>
        ))}
      </span>
    </div>
  );
}

function Index({ view, filtered }: { view: HomeView; filtered: boolean }) {
  const active = view.collections.find(c => c.slug === view.filters.collection);
  // A facet whose only option matches every typeface tells you nothing; leave it out unless it is in use.
  const useful = view.facets.filter(f => !(f.options.length === 1 && f.options[0].count === view.all.length && !f.options[0].active));
  const main = useful.filter(f => f.key !== 'designer' && f.key !== 'foundry');
  const people = useful.filter(f => f.key === 'designer' || f.key === 'foundry');
  return (
    <section className={css.index} aria-labelledby="index-h">
      <div className={css.indexHead}>
        <div>
          <h1 id="index-h">Explore</h1>
          <Search filters={view.filters} />
        </div>
        <div className={css.facets}>
          {main.map(f => <FacetGroup key={f.key} f={f} />)}
          {people.length > 0 && (
            <details className={css.more} open={people.some(f => f.options.some(o => o.active))}>
              <summary>Designer and foundry</summary>
              <div className={css.moreInner}>{people.map(f => <FacetGroup key={f.key} f={f} />)}</div>
            </details>
          )}
        </div>
      </div>
      {view.cards.length === 0 ? (
        <p className={css.empty}>No typefaces match these filters. <Link href="/">Clear filters</Link></p>
      ) : (
        <>
          {active && (
            <p className={css.count}>Collection: {active.title} · <Link href={hrefFor({ ...view.filters, collection: undefined })}>Clear collection</Link></p>
          )}
          <p className={css.count}>{view.cards.length} of {view.all.length} typefaces{filtered ? ' match' : ''}</p>
          <ul className={css.results} aria-label="Typefaces">
            {view.cards.map(c => <Row key={c.slug} c={c} />)}
          </ul>
        </>
      )}
    </section>
  );
}

function Row({ c }: { c: Card }) {
  const weight = c.wght ? Math.min(Math.max(400, c.wght[0]), c.wght[1]) : 400;
  return (
    <li>
      <Link className={css.row} href={`/typefaces/${c.slug}`}>
        <span className={css.no}>No. {pad(c.plateNumber)}</span>
        <span className={css.spec} style={{ fontFamily: `'idx-${c.slug}'`, fontWeight: weight }}>{c.name}</span>
        <span className={css.facts}>
          <span>Class</span><span>{c.tags.class ?? '—'}</span>
          <span>Weights</span><span>{c.wght ? `${c.wght[0]}–${c.wght[1]}` : 'single'}</span>
          <span>Licence</span><span>{c.licence}</span>
        </span>
      </Link>
      {c.pairsWith.length > 0 && (
        <p className={css.pairs}>Pairs with {c.pairsWith.map((p, i) => <span key={p.slug}>{i > 0 && ', '}<Link href={`/typefaces/${p.slug}#related`}>{p.name}</Link></span>)}</p>
      )}
    </li>
  );
}

function Collections({ view }: { view: HomeView }) {
  if (view.collections.length === 0) return null;
  return (
    <section className={css.collections} aria-labelledby="collections-h">
      <h2 id="collections-h">Collections</h2>
      <div className={css.collectionList}>
        {view.collections.map(c => (
          <article key={c.slug} className={css.collection}>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <ul>{c.members.map(m => <li key={m.slug}><Link href={`/typefaces/${m.slug}`} style={{ fontFamily: `'idx-${m.slug}'` }}>{m.name}</Link></li>)}</ul>
            <Link className={css.collectionLink} href={hrefFor({ collection: c.slug })}>Show the {c.members.length} typefaces in the Index →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function Atlas({ all }: { all: Card[] }) {
  const sorted = [...all].sort((a, b) => a.name.localeCompare(b.name));
  const groups = new Map<string, Card[]>();
  for (const c of sorted) groups.set(c.name[0].toUpperCase(), [...(groups.get(c.name[0].toUpperCase()) ?? []), c]);
  return (
    <section className={css.atlas} aria-labelledby="atlas-h">
      <h2 id="atlas-h">A–Z</h2>
      <div className={css.atlasCols}>
        {[...groups].map(([letter, cs]) => (
          <div key={letter}>
            <p className={css.letterHead} aria-hidden="true">{letter}</p>
            <ul>{cs.map(c => <li key={c.slug}><Link href={`/typefaces/${c.slug}`}>{c.name}</Link></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Home({ view }: { view: HomeView }) {
  const filtered = Object.keys(view.filters).length > 0;
  return (
    <>
      <style>{faces(view)}</style>
      <Index view={view} filtered={filtered} />
      <Collections view={view} />
      <Atlas all={view.all} />
    </>
  );
}
