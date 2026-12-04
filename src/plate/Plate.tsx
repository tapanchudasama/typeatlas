import type { PlateView } from './getPlate';
import type { TesterState } from '@/tester/urlState';
import { Tester } from '@/tester/Tester';
import { GlyphInspector } from '@/glyphs/GlyphInspector';
import { PlateNav, Header, Story, Specimen, Characteristics, Specs, Usage, Related, GetIt } from './sections';
import { Anatomy } from './Anatomy';
import css from './plate.module.css';

export function Plate({ view, tester }: { view: PlateView; tester: TesterState }) {
  const family = `plate-${view.slug}`;
  const wght = view.measured.axes.find(a => a.tag === 'wght');
  const face = `@font-face{font-family:'${family}';src:url('${view.fontUrl}') format('truetype');font-weight:${wght ? `${wght.min} ${wght.max}` : 'normal'};font-display:swap}`;
  return (
    <>
      <style>{face}</style>
      <PlateNav view={view} />
      <Header view={view} family={family} />
      <Story view={view} />
      <Specimen view={view} family={family} />
      <Anatomy view={view} family={family} />
      <section id="test" className={css.block} aria-labelledby="test-h">
        <div className={css.label}><h2 id="test-h">Test</h2><p><a href={`/playground?f=${view.slug}`}>Open in Playground →</a></p></div>
        <div className={css.stack}>
          <Tester family={family} axes={view.measured.axes} features={view.measured.features} initialState={tester} syncUrl />
          <GlyphInspector family={family} measured={view.measured} />
        </div>
      </section>
      <Characteristics view={view} />
      <Specs view={view} />
      <Usage view={view} />
      <Related view={view} />
      <GetIt view={view} />
    </>
  );
}
