---
title: Eixample, a free SF Pro alternative with condensed and expanded Inter
description: Free variable font based on Inter, with condensed, compressed and expanded widths like SF Pro. For websites, apps and print in Latin, Cyrillic and Greek.
canonical_url: https://eixample.typedump.com/
last_updated: 2026-12-31
---

# Eixample

> Eixample adds a width axis to Inter, from UltraCompressed 30 to UltraExpanded 150, with weights 100 to 900, optical sizes and 49 alternates. Free under the SIL Open Font License.

Eixample is a variable font by Stas Polyakov, based on Inter by Rasmus Andersson. Version 1.075.

## Pages

- [Eixample](https://eixample.typedump.com/): specimens, a tester and downloads
- [The same page in Markdown](https://eixample.typedump.com/index.md): this file and the questions
- [GitHub](https://github.com/plkv/eixample): fonts, releases and issues
- [Inter](https://rsms.me/inter/): the typeface Eixample is based on
- [SIL Open Font License](https://openfontlicense.org): the license

## Compared with SF Pro and Inter

- SF Pro (San Francisco) is the system font of Apple platforms, in 4 widths. Apple licenses it for mock-ups of apps on its own platforms, and the license leaves out websites and embedding. Eixample is under the SIL Open Font License, so websites, Android, Windows and print are fine.
- Both fonts use widths from 30 to 150. SF Pro Compressed is 47, Condensed is 60 and Expanded is 132, and the same values in Eixample are the closest match. The letters follow Inter, so text comes out a little wider.
- Inter comes in one width, and Inter Tight only changes the spacing. Eixample keeps the drawing of Inter and adds condensed and expanded widths and 4 sets of alternates.
- SF Pro has italics, a rounded variant and more symbols, and Inter has italics. Eixample has upright styles only.

## Axes

- Width (wdth): 30 to 150. Named styles at Compressed 62.5, Condensed 75, Normal 100, Expanded 125.
- Weight (wght): 100 to 900, Thin to Black.
- Optical size (opsz): 6 to 96. 14 is the Text drawing, 32 is the Display drawing.

## Alternates

- Bends: ss09. Bent ends on J, Q, a, f, g, j, l, r, t, y, Cyrillic б and the figure 1. By letter: cv24 J, cv17 Q, cv21 a, cv22 f, cv37 g, cv23 j, cv25 l, cv19 r, cv18 t, cv20 y.
- Round: ss12. a, b, d, g, p and q without the spur at the stem, round n, m, п, ŋ, r, u and w, and a round tail on y and у. By letter: cv39 a, cv36 b, d, p and q, cv38 g, cv26 n, m and п, cv28 r, cv06 u, cv30 w, cv31 y.
- Straight y: cv40. y and у end in a level cut instead of a tail.
- Branched K, Ж: cv41. The K, k, к, К, ж and Ж of Inter. Without it both diagonals meet at the stem, and above width 100 the Cyrillic letters grow a short bar.
- Round capitals: ss13. By letter: cv33 A, cv35 M and W, cv32 N, cv34 Y.
- Branched R: cv15. The R of Inter. Without it the leg starts at the stem. Double-storey g: cv16.
- Cuts: flat apexes on A, K, M, N, V, W, v, w, y and k. In testing, shipped in a separate file.
- From Inter: cv01 alternate one, cv02 open four, cv03 open six, cv04 open nine, cv05 l with tail, cv07 alternate sharp s, cv08 I with serif, cv09 flat-top three, cv10 G with spur, cv11 single-storey a, cv12 compact f, cv13 compact t, cv14 capital sharp S, ss01 open digits, ss02 disambiguation, ss04 disambiguation with a plain zero, ss05 circled, ss06 squared.
- Punctuation, from Inter: ss03 round quotes and commas, ss08 square quotes, ss07 square punctuation.

## Coverage

Latin, Cyrillic and Greek, 3318 glyphs.

## Files

- Eixample-1.075.zip: the variable TTF and 6 WOFF2 files for websites. Full, Latin Extended, Latin and Cyrillic, Latin and Greek, Latin, and Latin at width 100 only. Every file has Bends, Round and Round capitals.
- Eixample-Static-1.075.zip: 162 static TTF files for apps that cannot read variable fonts. The family name is Eixample Static.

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

Inter comes in one width, and Inter Tight only changes the spacing. Eixample keeps the drawing and adds a width axis from 30 to 150, so you get a condensed, a compressed and an expanded Inter in one file. In K, Ж and R the legs start at the stem. It also adds 4 sets of alternates: Bends, Round, Round capitals and Cuts.

### Which widths does Eixample have?

Any width from 30 to 150. The named styles are Compressed 62.5, Condensed 75, Normal 100 and Expanded 125, each in 9 weights from Thin to Black.

### Which languages does Eixample support?

Latin, Cyrillic and Greek, 3318 glyphs in total, with figures, fractions, arrows and the punctuation of each script.

### How do I turn on Bends, Round or the R of Inter?

Bends is stylistic set ss09, Round is ss12, Round capitals is ss13, and the R of Inter is character variant cv15. Every letter also has a switch of its own. In CSS write font-feature-settings: "ss09" or "cv15". Design apps show them in their OpenType panel.

### Who made Eixample?

Stas Polyakov drew the width axis and the alternates on top of Inter by Rasmus Andersson.
