#!/usr/bin/env node
// Measure a font from public/fonts at one or more variation instances.
// Usage: node measure.cjs <font.ttf> [axis=value,axis=value ...]
// Prints x-height, cap height and the advance widths of n and o as fractions of the em.
// Run from the project root so fontkit resolves from node_modules.
const fontkit = require(require.resolve('fontkit', { paths: [process.cwd()] }));

const [file, ...instances] = process.argv.slice(2);
if (!file) { console.error('usage: node measure.cjs <font.ttf> [axis=value,...]'); process.exit(1); }
const font = fontkit.openSync(file);
const em = font.unitsPerEm;
const axes = Object.entries(font.variationAxes ?? {}).map(([t, a]) => `${t} ${a.min}–${a.max} (default ${a.default})`);
console.log(`${font.familyName} · ${em} units per em · axes: ${axes.join(', ') || 'none'}`);

const parse = s => Object.fromEntries(s.split(',').filter(Boolean).map(p => { const [k, v] = p.split('='); return [k, Number(v)]; }));
for (const spec of instances.length ? instances : ['']) {
  const f = spec ? font.getVariation(parse(spec)) : font;
  const g = c => f.glyphForCodePoint(c.codePointAt(0));
  const r = n => (n / em).toFixed(3);
  console.log(`${spec || 'default instance'}: x-height ${r(g('x').bbox.maxY)} · cap height ${r(g('H').bbox.maxY)} · n advance ${r(g('n').advanceWidth)} · o advance ${r(g('o').advanceWidth)}`);
}
