/**
 * Import one photograph from Wikimedia Commons for a Fieldnote.
 *
 *   pnpm fieldnote:import "File:Some photo.jpg" <fieldnote-slug> [--n 1] [--photographer "Name"]
 *
 * Downloads a 2000px rendition to public/fieldnotes/<slug>/<n>.<ext> and prints the `images:` entry for the
 * fieldnote's YAML, with the real pixel size and the credit taken from Commons. Refuses licences we cannot use.
 * It never writes the title, observation or typeface: those are written by a person.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { creditFromCommons } from '@/media/commons';
import { readImageSize } from '@/media/dimensions';

const UA = { 'User-Agent': 'typeatlas-fieldnote-import/0.1' };
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

async function getJson(url: string) {
  for (let i = 0; i < 5; i++) {
    const r = await fetch(url, { headers: UA });
    if (r.status === 429) { await sleep(8000 * (i + 1)); continue; }
    if (!r.ok) throw new Error(`${url}: ${r.status}`);
    return r.json();
  }
  throw new Error('Commons is rate limiting; try again in a minute');
}

async function main() {
  const [title, slug, ...rest] = process.argv.slice(2);
  const flag = (name: string) => { const i = rest.indexOf(`--${name}`); return i >= 0 ? rest[i + 1] : undefined; };
  if (!title?.startsWith('File:') || !slug || !/^[a-z0-9-]+$/.test(slug)) {
    console.error('usage: pnpm fieldnote:import "File:Some photo.jpg" <fieldnote-slug> [--n 1] [--photographer "Name"]');
    process.exit(2);
  }
  const n = Number(flag('n') ?? 1);
  const api = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({
    action: 'query', titles: title, prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '2000', format: 'json', formatversion: '2',
  });
  const info = (await getJson(api)).query.pages[0]?.imageinfo?.[0];
  if (!info) throw new Error(`${title} not found on Commons`);

  const credit = creditFromCommons(info.extmetadata, info.descriptionurl, flag('photographer'));
  const url: string = info.width > 2000 ? info.thumburl : info.url;
  const ext = path.extname(new URL(url).pathname).toLowerCase().replace('.jpeg', '.jpg');
  if (!['.jpg', '.png'].includes(ext)) throw new Error(`${title}: only JPEG and PNG are supported (got ${ext || 'unknown'})`);

  let data: Buffer | undefined;
  for (let i = 0; i < 5 && !data; i++) {
    const r = await fetch(url, { headers: UA });
    if (r.status === 429) { await sleep(8000 * (i + 1)); continue; }
    if (!r.ok) throw new Error(`download failed: ${r.status}`);
    data = Buffer.from(await r.arrayBuffer());
  }
  if (!data) throw new Error('download kept being rate limited');

  const rel = `fieldnotes/${slug}/${n}${ext}`;
  const abs = path.join('public', rel);
  mkdirSync(path.dirname(abs), { recursive: true });
  writeFileSync(abs, data);
  const { width, height } = readImageSize(abs);

  const desc = String(info.extmetadata?.ImageDescription?.value ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  console.log(`# Commons description (for reference, not for copying): ${desc.slice(0, 200)}`);
  console.log(`  - file: ${rel}
    alt: TODO describe what the photograph shows
    width: ${width}
    height: ${height}
    credit:
      photographer: ${JSON.stringify(credit.photographer)}
      source: ${credit.source}
      licence: ${credit.licence}
      licenceUrl: ${credit.licenceUrl ?? 'null'}
      attribution: ${JSON.stringify(credit.attribution)}`);
}

main().catch(e => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
