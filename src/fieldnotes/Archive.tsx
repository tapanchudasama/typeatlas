import { Grid } from './Grid';
import type { Issue } from './getFieldnotes';
import css from './fieldnotes.module.css';

export function Archive({ issues }: { issues: Issue[] }) {
  return (
    <>
      <header className={css.intro}>
        <h1>Fieldnotes · Archive</h1>
        <p className={css.lede}>Every past issue.</p>
        <p className={css.sub}>Each month&apos;s Fieldnotes move here when the next issue comes out.</p>
      </header>
      {issues.length === 0 ? (
        <section className={css.empty}><p>No past issues yet. The current issue moves here when the next one arrives.</p></section>
      ) : issues.map(i => (
        <section key={i.month} id={`issue-${i.number}`} className={css.issueSection} aria-labelledby={`issue-${i.number}-h`}>
          <h2 id={`issue-${i.number}-h`} className={css.issueHead}>Issue {i.number} · {i.label}</h2>
          <Grid items={i.entries} label={i.label} />
        </section>
      ))}
    </>
  );
}
