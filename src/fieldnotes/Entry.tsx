import Link from 'next/link';
import { FieldImage } from './FieldImage';
import { Credit } from './Credit';
import { pad } from './Grid';
import type { FnView } from './getFieldnotes';
import css from './fieldnotes.module.css';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const host = (u: string) => new URL(u).hostname.replace(/^www\./, '');

export function Entry({ view }: { view: FnView }) {
  const [main, ...more] = view.images;
  const t = view.typography;
  const cat = view.catalogue;
  const issueName = `Issue ${view.issue.number} · ${view.issue.label}`;
  const details: [string, string][] = [
    ['Issue', issueName],
    ['Category', view.categoryName],
    ...(view.application ? [['Application', view.application] as [string, string]] : []),
    ...(view.where ? [['Location', view.where] as [string, string]] : []),
    ...(view.year ? [['Year', String(view.year.value)] as [string, string]] : []),
    ...(view.designer ? [['Designer or studio', view.designer.name] as [string, string]] : []),
  ];
  return (
    <article>
      <p className={css.crumb}>
        <Link href="/fieldnotes">Fieldnotes</Link> / <Link href={view.issue.current ? '/fieldnotes' : `/fieldnotes/archive#issue-${view.issue.number}`}>{issueName}</Link> / FN {pad(view.number)}
      </p>
      <figure className={css.hero}>
        <FieldImage image={main} title={view.title} sizes="100vw" priority className={css.heroImg} />
      </figure>
      <Credit image={main} className={css.heroCredit} />

      <section className={css.body}>
        <ul className={css.meta} aria-label="Details">
          {details.map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}
        </ul>
        <div className={css.text}>
          <p className={css.no}>Fieldnote No. {pad(view.number)}</p>
          <h1>{view.title}</h1>
          <h2 className={css.label}>Observation</h2>
          {view.observation.map((o, i) => (
            <p key={i}>{o.text}{o.sources.map(s => <sup key={s}> <a href={s} {...ext} aria-label={`Source: ${host(s)}`}>{host(s)}</a></sup>)}</p>
          ))}
        </div>
      </section>

      {more.length > 0 && (
        <section className={css.strip} aria-label="More photographs">
          {more.map((img, i) => (
            <figure key={img.url} className={i % 2 === 0 ? css.stripWide : css.stripTall}>
              <FieldImage image={img} title={view.title} sizes="(max-width: 900px) 100vw, 60vw" />
              <figcaption>{img.caption && <>{img.caption} · </>}<Credit image={img} className={css.inlineCredit} /></figcaption>
            </figure>
          ))}
        </section>
      )}

      <section className={css.type} aria-label="Typography">
        <h2>Typography</h2>
        {t ? (
          <div>
            {cat && <style>{`@font-face{font-family:'fn-${cat.slug}';src:url('${cat.fontUrl}') format('truetype');font-weight:${cat.wght ? `${cat.wght.min} ${cat.wght.max}` : 'normal'};font-display:swap}`}</style>}
            <p className={css.typeName} style={cat ? { fontFamily: `'fn-${cat.slug}'` } : undefined}>{t.name}</p>
            <dl className={css.typeFacts}>
              {t.foundry && <div><dt>Foundry</dt><dd>{t.foundry.name}</dd></div>}
              {t.classification && <div><dt>Classification</dt><dd>{t.classification}</dd></div>}
            </dl>
            <p className={css.typeNote}>
              <a href={t.verification} {...ext}>Verified: {host(t.verification)} ↗</a>
              {!cat && <> This typeface is not in the Typeatlas catalogue, so there is no typeface page to open.</>}
            </p>
            {cat && (
              <p className={css.typeLinks}><Link href={`/typefaces/${cat.slug}`}>Open typeface →</Link><Link href={`/typefaces/${cat.slug}#test`}>Test it →</Link></p>
            )}
            {view.similar.length > 0 && (
              <p className={css.typeNote}>Similar in the catalogue: {view.similar.map((s, i) => <span key={s.slug}>{i > 0 && ', '}<Link href={`/typefaces/${s.slug}`}>{s.name}</Link></span>)}</p>
            )}
          </div>
        ) : (
          <p className={css.unknown}>Typeface not identified. We only name a typeface when a source names it for this object.</p>
        )}
      </section>

      {view.related.length > 0 && (
        <section className={css.related} aria-label="Related fieldnotes">
          <h2>Related fieldnotes</h2>
          {view.related.map(r => (
            <Link key={r.slug} href={`/fieldnotes/${r.slug}`}>
              <FieldImage image={r.image} title={r.title} sizes="(max-width: 900px) 100vw, 25vw" />
              <span className={css.cap}><span>FN {pad(r.number)}</span><span>{r.categoryName}</span></span>
              <span className={css.itemTitle}>{r.title}</span>
            </Link>
          ))}
        </section>
      )}
    </article>
  );
}
