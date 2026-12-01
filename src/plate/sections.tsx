import type { ReactNode } from 'react';
import type { PlateView, TagKey } from './getPlate';
import { publicUrl } from './getPlate';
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

const SECTIONS = [['story', 'Story'], ['specimen', 'Specimen'], ['test', 'Test'], ['characteristics', 'Characteristics'], ['specs', 'Specs'], ['usage', 'Usage'], ['related', 'Related']] as const;

export function PlateNav({ view }: { view: PlateView }) {
  return (
    <nav className={css.platenav} aria-label="Plate sections">
      <span className={css.mono}>Plate {pad(view.plateNumber)} — {view.name}</span>
      <ul>{SECTIONS.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ul>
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
        <div><dt>Plate</dt><dd>{pad(view.plateNumber)}</dd></div>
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
  const sources = [...new Set(view.story.flatMap(s => s.sources))];
  return (
    <Block id="story" title="Story">
      {view.story.length === 0 ? (
        <p className={css.note}>History not yet written. Typeatlas only publishes sourced history.</p>
      ) : (
        <div className={css.story}>
          {view.story.map((s, i) => (
            <p key={i}>{s.text}{s.sources.map(u => {
              const n = sources.indexOf(u) + 1;
              return <sup key={u}><a href={`#src-${n}`}>[{n}]</a></sup>;
            })}</p>
          ))}
          <ol className={css.sources}>{sources.map((u, i) => <li key={u} id={`src-${i + 1}`}><a href={u} {...ext}>{u}</a></li>)}</ol>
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
            <p className={css.caption}><span>{view.name}</span><span>wght {w.wght}</span>{Object.entries(w.axes).map(([t, v]) => <span key={t}>{t} {v}</span>)}</p>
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
          <li key={u.sourceUrl}><figure>
            <img src={publicUrl(u.image)} alt={`${u.project}, credit ${u.credit}`} loading="lazy" />
            <figcaption>{u.project} · {u.credit}<br />{u.identification}<br />
              Artwork {u.artworkYear ?? 'date unknown'} · Added {u.addedOn} · <a href={u.sourceUrl} {...ext}>Source ↗</a></figcaption>
          </figure></li>
        ))}</ul>
      )}
    </Block>
  );
}

export function Related({ view }: { view: PlateView }) {
  return (
    <Block id="related" title="Related">
      <div className={css.rel}>
        <div><h3>Similar — computed from Characteristics</h3>
          {view.similar.length === 0 ? <p className={css.note}>Similar typefaces appear once the Atlas has more plates.</p>
            : view.similar.map(s => <a key={s.slug} href={`/typefaces/${s.slug}`}>{s.name}<small>Shares: {s.shared.join(', ')}</small></a>)}</div>
        <div><h3>Pairings — The Pairing Desk</h3>
          {view.pairings.length === 0 ? <p className={css.note}>No pairings from The Pairing Desk yet.</p>
            : view.pairings.map(p => <a key={p.slug} href={`/typefaces/${p.slug}`}>{p.name}<small>{p.reason}</small></a>)}</div>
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
