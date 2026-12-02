import Link from 'next/link';
import type { HomeView, LetterView } from './getHome';
import type { Card } from './index';
import { TryLine } from './TryLine';
import css from './home.module.css';

const pad = (n: number) => String(n).padStart(3, '0');
const weekLabel = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

function faces(view: HomeView, showLetter: boolean) {
  const rule = (family: string, url: string, wght: [number, number] | null) =>
    `@font-face{font-family:${JSON.stringify(family)};src:url(${JSON.stringify(url)}) format("truetype");font-weight:${wght ? wght.join(' ') : 'normal'};font-display:swap}`;
  const list = view.all.map(c => rule(`idx-${c.slug}`, c.fontUrl, c.wght));
  if (showLetter && view.letter) list.push(rule('letter-face', view.letter.typeface.fontUrl, view.letter.typeface.wght));
  return list.join('');
}

function LetterHero({ letter }: { letter: LetterView }) {
  const m = letter.metrics, PAD = 160, R = 46;
  const width = m.advance + PAD * 2, height = m.ascender - m.descender + PAD * 2, base = PAD + m.ascender;
  const lines = [['ascender', m.ascender], ['cap-height', m.capHeight], ['x-height', m.xHeight], ['baseline', 0], ['descender', m.descender]] as const;
  const field = letter.typeface.fieldColour ? `var(--${letter.typeface.fieldColour}-field)` : 'var(--ink)';
  const t = letter.typeface;
  // Notes with a point get a lettered callout, A, B, C… in note order. Notes without one are listed without a letter.
  let next = 0;
  const notes = letter.notes.map(n => ({ ...n, marker: n.at ? String.fromCharCode(65 + next++) : null }));
  return (
    <section className={css.letter} style={{ background: field }} aria-label="Letter of the Week">
      <div className={css.letterMeta}>
        <div>
          <p className={css.kicker}>Letter of the Week · week of {weekLabel(letter.week)}</p>
          <h1>{letter.title}</h1>
        </div>
        <div>
          <dl className={css.details}>
            <dt>Typeface</dt><dd>{t.name}</dd>
            {t.classTag && <><dt>Class</dt><dd>{t.classTag}</dd></>}
            <dt>Axes</dt><dd>{t.axesSummary}</dd>
            <dt>Licence</dt><dd>{t.licence}</dd>
          </dl>
          <p className={css.tryLabel}>Type to test ↓</p>
          <TryLine name={t.name} variationSettings={t.defaults} />
          <Link className={css.letterLink} href={`/typefaces/${t.slug}`}>{t.name} — see the typeface →</Link>
        </div>
      </div>
      <svg className={css.letterGlyph} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`The letter ${letter.glyph} in ${t.name}, with its metric lines and labelled parts`}>
        {lines.map(([name, y]) => (
          <g key={name}>
            <line x1={0} x2={width} y1={base - y} y2={base - y} />
            <text x={10} y={base - y - 14} className={css.lineLabel}>{name.toUpperCase()}</text>
          </g>
        ))}
        <text x={PAD} y={base} fontSize={m.unitsPerEm} className={css.bigGlyph}
          style={{ fontFamily: 'letter-face', fontWeight: 400, fontVariationSettings: t.defaults, fontOpticalSizing: 'none' }}>{letter.glyph}</text>
        {notes.filter(n => n.at && n.marker).map(n => {
          const px = PAD + n.at!.x, py = base - n.at!.y;
          const cx = n.side === 'left' ? R + 24 : width - R - 24;
          return (
            <g key={n.marker} data-callout={n.marker} className={css.callout}>
              <line x1={px} y1={py} x2={cx} y2={py} />
              <circle cx={px} cy={py} r={9} className={css.dot} />
              <circle cx={cx} cy={py} r={R} />
              <text x={cx} y={py + 22} textAnchor="middle" className={css.calloutLetter}>{n.marker}</text>
            </g>
          );
        })}
      </svg>
      <dl className={css.notes}>
        {notes.map(n => (
          <div key={n.term}>
            <dt>{n.marker && <span className={css.marker}>{n.marker}</span>}{n.term}</dt>
            <dd>{n.text} {n.sources.map((u, i) => <a key={u} href={u} {...ext}>source{n.sources.length > 1 ? ` ${i + 1}` : ''}</a>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Index({ view, filtered }: { view: HomeView; filtered: boolean }) {
  const Heading = filtered ? 'h1' : 'h2'; // the page's h1 is the Letter's title unless the Letter is hidden
  return (
    <section className={css.index} aria-labelledby="index-h">
      <div className={css.indexHead}>
        <Heading id="index-h">The Index</Heading>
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
      <h2 id="atlas-h">The Atlas</h2>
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
  // A filtered view opens straight on the Index: the full-height Letter would push the results off screen.
  const filtered = Object.keys(view.filters).length > 0;
  const showLetter = !filtered && !!view.letter;
  return (
    <>
      <style>{faces(view, showLetter)}</style>
      {showLetter && view.letter && <LetterHero letter={view.letter} />}
      <Index view={view} filtered={filtered || !view.letter} />
      <Atlas all={view.all} />
    </>
  );
}
