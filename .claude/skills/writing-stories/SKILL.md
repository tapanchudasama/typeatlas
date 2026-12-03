---
name: writing-stories
description: Research and write a Typeatlas Story, the site's sourced editorial articles in content/stories/*.md (histories, anatomy pieces, comparisons, typefaces in use). Use this whenever the user asks to write, draft, add, research, edit or fact-check a story, article, essay, feature or post for Typeatlas, or says things like "write something about Fraunces", "a piece on the ear of the g", "story for The Pairing Desk", "Anatomy of Type entry", "add a story about why monospace fonts…", even if they don't say the word "story". Not for the short Story paragraphs inside a typeface's YAML file, Letter of the Week notes, or pairing sample text.
---

# Writing a Typeatlas Story

A Story is a Markdown file in `content/stories/<slug>.md`. It is validated by `src/content/story.ts`, seeded into the database by `pnpm db:seed`, and shown at `/stories/<slug>` and on the page of every typeface it features. The format reference for editors is `docs/stories.md`; read it if anything below is unclear.

Typeatlas's whole value is that it can be trusted. Readers come because the facts are checked, the credits are right, and nothing is made up. A story that reads well but contains one invented date or a misquoted designer does more harm than no story. So most of the work is research; the writing is the short part.

## 1. Pin down the story

Before researching, settle with the user (or decide, and say so):

- **Angle**: one idea a reader can take away, in a sentence. "Fraunces changes shape as it grows" works; "Everything about Fraunces" does not.
- **Series**: `anatomy` (parts of letters, terms), `typeface-stories` (one typeface's design or history), `type-in-the-wild` (real use, with sources for every credit), `pairing-desk` (two faces together; follow `docs/font-pairing.md`).
- **Featured typefaces**: slugs that exist in `content/typefaces/`. Check with `ls content/typefaces`. A story may feature none.

## 2. Research from primary sources

Rank sources and prefer the top of the list:

1. The typeface's own repository: README, FONTLOG, AUTHORS, DESCRIPTION and METADATA files in `github.com/google/fonts/tree/main/ofl/<family>` or the designer's repo.
2. The designer's or foundry's own site.
3. Standards and reference docs (MDN, W3C, Microsoft OpenType spec) for technical behaviour.
4. Secondary sources (Wikipedia, articles) only for general definitions or context, and say who is speaking.

Fetch text so you can quote it exactly. For GitHub files, use `curl -sL https://raw.githubusercontent.com/<owner>/<repo>/<branch>/<path>` and save the result under `/tmp/story-sources/<slug>/`. MDN pages have raw Markdown at `https://raw.githubusercontent.com/mdn/content/main/files/en-us/<path>/index.md`. A summarising fetch tool paraphrases, so never take a quotation from one. If you can only get a summary, either paraphrase it with the source cited or leave the point out.

Numbers about the fonts we host come from the font files in `public/fonts/`, measured, not remembered. Use the bundled script:

```bash
node .claude/skills/writing-stories/scripts/measure.cjs "public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf" opsz=9,wght=400 opsz=144,wght=400
```

It prints x-height, cap height, and the advance width of n and o, as fractions of the em, at each instance. Cite measurements to the font's upstream source (for example its google/fonts directory) and say "measured by Typeatlas".

Keep a list as you go: every claim, the exact source sentence it rests on, and the URL. Anything that ends up with no line in that list does not go in the story.

Things we never claim (from `docs/font-pairing.md` §7): that a face is "dyslexia-friendly", "more readable on screen" or "better for print" as a categorical fact; serif-for-print, sans-for-screen; any invented numeric threshold. Release years often disagree between sources; if they do, say so or leave the year out.

## 3. Write

Front matter, then the body:

```markdown
---
slug: fraunces-at-two-sizes
title: Fraunces at two sizes
standfirst: One sentence that sets the story up.
byline: <ask the user; never invent a person>
published: YYYY-MM-DD
series: typeface-stories
typefaces: [fraunces]
---
Body. Every claim carries a footnote.[^readme]

## A short section heading

[^readme]: Undercase Type, Fraunces README, https://github.com/undercasetype/Fraunces/blob/master/README.md
```

Footnote lines read `Publisher or author, title, https-URL`. Each footnote must be cited at least once and each citation must have a footnote; the validator refuses the file otherwise. Raw HTML is not rendered, so don't use it.

How it should read:

- Short, concrete sentences in plain English. Say the specific thing: "the n is 0.620 of the em wide at size 9 and 0.498 at 144", not "the letters change noticeably".
- Quote sparingly and exactly, inside straight double quotes, followed by the footnote.
- Our own judgement is allowed when it is labelled as ours ("we think", "to our eye"). A reader must always be able to tell a sourced fact from an opinion.
- 300 to 900 words is a good range. Two to four `##` sections. No conclusion paragraph that repeats the story.
- The site has been told off for AI-sounding copy. Avoid the tells: em-dash asides, "it's not X, it's Y", groups of three adjectives, words like "delve", "robust", "seamless", "testament", "elevate", "captivating", rhetorical questions, and closing lines that sum up or inspire.

If the user hasn't given a byline, put `byline: Typeatlas` and tell them to replace it.

## 4. Check

Run these and fix what they report:

```bash
python3 .claude/skills/writing-stories/scripts/check_quotes.py content/stories/<slug>.md /tmp/story-sources/<slug>
pnpm vitest run tests/content/story.test.ts tests/db/stories.test.ts
```

`check_quotes.py` lists every double-quoted passage in the body and whether it appears word for word in a saved source file. A quote that isn't found is either misquoted or came from a summary; fix it or turn it into a paraphrase. Then run `pnpm test` and `pnpm tsc --noEmit`.

To look at it: `DATABASE_URL= pnpm dev`, then open `http://127.0.0.1:3000/stories/<slug>`. Without the empty `DATABASE_URL` the dev server reads Neon, which won't have the new story until it is seeded.

## 5. Hand over

Tell the user, briefly:

- the angle and the file path;
- a table of every claim with its source, marking quotes that were checked word for word, and any measurement you ran;
- anything you left out because you couldn't source it;
- that the byline needs their name, if it does.

Do not run `pnpm db:seed`, commit or push unless the user asks. Seeding writes to the production database and is their call.
