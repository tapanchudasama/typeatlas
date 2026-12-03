#!/usr/bin/env python3
"""Check that every double-quoted passage in a story appears word for word in a saved source.

Usage: python3 check_quotes.py content/stories/<slug>.md <dir-of-saved-sources>
Exit code 1 if any quote is not found. Whitespace and curly/straight quote marks are normalised;
wording, punctuation inside the quote and capitalisation are not.
"""
import pathlib, re, sys

def norm(s: str) -> str:
    s = s.replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"')
    return re.sub(r'\s+', ' ', s).strip()

def main() -> int:
    if len(sys.argv) != 3:
        print(__doc__); return 2
    story, src_dir = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    text = story.read_text(encoding='utf-8')
    body = text.split('\n---\n', 1)[1] if text.startswith('---') else text
    body = re.sub(r'^\[\^[\w-]+\]:.*$', '', body, flags=re.M)        # footnote lines
    body = re.sub(r'`[^`]*`', '', body)                               # inline code
    quotes = [q for q in re.findall(r'["“]([^"”]{3,})["”]', body)]
    sources = {p.name: norm(p.read_text(encoding='utf-8', errors='replace')) for p in src_dir.rglob('*') if p.is_file()}
    if not sources:
        print(f'no source files in {src_dir}'); return 2
    missing = 0
    for q in quotes:
        # A quote ending a sentence may drop the source's final full stop or comma.
        needle = norm(q).rstrip('.,')
        hit = next((name for name, s in sources.items() if needle in s), None)
        print(f'{"OK  " if hit else "MISS"} "{q}"' + (f'  <- {hit}' if hit else ''))
        missing += hit is None
    print(f'{len(quotes)} quote(s), {missing} not found')
    return 1 if missing else 0

if __name__ == '__main__':
    sys.exit(main())
