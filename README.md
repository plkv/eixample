<a href="https://eixample.typedump.com/"><img src="images/cover.png" alt="The word Eixample as 8 letters in 8 city blocks with cut corners" width="100%"></a>

# Eixample

Eixample is a free variable typeface based on [Inter](https://rsms.me/inter/). It adds a width axis from 30 to 150, so one file covers condensed, compressed, normal and expanded type. That makes it a free alternative to SF Pro, Apple's San Francisco, for websites, Android, Windows and print.

**[Download Eixample 1.074](https://github.com/plkv/eixample/releases/download/v1.074/Eixample-1.074.zip)** or [try it on the specimen page](https://eixample.typedump.com/)

## Widths

<img src="images/widths.png" alt="Avinguda Diagonal set in 9 widths of Eixample: UltraCompressed 30, Compressed 62.5, Condensed 75, SemiCondensed 87.5, Normal 100, SemiExpanded 112.5, Expanded 125, ExtraExpanded 133 and UltraExpanded 150" width="100%">

Every value between 30 and 150 works. Each width has weights from Thin 100 to Black 900 and optical sizes from 6 to 96.

## Alternates

<img src="images/alternates.png" alt="Default letters beside the alternates of Eixample: Bends with curved ends, Round without spurs and Round capitals" width="100%">

| Set | Feature | What it changes |
| --- | --- | --- |
| Bends | `ss09` | Bent ends on f, g, j, l, r, t, y, J, Q, б and 1, and on the a |
| Round | `ss12` | a, b, d, g, p and q without the spur, round n, m, п, r, u and w, and a round tail on y, close to Bauhaus lettering |
| Round capitals | `ss13` | N, A, Y, M and W drawn from the curves of U, for Latin and Cyrillic |
| Branched R | `cv15` | The R of Inter, its leg leaves the bowl |

Every letter also has a switch of its own, from `cv15` to `cv41`, named the same way: Bent a, Round a. The sets of Inter, such as open digits `ss01` and a single-storey a `cv11`, are here too.

## Languages

<img src="images/languages.png" alt="Barcelona written in Latin, Cyrillic and Greek in Eixample" width="100%">

Latin with Vietnamese, Cyrillic and Greek, 3318 glyphs.

## Compared with SF Pro and Inter

| | Eixample | SF Pro | Inter |
| --- | --- | --- | --- |
| Widths | Any value from 30 to 150 | Compressed 47, Condensed 60, Regular 100, Expanded 132 | Normal only |
| Weights | 100 to 900 | 9 | 100 to 900 |
| Optical sizes | Yes | Yes | Yes |
| Italics | No | Yes | Yes |
| Scripts | Latin, Cyrillic, Greek | Latin, Cyrillic, Greek | Latin, Cyrillic, Greek |
| Websites | Yes | Left out by [Apple's license](https://developer.apple.com/fonts/) | Yes |
| License | SIL Open Font License | Apple | SIL Open Font License |

To replace SF Pro Condensed, Compressed or Expanded, use the same width value in Eixample. The letters follow Inter, so text comes out a little wider.

## Files

| File | For | Size |
| --- | --- | --- |
| [`fonts/Eixample.ttf`](fonts/Eixample.ttf) | Your computer, every style in one file | 8.6 MB |
| [`fonts/web/Eixample-Full.woff2`](fonts/web/Eixample-Full.woff2) | Websites. Every width, weight and language | 3.8 MB |
| [`fonts/web/Eixample-Latin-Extended.woff2`](fonts/web/Eixample-Latin-Extended.woff2) | Websites. Polish, Czech, Turkish, Vietnamese | 2.4 MB |
| [`fonts/web/Eixample-Latin-Cyrillic.woff2`](fonts/web/Eixample-Latin-Cyrillic.woff2) | Websites. Russian, Ukrainian, Bulgarian, Serbian | 1.5 MB |
| [`fonts/web/Eixample-Latin-Greek.woff2`](fonts/web/Eixample-Latin-Greek.woff2) | Websites. Modern Greek | 1.4 MB |
| [`fonts/web/Eixample-Latin.woff2`](fonts/web/Eixample-Latin.woff2) | Websites. English, Spanish, French, German | 1.2 MB |
| [`fonts/web/Eixample-Latin-Normal.woff2`](fonts/web/Eixample-Latin-Normal.woff2) | Websites. Latin, every weight at width 100 | 0.2 MB |
| [`Eixample-Static-1.074.zip`](https://github.com/plkv/eixample/releases/download/v1.074/Eixample-Static-1.074.zip) | Apps that cannot read variable fonts, 162 styles | 62.0 MB |

Each web file has its own Latin and punctuation, so a site needs only one.

```css
@font-face {
  font-family: "Eixample";
  src: url("Eixample-Latin.woff2") format("woff2");
  font-weight: 100 900;
  font-stretch: 30% 150%;
}

h1 { font: 800 64px "Eixample"; font-stretch: 75%; }
.bowls { font-feature-settings: "ss12"; }
```

## License

[SIL Open Font License 1.1](LICENSE.txt). Eixample is free for commercial work, websites, apps and print. It can be changed and embedded, and it cannot be sold on its own.

The width axis and the alternates are by Stas Polyakov. Inter is by Rasmus Andersson.
