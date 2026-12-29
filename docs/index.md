---
title: Eixample, a free SF Pro alternative with condensed and expanded Inter
description: Free variable font based on Inter, with condensed, compressed and expanded widths like SF Pro. For websites, apps and print in Latin, Cyrillic and Greek.
canonical_url: https://eixample.typedump.com/
last_updated: 2026-12-29
---

# Eixample

> Eixample adds a width axis to Inter, from UltraCompressed 30 to UltraExpanded 150, with weights 100 to 900, optical sizes and 49 alternates. Free under the SIL Open Font License.

Eixample is a variable font by Stas Polyakov, based on Inter by Rasmus Andersson. Version 1.072.

## Pages

- [Eixample](https://eixample.typedump.com/): specimens, a tester and downloads
- [The same page in Markdown](https://eixample.typedump.com/index.md): this file and the questions
- [GitHub](https://github.com/plkv/eixample): fonts, releases and issues
- [Inter](https://rsms.me/inter/): the typeface Eixample is based on
- [SIL Open Font License](https://openfontlicense.org): the license

## Compared with SF Pro and Inter

- SF Pro (San Francisco) is the system font of Apple platforms, in 4 widths. Apple licenses it for mock-ups of apps on its own platforms, and the license leaves out websites and embedding. Eixample is under the SIL Open Font License, so websites, Android, Windows and print are fine.
- Both fonts use widths from 30 to 150. SF Pro Compressed is 47, Condensed is 60 and Expanded is 132, and the same values in Eixample are the closest match. The letters follow Inter, so text comes out a little wider.
- Inter comes in one width, and Inter Tight only changes the spacing. Eixample keeps the drawing of Inter and adds condensed and expanded widths and 6 sets of alternates.
- SF Pro has italics, a rounded variant and more symbols, and Inter has italics. Eixample has upright styles only.

## Axes

- Width (wdth): 30 to 150. Named styles at UltraCompressed 30, Compressed 62.5, Condensed 75, SemiCondensed 87.5, Normal 100, SemiExpanded 112.5, Expanded 125, ExtraExpanded 133, UltraExpanded 150.
- Weight (wght): 100 to 900, Thin to Black.
- Optical size (opsz): 6 to 80. 14 is the Text drawing, 32 is the Display drawing.

## Alternates

- Alternate R: cv15. The leg starts at the stem.
- Bends: ss09. Bent ends on f, g, j, l, r, t, y, J, Q, Cyrillic б and the figure 1, and on the double-storey a (cv11).
- Single letters: cv16 is a double-storey g, cv17 a redrawn tail on Q, cv18 to cv25 are Bends for one letter at a time.
- Arches: ss11. Round n, m, r, u, п, w and ŋ and a round tail on y and у. By letter: cv26 n and m, cv28 r, cv06 u, cv29 п, cv30 w, cv31 y and g.
- Bowls: ss12. Everything in ss11, and a, b, d, p, q and g without the spur at the stem.
- Cuts: flat apexes on A, K, M, N, V, W, v, w, y and k. In testing, shipped in a separate file.
- Other sets: ss01 open digits, ss02 disambiguation, ss03 round quotes and commas, ss04 disambiguation without slashed zero, ss05 circled characters, ss06 squared characters, ss07 square punctuation, ss08 square quotes, cv01 to cv14 single-letter alternates such as a double-storey a (cv11).

## Coverage

Latin, Cyrillic and Greek, 3274 glyphs.

## Files

- Eixample-1.072.zip: the variable TTF and 6 WOFF2 files for websites. Full, Latin Extended, Latin and Cyrillic, Latin and Greek, Latin, and Latin at width 100 only. Every file has the alternate R, Bends, Arches and Bowls.
- Eixample-Static-1.072.zip: 162 static TTF files for apps that cannot read variable fonts. The family name is Eixample Static.

## License

SIL Open Font License 1.1. Free for commercial use, embedding and modification. The font files cannot be sold on their own, and modified versions stay under the OFL with a name of their own.

## Use in CSS

```css
@font-face {
  font-family: "Eixample";
  src: url("Eixample-Full.woff2") format("woff2");
  font-weight: 100 900;
  font-stretch: 30% 150%;
}
h1 { font-family: "Eixample"; font-stretch: 62.5%; font-weight: 800; }
.bends { font-feature-settings: "ss09"; }
```

## Questions

### Is Eixample free?

Yes. Eixample is released under the SIL Open Font License 1.1, so you can use it in commercial work, embed it in apps and websites, and change it. The font files cannot be sold on their own, and changed versions stay under the same license with a name of their own.

### Can I use Eixample instead of SF Pro?

Yes. Apple licenses SF Pro, also known as San Francisco, for mock-ups of apps on its own platforms, and that license leaves out websites and embedding. Eixample is a free alternative for websites, apps on any system, print and commercial work.

### Do the widths match SF Pro?

The scale is the same, from 30 to 150. SF Pro Compressed is 47, Condensed is 60 and Expanded is 132, so set the same number in Eixample. The letters follow Inter, so text comes out a little wider than in San Francisco.

### How is Eixample different from Inter?

Inter comes in one width, and Inter Tight only changes the spacing. Eixample keeps the drawing and adds a width axis from 30 to 150, so you get a condensed, a compressed and an expanded Inter in one file. It also adds 6 sets of alternates: the alternate R, Bends, Arches, Bowls, Round capitals and Cuts.

### Which widths does Eixample have?

Any width from 30 to 150. The named styles are UltraCompressed 30, Compressed 62.5, Condensed 75, SemiCondensed 87.5, Normal 100, SemiExpanded 112.5, Expanded 125, ExtraExpanded 133 and UltraExpanded 150, each in 9 weights from Thin to Black.

### Which languages does Eixample support?

Latin, Cyrillic and Greek, 3274 glyphs in total, with figures, fractions, arrows and the punctuation of each script.

### How do I turn on Bends, Arches, Bowls or the alternate R?

Bends is stylistic set ss09, Arches is ss11, Bowls is ss12, and the alternate R is character variant cv15. Bowls already includes Arches. Round capitals are ss13 and work with either. In CSS write font-feature-settings: "ss09" or "cv15". Design apps show them in their OpenType panel.

### Who made Eixample?

Stas Polyakov drew the width axis and the alternates on top of Inter by Rasmus Andersson.
