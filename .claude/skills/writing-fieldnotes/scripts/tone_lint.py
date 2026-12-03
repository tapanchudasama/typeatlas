#!/usr/bin/env python3
"""Flag the countable tone problems in Typeatlas copy (Fieldnotes) (see references/tone.md).

Usage: python3 tone_lint.py content/fieldnotes/<slug>.yaml   (Markdown works too)
Prints one line per finding with its line number; exit code 1 if anything is found.
It cannot judge voice. Do the read-aloud check as well.
"""
import re, sys

WORDS = ['delve', 'seamless', 'seamlessly', 'robust', 'testament', 'elevate', 'elevates', 'captivating', 'stunning',
         'beautiful', 'elegant', 'versatile', 'perfect', 'timeless', 'iconic', 'game-changer', 'journey', 'tapestry',
         'realm', 'landscape', 'unlock', 'harness', 'nuanced', 'meticulous', 'meticulously', 'effortless', 'effortlessly',
         'truly', 'ultimately', 'crucial', 'vital', 'pivotal', 'myriad']
OPENERS = [r'\bin the world of\b', r'\bwhen it comes to\b', r"\blet's (take|dive|look)\b", r'\bin today\'s\b']
CLOSERS = [r'^(ultimately|in the end|at the end of the day|in short|in conclusion)\b']
AMERICAN = {'color': 'colour', 'center': 'centre', 'license': 'licence (noun)', 'organize': 'organise', 'favorite': 'favourite', 'gray': 'grey'}

def body_lines(text, path=''):
    if path.endswith(('.yaml', '.yml')):
        # Only the prose: observation paragraphs, titles and alt text.
        for n, line in enumerate(text.split('\n'), 1):
            m = re.match(r'^\s*(?:- )?(text|title|alt):\s*"?(.*?)"?\s*$', line)
            if m: yield n, m.group(2).replace('\\"', '"')
        return
    lines = text.split('\n')
    start = 0
    if lines and lines[0] == '---':
        start = lines.index('---', 1) + 1
    for n, line in enumerate(lines[start:], start + 1):
        if re.match(r'^\[\^[\w-]+\]:', line):      # footnote definitions are citations, not prose
            continue
        yield n, re.sub(r'`[^`]*`', '', line)       # ignore inline code

def main():
    if len(sys.argv) != 2:
        print(__doc__); return 2
    text = open(sys.argv[1], encoding='utf-8').read()
    found = []
    for n, line in body_lines(text, sys.argv[1]):
        low = line.lower()
        for w in WORDS:
            if re.search(rf'\b{re.escape(w)}\b', low): found.append((n, f'word "{w}"'))
        for p in OPENERS:
            if re.search(p, low): found.append((n, f'stock opener "{re.search(p, low).group(0)}"'))
        if '—' in line or ' -- ' in line: found.append((n, 'em dash (use a comma, full stop or brackets)'))
        if re.search(r"\b(it'?s|is) not (just )?[^.,;]+, (it'?s|but)\b", low) or re.search(r"\bisn'?t just\b", low):
            found.append((n, '"not X, it\'s Y" construction'))
        prose = re.sub(r'\[\^[\w-]+\]', '', line).strip()
        for s in re.split(r'(?<=[.!?])["”’)]*\s+', prose):
            if s.endswith('?') and not s.startswith('>'): found.append((n, f'rhetorical question "{s[:50]}"'))
            words = len(re.findall(r"[\w'’-]+", s))
            if words > 35: found.append((n, f'long sentence ({words} words)'))
            if any(re.match(p, s.lower()) for p in CLOSERS): found.append((n, f'summary opener "{s[:40]}"'))
        if re.search(r'\b(\w+), (\w+),? (and )?(\w+) (letterforms|shapes|forms|design|typeface|feel|curves)\b', low):
            found.append((n, 'three adjectives in a row'))
        for us, uk in AMERICAN.items():
            if re.search(rf'\b{us}(s|ed|ing)?\b', low): found.append((n, f'American spelling "{us}" (use {uk})'))
    for n, msg in found:
        print(f'{sys.argv[1]}:{n}: {msg}')
    print(f'{len(found)} finding(s)')
    return 1 if found else 0

if __name__ == '__main__':
    sys.exit(main())
