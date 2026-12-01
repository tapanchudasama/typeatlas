import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { TypefaceContent, type TypefaceContentT } from './schema';

export function loadTypefaces(dir = 'content/typefaces'): TypefaceContentT[] {
  return readdirSync(dir).filter(f => f.endsWith('.yaml')).sort().map(f => {
    const result = TypefaceContent.safeParse(parse(readFileSync(path.join(dir, f), 'utf8')));
    if (!result.success) throw new Error(`${f}: ${JSON.stringify(result.error.issues, null, 2)}`);
    return result.data;
  });
}
