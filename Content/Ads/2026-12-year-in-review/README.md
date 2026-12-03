# 2026 in review · The Year in Pieces

One 36-second vertical Reel in English, in the card-by-card style of end-of-year app recaps:
- bold cards with big counting numbers and ranked lists, drawn only in Formanova's palette: espresso, walnut, cream, peach, copper and wordmark gold;
- antique motifs throughout: scalloped plates, rosettes and the storefront arch;
- every card holds for 4 to 6 seconds, so each header can be read;
- an original 120 BPM jazz-house track, with every card change on the beat.

A second copy has no music, for adding a trending sound in Instagram (see [Music](#music-our-track-or-a-trending-sound)).

<table>
<tr>
<td align="center" width="40%" valign="top">
<a href="creative-01-2026-in-review/final/formanova-2026-in-review-36s.mp4"><img src="creative-01-2026-in-review/cover.jpg" width="260" alt="Summary card: the gold FormaNova wordmark over 2026 in pieces, with four tiles: 283 pieces, 14 countries, 231 found new homes and porcelain at number one, then Thank you for being part of our first year and formanovavintage.com"></a>
<br><b>Formanova 2026 in review</b>
<br><sub>Organic Reel · English · 36 s</sub>
<br><a href="creative-01-2026-in-review/final/formanova-2026-in-review-36s.mp4">MP4</a> · <a href="creative-01-2026-in-review/final/formanova-2026-in-review-36s-no-music.mp4">MP4 without music</a> · <a href="creative-01-2026-in-review/contact-sheet.jpg">Contact sheet</a> · <a href="caption.md">Caption</a>
</td>
<td valign="top">

| Time | Card | On screen |
|---|---|---|
| 0.0 s | Intro (espresso) | "The Year in Pieces" · **2026** · "our first year, in numbers" |
| 4.0 s | First year online (walnut) | **2026** "Our first year online", the address typed into a browser bar |
| 8.0 s | Pieces (cream) | **283** "pieces listed", "from Murano glass to Sèvres porcelain", a moving strip of pieces |
| 12.0 s | Countries (ink) | **14** countries, all 14 named, "#1 Italy · 31 pieces" |
| 17.0 s | Top categories (peach) | 1 Porcelain (95) · 2 Vases (66) · 3 Statues (33) · favourite style: Bleu Blanc (58) |
| 22.0 s | Found new homes (copper) | **231** "pieces found new homes", "that's more than 4 in every 5", a wall of 19 sold pieces and "+212 more" |
| 26.0 s | Piece of the year (espresso) | "Our crown jewel": the Large Jardinière, 24K gold-plated, in a gold arch |
| 30.0 s | Summary (ink) | Wordmark, "2026 in pieces", the four headline numbers, "Thank you for being part of our first year.", formanovavintage.com |

</td>
</tr>
</table>

## The numbers

The numbers come from the owner's Shopify product export of 3 December 2026. Following the owner's rule, every draft has sold. One empty placeholder is left out. The export is not committed because it holds private business data; the counts and the rules behind them are in `Content/Production/src/data/campaigns/2026-12-year-in-review.json` and [caption.md](caption.md#claims-and-evidence).

## Music: our track or a trending sound

| File | Sound | Use it when |
|---|---|---|
| `formanova-2026-in-review-36s.mp4` | Our own jazz-house track (electric piano, oud and a vinyl crackle), cut to the cards | You want the film exactly as designed, or you will boost the Reel or run it as an ad |
| `formanova-2026-in-review-36s-no-music.mp4` | None (a silent track) | You add a trending sound in Instagram |

A trending sound cannot be put inside the file. The songs are copyrighted, and Instagram only links a Reel to a trending sound (and shows it on that sound's page) when the sound is added in the app.

**Adding a trending sound**
1. Upload the no-music MP4 as a new Reel and tap the music note.
2. Search the sound, then choose the part to use (usually the hook).
3. If the sound you want doesn't appear, your account doesn't have it; post the main MP4 instead.

**Shortlist (late-November trend roundups, checked 3 December 2026)**

| Sound | Why it fits |
|---|---|
| "Time" by Pink Floyd | The look-how-far-we've-come trend; a 1973 classic about time, for a vintage shop looking back on its first year |
| "Espresso" by Sabrina Carpenter | Bright and playful, and it shares its name with the brand's darkest colour |
| "Last Christmas" by Wham! | The seasonal December pick |

Trends move quickly: before posting, check for the trending arrow (↗) next to the sound in Instagram's audio list. A Reel that uses a song from Instagram's library generally can't be boosted or run as an ad. For that, use the main MP4.

## Posting

1. Post as a Reel with the English caption in [caption.md](caption.md), and share it to your Story.
2. Use the summary card as the Reel cover (`creative-01-2026-in-review/cover.jpg`, frame 1065). It is the frame people screenshot.
3. The jardinière stays the "crown jewel" even if it sells, but don't describe it as available without checking first.

## In this folder

| File | Contents |
|---|---|
| [caption.md](caption.md) | English and Arabic captions; claims and evidence |
| [licensing.md](licensing.md) | Rights and provenance |
| [asset-manifest.csv](asset-manifest.csv) | Every asset used, with SHA-256, source, price and availability at the check |
| [deliverables.json](deliverables.json) | The technical spec CI validates |
| [qa/safe-zone-check.jpg](qa/safe-zone-check.jpg) | Every card under the Reels interface overlay |

## Deliverables and QA

| | |
|---|---|
| Files | `creative-01-2026-in-review/final/formanova-2026-in-review-36s.mp4` (8.8 MB) and `formanova-2026-in-review-36s-no-music.mp4` (7.3 MB), the same picture |
| Video | H.264 High, yuv420p, BT.709, 1080 × 1920, 30 fps, 1080 frames; container, video and audio exactly 36.000 s |
| Audio | AAC-LC 48 kHz stereo · −14.0 LUFS · −1.5 dBTP (the no-music copy carries a silent track) |
| Checks | No black frames, silences or static segments (`blackdetect`, `silencedetect` at −50 dB, `freezedetect` at 0.5 s); all copy and photographs inside y 270–1250 px and x 80–1000 px |

**SHA-256**

```
0e49d764779f2f7fdce02c121421fe532b759bcca1bb14cfc1d90da1a26ae7c0  creative-01-2026-in-review/final/formanova-2026-in-review-36s.mp4
569569925c0beb2414cc91363ad1b8a9617ba44519a4fa7b5f4ada3a7ed4e04f  creative-01-2026-in-review/final/formanova-2026-in-review-36s-no-music.mp4
```
