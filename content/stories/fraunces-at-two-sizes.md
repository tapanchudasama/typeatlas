---
slug: fraunces-at-two-sizes
title: Fraunces at two sizes
standfirst: One font file, drawn to change shape as it grows. What the optical size axis does, measured.
byline: Typeatlas
published: 2026-12-03
series: typeface-stories
typefaces: [fraunces]
---
Most fonts are one drawing, scaled up and down. Fraunces is not. Its optical size axis, `opsz`, runs from 9 to 144, and its designers tied four things to it: contrast, x-height, spacing and the width of the letters. As the optical size goes down, "the x-height increases, spacing opens up, and the characters expand in width."[^readme]

## What changes, in numbers

We measured the font file in our catalogue at weight 400, at both ends of the axis.[^measured] At optical size 9 the lowercase x is 0.470 of the em tall; at 144 it is 0.434. The n is 0.620 of the em wide at size 9 and 0.498 at 144, about a fifth narrower.

So the small setting is taller, wider and more open, and the large setting is tighter and finer. MDN describes the general idea: small text is often drawn with thicker strokes and larger serifs, and large text more delicately, with more contrast between thick and thin strokes.[^mdn]

## Wonky only when it is big

Fraunces has a second switch, `WONK`, which swaps in odder letters such as the leaning n, m and h of the roman.[^readme] The designers say these shapes suit display use but are "less desirable for more continuous reading", so at optical sizes of 18 and below the wonky letters are turned off.[^readme]

## On the web

You do not have to pick the size yourself. Browsers turn optical sizing on by default for any font with an `opsz` axis, and the CSS property `font-optical-sizing` turns it off.[^mdn] Set Fraunces at 14 pixels and you get the open text drawing; set it at 120 and you get the display one, from the same file.

[^readme]: Undercase Type, Fraunces README, https://github.com/undercasetype/Fraunces/blob/master/README.md
[^measured]: Measured by Typeatlas from the Fraunces font file distributed by Google Fonts, https://github.com/google/fonts/tree/main/ofl/fraunces
[^mdn]: MDN Web Docs, font-optical-sizing, https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-optical-sizing
