import Link from 'next/link';
import { FieldImage } from './FieldImage';
import { Credit } from './Credit';
import { Grid, pad } from './Grid';
import type { currentIssue } from './getFieldnotes';
import css from './fieldnotes.module.css';

type Current = Awaited<ReturnType<typeof currentIssue>>;

export function Landing({ current, hasArchive }: { current: Current; hasArchive: boolean }) {
  return (
    <>
      <header className={css.intro}>
        <h1>Fieldnotes</h1>
        <p className={css.lede}>Typography, observed in the world.</p>
        <p className={css.sub}>A visual collection of type in its natural habitat: on streets, in publications, across identities and in everyday spaces.</p>
      </header>

      {!current ? <section className={css.empty}><p>The first issue is on its way.</p></section> : (
        <>
          <section className={css.feature} aria-label="Featured fieldnote">
            <FieldImage image={current.featured.image} title={current.featured.title} sizes="100vw" priority className={css.featureImg} />
            <div className={css.featureCard}>
              <p className={css.cap}><span>FN {pad(current.featured.number)}</span><span>{current.featured.categoryName}</span>{current.featured.where && <span>{current.featured.where}</span>}</p>
              <h2>{current.featured.title}</h2>
              <p>{current.featured.lead}</p>
              <Link href={`/fieldnotes/${current.featured.slug}`}>View fieldnote →</Link>
            </div>
            <Credit image={current.featured.image} className={css.featureCredit} />
          </section>

          <p className={css.issueLine}>
            Issue {current.issue.number} · {current.issue.label} · {current.issue.count} {current.issue.count === 1 ? 'fieldnote' : 'fieldnotes'}
          </p>
          {current.items.length > 0 && <Grid items={current.items} label={current.issue.label} />}
        </>
      )}

      <p className={css.archiveLink}>
        {hasArchive ? <Link href="/fieldnotes/archive">Archive: past issues →</Link> : "A new issue comes out each month. Each month's issue moves to the archive when the next one arrives."}
      </p>
    </>
  );
}
