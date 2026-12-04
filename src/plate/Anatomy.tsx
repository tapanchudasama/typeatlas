import type { PlateView } from './getPlate';
import css from './plate.module.css';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** One glyph drawn large with its metric lines, and its parts named. Notes with a point get a lettered callout. */
export function Anatomy({ view, family }: { view: PlateView; family: string }) {
  const a = view.anatomy;
  if (!a) return null;
  const m = a.metrics, PAD = 160, R = 46;
  const width = m.advance + PAD * 2, height = m.ascender - m.descender + PAD * 2, base = PAD + m.ascender;
  const lines = [['ascender', m.ascender], ['cap-height', m.capHeight], ['x-height', m.xHeight], ['baseline', 0], ['descender', m.descender]] as const;
  const defaults = view.measured.axes.map(x => `'${x.tag}' ${x.default}`).join(', ') || 'normal';
  let next = 0;
  const notes = a.notes.map(n => ({ ...n, marker: n.at ? String.fromCharCode(65 + next++) : null }));
  return (
    <section id="anatomy" className={`${css.block} ${css.anatomy}`} aria-labelledby="anatomy-h">
      <div className={css.label}><h2 id="anatomy-h">Anatomy</h2><p>Sourced terms</p></div>
      <div className={css.anatomyGrid}>
        <div>
          <h3 className={css.anatomyTitle}>{a.title}</h3>
          <dl className={css.anatomyNotes}>
            {notes.map(n => (
              <div key={n.term}>
                <dt>{n.marker && <span className={css.marker}>{n.marker}</span>}{n.term}</dt>
                <dd>{n.text} {n.sources.map((u, i) => <a key={u} href={u} {...ext}>source{n.sources.length > 1 ? ` ${i + 1}` : ''}</a>)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <svg className={css.anatomyGlyph} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`The letter ${a.glyph} in ${view.name}, with its metric lines and labelled parts`}>
          {lines.map(([name, y]) => (
            <g key={name}>
              <line x1={0} x2={width} y1={base - y} y2={base - y} />
              <text x={10} y={base - y - 14} className={css.lineLabel}>{name.toUpperCase()}</text>
            </g>
          ))}
          <text x={PAD} y={base} fontSize={m.unitsPerEm} className={css.bigGlyph}
            style={{ fontFamily: `'${family}'`, fontWeight: 400, fontVariationSettings: defaults, fontOpticalSizing: 'none' }}>{a.glyph}</text>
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
      </div>
    </section>
  );
}
