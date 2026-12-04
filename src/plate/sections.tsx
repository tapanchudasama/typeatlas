import type { ReactNode } from 'react';
import Link from 'next/link';
import { FieldImage } from '@/fieldnotes/FieldImage';
import { Credit } from '@/fieldnotes/Credit';
import type { PairingFace, PairingView, PlateView, TagKey } from './getPlate';
import css from './plate.module.css';

const Missing = () => <span className={css.missing}>Source needed</span>;
const Pending = () => <span className={css.missing}>Awaiting review</span>;
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const pad = (n: number) => String(n).padStart(3, '0');
const sourceLabel = (u: string) => { const url = new URL(u); return url.pathname.split('/').filter(Boolean).pop() ?? url.hostname; };

function Block({ id, title, aside, children }: { id: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className={css.block} aria-labelledby={`${id}-h`}>
      <div className={css.label}><h2 id={`${id}-h`}>{title}</h2>{aside && <p>{aside}</p>}</div>
      <div>{children}</div>
    </section>
  );
}

const SECTIONS = [['story', 'Story'], ['specimen', 'Specimen'], ['anatomy', 'Anatomy'], ['test', 'Test'], ['characteristics', 'Characteristics'], ['specs', 'Specs'], ['usage', 'Usage'], ['related', 'Related']] as const;

export function PlateNav({ view }: { view: PlateView }) {
  return (
    <nav className={css.platenav} aria-label="Plate sections">
      <span className={css.mono}>No. {pad(view.plateNumber)} — {view.name}</span>
      <ul>{SECTIONS.filter(([id]) => id !== 'anatomy' || view.anatomy).map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ul>
      <a className={css.getit} href="#get">Get it ↗</a>
    </nav>
  );
}

export function Header({ view, family }: { view: PlateView; family: string }) {
  const c = view.credits;
  const field = view.fieldColour ? `var(--${view.fieldColour}-field)` : 'var(--ink)';
  const axes = view.measured.axes.map(a => `${a.tag} ${a.min}–${a.max}`).join(' · ');
  return (
    <header className={css.hero} style={{ background: field }}>
      <dl className={css.heroMeta}>
        <div><dt>Typeface No.</dt><dd>{pad(view.plateNumber)}</dd></div>
        <div><dt>Designer</dt><dd>{c.designers.length ? c.designers.map(d => d.name).join(', ') : <Missing />}</dd></div>
        <div><dt>Foundry</dt><dd>{c.foundry?.name ?? <Missing />}</dd></div>
        <div><dt>Released</dt><dd>{c.released?.year ?? <Missing />}</dd></div>
        <div><dt>Class</dt><dd>{view.tags.class ?? <Pending />}</dd></div>
      </dl>
      <div>
        <p className={css.readout}>{axes || 'Static font'}</p>
        <h1 className={css.title} style={{ fontFamily: `'${family}'` }}>{view.name}</h1>
      </div>
    </header>
  );
}

export function Story({ view }: { view: PlateView }) {
  return (
    <Block id="story" title="Story">
      {view.story.length === 0 ? (
        <p className={css.note}>History not yet written. Typeatlas only publishes sourced history.</p>
      ) : (
        <div className={css.story}>
          {view.story.map((s, i) => <p key={i}>{s.text}</p>)}
        </div>
      )}
    </Block>
  );
}

export function Specimen({ view, family }: { view: PlateView; family: string }) {
  return (
    <Block id="specimen" title="Specimen" aside="Click any line to type">
      {view.specimenWords.map((w, i) => {
        const vs = Object.entries(w.axes).map(([t, v]) => `'${t}' ${v}`).join(', ');
        return (
          <div key={i} className={css.specRow}>
            <p className={css.caption}><span>wght {w.wght}</span>{Object.entries(w.axes).map(([t, v]) => <span key={t}>{t} {v}</span>)}</p>
            <div className={css.specWord} contentEditable suppressContentEditableWarning spellCheck={false}
              role="textbox" aria-label={`Specimen line ${i + 1}, editable`}
              style={{ fontFamily: `'${family}'`, fontWeight: w.wght, fontVariationSettings: vs || 'normal' }}>{w.text}</div>
          </div>
        );
      })}
    </Block>
  );
}

const TAG_LABEL: Record<TagKey, string> = { class: 'Class', aStorey: 'a — storey', gStorey: 'g — storey', terminals: 'Terminals', apertures: 'Apertures', contrast: 'Contrast' };

export function Characteristics({ view }: { view: PlateView }) {
  const m = view.measured;
  const measured: [string, string][] = [
    ['Variable axes', m.axes.length ? m.axes.map(a => `${a.tag} ${a.min}–${a.max}`).join(' · ') : 'None (static)'],
    ['x-height / cap height', m.xHeightRatio.toFixed(3)],
    ['Glyphs', String(m.glyphCount)],
    ['Latin', m.latin.extended ? 'Basic + Extended' : m.latin.basic ? 'Basic' : 'Incomplete'],
    ['Monospace', m.isMonospace ? 'Yes' : 'No'],
    ['OpenType features', m.features.join(' ') || 'None'],
  ];
  return (
    <Block id="characteristics" title="Characteristics">
      <div className={css.chars}>
        <div><h3>Measured</h3><p className={css.sub}>Read from the font file</p>
          <table><tbody>{measured.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        <div><h3>Tagged</h3><p className={css.sub}>Editorial, from a controlled vocabulary</p>
          <table><tbody>{(Object.keys(TAG_LABEL) as TagKey[]).map(k => <tr key={k}><th scope="row">{TAG_LABEL[k]}</th><td>{view.tags[k] ?? <Pending />}</td></tr>)}</tbody></table></div>
      </div>
    </Block>
  );
}

export function Specs({ view }: { view: PlateView }) {
  const c = view.credits, m = view.measured;
  const creditSources = [...new Set([...c.designers.flatMap(d => d.sources), ...(c.foundry?.sources ?? []), ...(c.released?.sources ?? [])])];
  return (
    <Block id="specs" title="Specs & credits">
      <details open className={css.disclosure}><summary>Credits</summary><dl className={css.dl}>
        <dt>Designer</dt><dd>{c.designers.length ? c.designers.map(d => `${d.name} (${d.role})`).join(', ') : <Missing />}</dd>
        <dt>Foundry</dt><dd>{c.foundry?.name ?? <Missing />}</dd>
        <dt>Released</dt><dd>{c.released?.year ?? <Missing />}</dd>
        {creditSources.length > 0 && <><dt>Sources</dt><dd className={css.creditSources}>
          {creditSources.map((u, i) => <a key={u} href={u} {...ext}>{sourceLabel(u)}{i < creditSources.length - 1 ? ', ' : ''}</a>)}
        </dd></>}
      </dl></details>
      <details className={css.disclosure}><summary>Technical</summary><dl className={css.dl}>
        <dt>Format</dt><dd>{m.axes.length ? 'TrueType, variable' : 'TrueType'}</dd>
        <dt>Units per em</dt><dd>{m.unitsPerEm}</dd>
        <dt>Glyphs</dt><dd>{m.glyphCount}</dd>
      </dl></details>
      <details className={css.disclosure}><summary>Licence</summary><dl className={css.dl}>
        <dt>Licence</dt><dd>{view.licence.name} — <a href={view.licence.url}>read the licence</a></dd>
      </dl></details>
    </Block>
  );
}

export function Usage({ view }: { view: PlateView }) {
  return (
    <Block id="usage" title="Usage" aside="Verified only">
      {view.usage.length === 0 ? <p className={css.note}>No verified Usage yet.</p> : (
        <ul className={css.usage}>{view.usage.map(u => (
          <li key={u.slug}><figure>
            <Link href={`/fieldnotes/${u.slug}`}>
              <FieldImage image={u.image} title={u.title} sizes="(max-width: 800px) 100vw, 30vw" />
              <figcaption>FN {pad(u.number)} · {u.categoryName}{u.where ? ` · ${u.where}` : ''}<br /><span className={css.usageTitle}>{u.title}</span></figcaption>
            </Link>
            <Credit image={u.image} className={css.usageCredit} />
          </figure></li>
        ))}</ul>
      )}
    </Block>
  );
}

const PAIR_ROLE = { text: ['Heading & display', 'Text'], code: ['Text', 'Code'] } as const;
const familyOf = (slug: string) => `pair-${slug}`;
const fontFaceCss = (f: { slug: string; fontUrl: string; wght: PairingFace['wght'] }) =>
  `@font-face{font-family:'${familyOf(f.slug)}';src:url('${f.fontUrl}') format('truetype');font-weight:${f.wght ? `${f.wght.min} ${f.wght.max}` : 'normal'};font-display:swap}`;

function PairingCard({ p, n, self }: { p: PairingView; n: number; self: string }) {
  const [mainRole, secRole] = PAIR_ROLE[p.kind];
  const faces = [[p.main, mainRole], [p.secondary, secRole]] as const;
  return (
    <article className={css.pair} aria-label={`${p.main.name} with ${p.secondary.name}`}>
      <div className={css.pairBar}>
        <span>Pairing {n}</span>
        <Link href={`/playground?f=${p.main.slug},${p.secondary.slug}&ctx=editorial`}>Compare in Playground →</Link>
      </div>
      <div className={css.pairRoles}>
        {faces.map(([f, role], i) => (
          <div key={f.slug} className={css.pairRole}>
            <span className={`${css.pairTag} ${i === 0 ? css.pairTagMain : ''}`}>{role}</span>
            <div className={css.pairName} style={{ fontFamily: `'${familyOf(f.slug)}'` }}>{f.name}</div>
            <div className={css.pairMeta}>{f.cls ?? 'Class not tagged'}{f.wght ? ` · wght ${f.wght.min}–${f.wght.max}` : ''}</div>
            {f.slug === self ? <span className={css.pairHere}>This typeface</span> : <Link className={css.pairLink} href={`/typefaces/${f.slug}`}>Open typeface →</Link>}
          </div>
        ))}
      </div>
      <div className={css.pairTogether}>
        <h4 style={{ fontFamily: `'${familyOf(p.main.slug)}'` }}>{p.sample.heading}</h4>
        <p style={{ fontFamily: `'${familyOf(p.kind === 'code' ? p.main.slug : p.secondary.slug)}'` }}>{p.sample.text}</p>
        {p.sample.code && <pre style={{ fontFamily: `'${familyOf(p.secondary.slug)}'` }}>{p.sample.code}</pre>}
      </div>
    </article>
  );
}

const SHOWN = 3;

function Pairings({ view }: { view: PlateView }) {
  const partners = new Map(view.pairings.flatMap(p => [p.main, p.secondary]).map(f => [f.slug, f]));
  const fontFaces = [...partners.values()].map(fontFaceCss).join('');
  const shown = view.pairings.slice(0, SHOWN); const more = view.pairings.slice(SHOWN);
  return (
    <div className={css.pairs}>
      <h3>Pairings — The Pairing Desk</h3>
      {view.pairings.length === 0 ? <p className={css.note}>No pairings from The Pairing Desk yet.</p> : (
        <>
          <style>{fontFaces}</style>
          {shown.map((p, i) => <PairingCard key={`${p.main.slug}-${p.secondary.slug}`} p={p} n={i + 1} self={view.slug} />)}
          {more.length > 0 && (
            <details className={css.pairMore}>
              <summary>{more.length} more {more.length === 1 ? 'pairing' : 'pairings'}</summary>
              {more.map((p, i) => <PairingCard key={`${p.main.slug}-${p.secondary.slug}`} p={p} n={SHOWN + i + 1} self={view.slug} />)}
            </details>
          )}
        </>
      )}
    </div>
  );
}

export function Related({ view }: { view: PlateView }) {
  return (
    <Block id="related" title="Related">
      <div className={css.rel}>
        <div className={css.pairs}><h3>Similar — computed from Characteristics</h3>
          {view.similar.length === 0 ? <p className={css.note}>Similar typefaces appear once the Atlas has more typefaces.</p> : (
            <>
              <style>{view.similar.slice(0, SHOWN).map(fontFaceCss).join('')}</style>
              <ul className={css.similarRow} aria-label="Similar typefaces">
                {view.similar.slice(0, SHOWN).map(s => (
                  <li key={s.slug}><Link href={`/typefaces/${s.slug}`}>
                    <span className={css.similarName} style={{ fontFamily: `'${familyOf(s.slug)}'` }}>{s.name}</span>
                    <small>Shares: {s.shared.join(', ')}</small>
                  </Link></li>
                ))}
              </ul>
            </>
          )}</div>
        <Pairings view={view} />
        {view.collections.length > 0 && (
          <div className={css.pairs}><h3>In collections</h3>
            <p className={css.inCollections}>{view.collections.map((c, i) => <span key={c.slug}>{i > 0 && ' · '}<Link href={`/?collection=${c.slug}`}>{c.title}</Link></span>)}</p>
          </div>
        )}
      </div>
    </Block>
  );
}

export function GetIt({ view }: { view: PlateView }) {
  return (
    <section id="get" className={`${css.block} ${css.get}`} aria-labelledby="get-h">
      <div className={css.label}><h2 id="get-h">Get it</h2></div>
      <div>
        <p className={css.big}>Free under the {view.licence.name}.</p>
        <p className={css.links}><a href={view.getIt.url} {...ext}>{view.getIt.label} ↗</a><a href={view.licence.url}>Licence text</a></p>
      </div>
    </section>
  );
}
