import Link from 'next/link';
import type { HomeView } from './getHome';
import type { Card } from './index';
import css from './home.module.css';

const pad = (n: number) => String(n).padStart(3, '0');

function faces(view: HomeView) {
  const rule = (family: string, url: string, wght: [number, number] | null) =>
    `@font-face{font-family:${JSON.stringify(family)};src:url(${JSON.stringify(url)}) format("truetype");font-weight:${wght ? wght.join(' ') : 'normal'};font-display:swap}`;
  const list = view.all.map(c => rule(`idx-${c.slug}`, c.fontUrl, c.wght));
  return list.join('');
}

function Index({ view, filtered }: { view: HomeView; filtered: boolean }) {
  return (
    <section className={css.index} aria-labelledby="index-h">
      <div className={css.indexHead}>
        <h1 id="index-h">Explore</h1>
        <div className={css.facets}>
          {view.facets.map(f => (
            <div key={f.key} className={css.facet}>
              <span className={css.facetLabel}>{f.label}</span>
              <span>
                {f.options.map(o => (
                  <Link key={o.value} href={o.href} aria-current={o.active ? 'true' : undefined} className={o.active ? css.on : undefined}>
                    {o.label} <small>{o.count}</small>
                  </Link>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
      {view.cards.length === 0 ? (
        <p className={css.empty}>No typefaces match these filters. <Link href="/">Clear filters</Link></p>
      ) : (
        <>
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
      <Link href={`/typefaces/${c.slug}`}>
        <span className={css.no}>No. {pad(c.plateNumber)}</span>
        <span className={css.spec} style={{ fontFamily: `'idx-${c.slug}'`, fontWeight: weight }}>{c.name}</span>
        <span className={css.facts}>
          <span>Class</span><span>{c.tags.class ?? '—'}</span>
          <span>Weights</span><span>{c.wght ? `${c.wght[0]}–${c.wght[1]}` : 'single'}</span>
          <span>Licence</span><span>{c.licence}</span>
        </span>
      </Link>
    </li>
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
      <Atlas all={view.all} />
    </>
  );
}
