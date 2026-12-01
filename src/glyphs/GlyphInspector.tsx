'use client';
import { useState } from 'react';
import type { MeasuredFacts } from '@/fonts/measure';
import css from './glyphs.module.css';

type Props = {
  family: string;
  measured: Pick<MeasuredFacts, 'axes' | 'glyphs' | 'unitsPerEm' | 'ascender' | 'descender' | 'capHeight' | 'xHeight'>;
  variationSettings?: string;
};
const PAD = 120;

export function GlyphInspector({ family, measured: m, variationSettings }: Props) {
  const [cp, setCp] = useState(() => (m.glyphs.find(g => g.char === 'g') ?? m.glyphs[0])?.codePoint);
  if (!m.glyphs.length) return <p className={css.empty}>This font has no Latin glyphs to inspect.</p>;
  const g = m.glyphs.find(x => x.codePoint === cp) ?? m.glyphs[0];
  // Draw the default instance (the one the metrics were measured from), not inherited weight/size.
  const defaultInstance = m.axes.map(a => `'${a.tag}' ${a.default}`).join(', ') || 'normal';
  const wghtDefault = m.axes.find(a => a.tag === 'wght')?.default ?? 400;

  const width = g.advance + PAD * 2;
  const height = m.ascender - m.descender + PAD * 2;
  const base = PAD + m.ascender;
  const lines = [
    ['ascender', base - m.ascender], ['cap-height', base - m.capHeight],
    ['x-height', base - m.xHeight], ['baseline', base], ['descender', base - m.descender],
  ] as const;

  return (
    <div className={css.inspector}>
      <figure className={css.view}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${g.char} with metric lines`}>
          {lines.map(([name, y]) => (
            <g key={name}>
              <line data-metric={name} x1={0} x2={width} y1={y} y2={y} className={css[name.replace('-', '')]} />
              <text x={8} y={y - 12} className={css.label}>{name.toUpperCase()}</text>
            </g>
          ))}
          <line x1={PAD} x2={PAD} y1={0} y2={height} className={css.advance} />
          <line x1={PAD + g.advance} x2={PAD + g.advance} y1={0} y2={height} className={css.advance} />
          <text x={PAD} y={base} fontSize={m.unitsPerEm}
            style={{ fontFamily: `'${family}'`, fontWeight: wghtDefault, fontVariationSettings: variationSettings ?? defaultInstance, fontOpticalSizing: 'none' }}>{g.char}</text>
        </svg>
        <dl className={css.meta}>
          <dt>Glyph</dt><dd>{g.char}</dd>
          <dt>Name</dt><dd>{g.name}</dd>
          <dt>Unicode</dt><dd>U+{g.codePoint.toString(16).toUpperCase().padStart(4, '0')}</dd>
          <dt>Advance (default)</dt><dd>{g.advance} / {m.unitsPerEm}</dd>
        </dl>
      </figure>
      <div className={css.grid} role="group" aria-label="Glyphs" style={{ fontFamily: `'${family}'` }}>
        {m.glyphs.map(x => (
          <button key={x.codePoint} type="button" aria-label={`Inspect ${x.char}`} aria-pressed={x.codePoint === g.codePoint}
            onClick={() => setCp(x.codePoint)}>{x.char}</button>
        ))}
      </div>
    </div>
  );
}
