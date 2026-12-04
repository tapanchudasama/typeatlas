'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { Axis, MeasuredFacts } from '@/fonts/measure';
import { NumberSlider } from '@/tester/NumberSlider';
import { LIMITS } from '@/tester/urlState';
import { GlyphInspector } from '@/glyphs/GlyphInspector';
import { CONTEXTS, MAX_PANES, defaultAxes, familyOf, serializePg, type Context, type Pane, type PgState } from './state';
import { readAxes } from './fvar';
import css from './playground.module.css';

export type PgFont = {
  slug: string; name: string; axes: Axis[];
  measured: Pick<MeasuredFacts, 'axes' | 'glyphs' | 'unitsPerEm' | 'ascender' | 'descender' | 'capHeight' | 'xHeight'>;
};
type LocalFont = { id: string; name: string; family: string; axes: Axis[]; axesKnown: boolean };

const CONTEXT_LABEL: Record<Context, string> = { free: 'Free text', editorial: 'Editorial', interface: 'Interface', branding: 'Branding' };
const PARAGRAPH = 'Type is read before it is noticed. Set a paragraph, look at the rhythm of the lines, the colour of the page and the space between words, then change one thing at a time.';
const BASIC = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&?!@'];

function Specimen({ s, pane, family }: { s: PgState; pane: Pane; family: string }) {
  const vs = Object.entries(pane.axes).map(([t, v]) => `'${t}' ${v}`).join(', ') || 'normal';
  const base = { fontFamily: `'${family}'`, fontVariationSettings: vs, fontOpticalSizing: 'auto' as const, letterSpacing: `${s.tracking / 1000}em` };
  const text = s.text || ' ';
  if (s.context === 'editorial') return (
    <article className={css.editorial} style={base}>
      <h3 style={{ fontSize: s.size, lineHeight: s.leading }}>{text}</h3>
      <p style={{ lineHeight: 1.5 }}>{PARAGRAPH}</p>
    </article>
  );
  if (s.context === 'interface') return (
    <div className={css.ui} style={base}>
      <p className={css.uiTitle}>{text}</p>
      <label className={css.uiLabel}>Email address<span className={css.uiInput}>name@example.com</span></label>
      <div className={css.uiButtons}><span className={css.uiButton}>Cancel</span><span className={`${css.uiButton} ${css.uiPrimary}`}>Save changes</span></div>
      <ul className={css.uiList}><li>Settings</li><li>Notifications <b>3</b></li><li>Sign out</li></ul>
    </div>
  );
  if (s.context === 'branding') return (
    <div className={css.brand} style={base}>
      <p style={{ fontSize: s.size, lineHeight: s.leading }}>{text}</p>
      <p className={css.brandSmall}>{text.toUpperCase()}</p>
    </div>
  );
  return <p className={css.free} style={{ ...base, fontSize: s.size, lineHeight: s.leading }}>{text}</p>;
}

export function Playground({ fonts, initial }: { fonts: PgFont[]; initial: PgState }) {
  const [s, set] = useState(initial);
  const [locals, setLocals] = useState<LocalFont[]>([]);
  const [glyphsFor, setGlyphsFor] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const patch = (p: Partial<PgState>) => set(prev => ({ ...prev, ...p }));
  const catalogue = useMemo(() => fonts.map(f => ({ slug: f.slug, axes: f.axes })), [fonts]);

  useEffect(() => {
    // Debounced, as in the tester: browsers throttle replaceState during a slider drag.
    const t = setTimeout(() => {
      const q = serializePg(s, catalogue);
      try { window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname); } catch { /* the URL is a convenience */ }
    }, 250);
    return () => clearTimeout(t);
  }, [s, catalogue]);

  const info = (font: string) => {
    const c = fonts.find(f => f.slug === font);
    if (c) return { name: c.name, axes: c.axes, axesKnown: true, catalogue: c };
    const l = locals.find(x => x.id === font);
    return { name: l?.name ?? 'Unknown', axes: l?.axes ?? [], axesKnown: l?.axesKnown ?? false, catalogue: undefined };
  };
  const setPane = (i: number, p: Pane) => patch({ panes: s.panes.map((x, k) => (k === i ? p : x)) });
  const switchFont = (i: number, font: string) => setPane(i, { font, axes: defaultAxes(info(font).axes) });
  const addPane = (font: string) => { if (s.panes.length < MAX_PANES) patch({ panes: [...s.panes, { font, axes: defaultAxes(info(font).axes) }] }); };

  async function openFile(file: File) {
    setError(null);
    try {
      const buffer = await file.arrayBuffer();
      const axes = readAxes(buffer);
      const n = locals.length + 1;
      const id = `local:${n}`;
      const face = new FontFace(familyOf(id), buffer);
      await face.load();
      document.fonts.add(face);
      const local = { id, name: file.name, family: familyOf(id), axes: axes ?? [], axesKnown: axes !== null };
      setLocals(prev => [...prev, local]);
      set(prev => ({ ...prev, panes: prev.panes.length < MAX_PANES ? [...prev.panes, { font: id, axes: defaultAxes(local.axes) }] : prev.panes.map((p, k) => (k === prev.panes.length - 1 ? { font: id, axes: defaultAxes(local.axes) } : p)) }));
    } catch {
      setError(`Couldn’t open “${file.name}” as a font. Use a .ttf, .otf, .woff or .woff2 file.`);
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1500); }
    catch { setError('Copying failed. Copy the address from the address bar instead.'); }
  }

  const unused = fonts.filter(f => !s.panes.some(p => p.font === f.slug));
  return (
    <section className={css.pg} aria-labelledby="pg-h">
      <header className={css.head}>
        <h1 id="pg-h">Playground</h1>
        <p>Set your own text in up to {MAX_PANES} typefaces side by side. A font file you open stays in your browser; it is never uploaded.</p>
      </header>

      <div className={css.controls}>
        <label className={css.textCtl}>Text<textarea value={s.text} maxLength={500} onChange={e => patch({ text: e.target.value })} spellCheck={false} /></label>
        <NumberSlider label="Size" hint="px" value={s.size} min={LIMITS.size[0]} max={LIMITS.size[1]} onChange={v => patch({ size: v })} />
        <NumberSlider label="Line height" hint="×" value={s.leading} min={LIMITS.leading[0]} max={LIMITS.leading[1]} step={0.01} onChange={v => patch({ leading: v })} />
        <NumberSlider label="Letter spacing" hint="em/1000" value={s.tracking} min={LIMITS.tracking[0]} max={LIMITS.tracking[1]} onChange={v => patch({ tracking: v })} />
        <div role="group" aria-label="Context" className={css.contexts}>
          {CONTEXTS.map(c => <button key={c} type="button" aria-pressed={s.context === c} onClick={() => patch({ context: c })}>{CONTEXT_LABEL[c]}</button>)}
        </div>
        <div className={css.actions}>
          {s.panes.length < MAX_PANES && unused.length > 0 && (
            <label className={css.add}>Compare with
              <select value="" onChange={e => e.target.value && addPane(e.target.value)}>
                <option value="">Choose a typeface…</option>
                {unused.map(f => <option key={f.slug} value={f.slug}>{f.name}</option>)}
              </select>
            </label>
          )}
          <label className={css.fileBtn}>Open a font file…
            <input ref={fileRef} type="file" accept=".ttf,.otf,.woff,.woff2,font/ttf,font/otf,font/woff,font/woff2" onChange={e => e.target.files?.[0] && openFile(e.target.files[0])} />
          </label>
          <button type="button" onClick={copyLink}>{copied ? 'Link copied' : 'Copy link'}</button>
        </div>
        {error && <p className={css.error} role="alert">{error}</p>}
      </div>

      <div className={css.panes} style={{ gridTemplateColumns: `repeat(${s.panes.length}, minmax(0, 1fr))` }}>
        {s.panes.map((p, i) => {
          const f = info(p.font);
          return (
            <section key={i} className={css.pane} aria-label={f.name}>
              <div className={css.paneHead}>
                <select aria-label={`Typeface ${i + 1}`} value={p.font} onChange={e => switchFont(i, e.target.value)}>
                  <optgroup label="Catalogue">{fonts.map(x => <option key={x.slug} value={x.slug}>{x.name}</option>)}</optgroup>
                  {locals.length > 0 && <optgroup label="Your files">{locals.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</optgroup>}
                </select>
                {f.catalogue && <Link href={`/typefaces/${f.catalogue.slug}`}>Typeface page →</Link>}
                {s.panes.length > 1 && <button type="button" onClick={() => patch({ panes: s.panes.filter((_, k) => k !== i) })} aria-label={`Remove ${f.name}`}>Remove</button>}
              </div>
              <div className={css.axes}>
                {f.axes.map(a => (
                  <NumberSlider key={a.tag} label={a.tag === 'wght' ? 'Weight (wght)' : `${a.name === a.tag ? a.tag : `${a.name} (${a.tag})`}`} hint={`${a.min}–${a.max}`}
                    value={p.axes[a.tag] ?? a.default} min={a.min} max={a.max} step={a.max - a.min <= 1 ? 0.01 : 1}
                    onChange={v => setPane(i, { ...p, axes: { ...p.axes, [a.tag]: v } })} />
                ))}
                {f.axes.length === 0 && <p className={css.note}>{f.axesKnown ? 'A static font: one weight and style, no axes to adjust.' : 'Axes can be read from .ttf and .otf files only, so none are shown for this file.'}</p>}
              </div>
              <Specimen s={s} pane={p} family={familyOf(p.font)} />
              <button type="button" className={css.glyphToggle} aria-expanded={glyphsFor === i} onClick={() => setGlyphsFor(glyphsFor === i ? null : i)}>Glyphs</button>
              {glyphsFor === i && (f.catalogue
                ? <GlyphInspector family={familyOf(p.font)} measured={f.catalogue.measured} />
                : <ul className={css.glyphGrid} aria-label={`Characters in ${f.name}`} style={{ fontFamily: `'${familyOf(p.font)}'` }}>{BASIC.map(c => <li key={c}>{c}</li>)}</ul>)}
            </section>
          );
        })}
      </div>
    </section>
  );
}
