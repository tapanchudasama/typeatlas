import { existsSync, statSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const files = [
  'public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf',
  'public/fonts/fraunces/OFL.txt',
  'public/fonts/inter-tight/InterTight[wght].ttf',
  'public/fonts/jetbrains-mono/JetBrainsMono[wght].ttf',
];
describe('fonts are present', () => {
  it.each(files)('%s exists and is non-empty', f => {
    expect(existsSync(f)).toBe(true);
    expect(statSync(f).size).toBeGreaterThan(1000);
  });
});
