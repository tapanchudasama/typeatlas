import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { SERIES } from '@/content/story';
import type { StorySummary, StoryView } from './getStories';
import css from './story.module.css';

const SERIES_NAME: Record<(typeof SERIES)[number], string> = {
  anatomy: 'Anatomy of Type', 'typeface-stories': 'Typeface Stories', 'type-in-the-wild': 'Type in the Wild', 'pairing-desk': 'The Pairing Desk',
};
const date = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const family = (slug: string) => `story-${slug}`;

function Meta({ s }: { s: StorySummary }) {
  return <p className={css.meta}>{SERIES_NAME[s.series]} · {date(s.published)} · {s.minutes} min read · {s.byline}</p>;
}

export function StoryArticle({ story }: { story: StoryView }) {
  const faces = story.featured.map(f =>
    `@font-face{font-family:'${family(f.slug)}';src:url('${f.fontUrl}') format('truetype');font-weight:${f.wght ? `${f.wght.min} ${f.wght.max}` : 'normal'};font-display:swap}`).join('');
  return (
    <article className={css.article}>
      <header className={css.head}>
        <Meta s={story} />
        <h1 className={css.title}>{story.title}</h1>
        <p className={css.standfirst}>{story.standfirst}</p>
      </header>
      {story.featured.length > 0 && (
        <aside className={css.featured}>
          <style>{faces}</style>
          <h2 className={css.label}>Featured typefaces</h2>
          <ul aria-label="Featured typefaces">
            {story.featured.map(f => (
              <li key={f.slug}><Link href={`/typefaces/${f.slug}`}>
                <span className={css.face} style={{ fontFamily: `'${family(f.slug)}'` }}>{f.name}</span>
                <small>Open typeface →</small>
              </Link></li>
            ))}
          </ul>
        </aside>
      )}
      <div className={css.body}>
        <ReactMarkdown remarkPlugins={[remarkGfm]} remarkRehypeOptions={{ footnoteLabel: 'Sources' }}
          components={{
            a: ({ href, children, ...rest }) => {
              const external = href?.startsWith('https://');
              return <a href={href} {...rest} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>;
            },
          }}>
          {story.body}
        </ReactMarkdown>
      </div>
    </article>
  );
}

export function StoryList({ stories }: { stories: StorySummary[] }) {
  return (
    <section className={css.list}>
      <h1 className={css.listTitle}>Stories</h1>
      {stories.length === 0 ? <p className={css.meta}>No stories yet.</p> : (
        <ul>
          {stories.map(s => (
            <li key={s.slug}>
              <Meta s={s} />
              <h2><Link href={`/stories/${s.slug}`}>{s.title}</Link></h2>
              <p className={css.standfirst}>{s.standfirst}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
