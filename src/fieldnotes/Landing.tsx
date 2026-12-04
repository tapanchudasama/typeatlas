import Link from 'next/link';
import { FieldImage } from './FieldImage';
import { Credit } from './Credit';
import { Grid, pad } from './Grid';
import type { FnSummary } from './summary';
import css from './fieldnotes.module.css';

export function Landing({ featured, items }: { featured: FnSummary | null; items: FnSummary[] }) {
  return (
    <>
      <header className={css.intro}>
        <h1>Fieldnotes</h1>
        <p className={css.lede}>Typography, observed in the world.</p>
        <p className={css.sub}>A visual collection of type in its natural habitat: on streets, in publications, across identities and in everyday spaces.</p>
      </header>

      {!featured ? <section className={css.empty}><p>No fieldnotes yet.</p></section> : (
        <>
          <section className={css.feature} aria-label="Featured fieldnote">
            <FieldImage image={featured.image} title={featured.title} sizes="100vw" priority className={css.featureImg} />
            <div className={css.featureCaption}>
              <p className={css.capLine}>FN {pad(featured.number)} / {featured.categoryName}</p>
              {featured.where && <p className={css.capLine}>{featured.where}</p>}
              <h2>{featured.title}</h2>
              <p className={css.capLead}>{featured.lead}</p>
              <Link href={`/fieldnotes/${featured.slug}`}>View fieldnote →</Link>
            </div>
            <Credit image={featured.image} className={css.featureCredit} />
          </section>
          {items.length > 0 && <Grid items={items} label="All fieldnotes" />}
        </>
      )}
    </>
  );
}
