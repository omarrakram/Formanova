# 2026 in review · Formanova's year in numbers

One 24-second vertical Reel in the card-by-card style of end-of-year app recaps:
- bold colour cards, big counting numbers and ranked lists;
- drawn in Formanova's own palette and antique motifs (scalloped plates, rosettes, the storefront arch);
- set to an original 120 BPM score, with every card change on the beat.

<table>
<tr>
<td align="center" width="40%" valign="top">
<a href="creative-01-2026-in-review/final/formanova-2026-in-review-24s.mp4"><img src="creative-01-2026-in-review/cover.jpg" width="260" alt="Summary card: the gold FormaNova wordmark over the Arabic 2026 harvest, with four tiles: 69+ one-of-a-kind pieces, 11 countries, 19+ found new homes and porcelain at number one, then the Arabic thank-you line and formanovavintage.com"></a>
<br><b>Formanova 2026 in review</b>
<br><sub>Organic Reel · Egyptian Arabic · 24 s</sub>
<br><a href="creative-01-2026-in-review/final/formanova-2026-in-review-24s.mp4">MP4</a> · <a href="creative-01-2026-in-review/contact-sheet.jpg">Contact sheet</a> · <a href="caption.md">Caption</a>
</td>
<td valign="top">

| Time | Card | On screen |
|---|---|---|
| 0.0 s | Intro (cobalt) | «حصاد فورمانوفا» · **2026** · «سنتنا… في أرقام» |
| 2.5 s | First year online (oxblood) | **2026** «أول سنة لموقعنا», the address typed into a browser bar |
| 5.0 s | Pieces (cream) | **69+** «قطعة فريدة عرضناها السنة دي», a moving strip of pieces |
| 8.0 s | Countries (emerald) | **11** «دولة», the 11 countries, «رقم 1: إيطاليا · 7 قطع» |
| 11.5 s | Top categories (gold) | 1 البورسلين · 2 الفازات · 3 التماثيل والفيجورينز |
| 14.5 s | Found new homes (cobalt) | **19+** «قطعة لقت بيت جديد», a wall of all 19 sold pieces and «وكمان…» |
| 17.5 s | Piece of the year (espresso) | «جوهرة السنة»: the 24K gold-plated jardinière in a gold arch |
| 20.0 s | Summary | Wordmark, the four headline numbers, «شكراً إنكم كنتوا معانا في 2026», formanovavintage.com |

</td>
</tr>
</table>

## The numbers

Every number is counted from the public store catalogue (read on 3 December 2026) and the product checks recorded for this year's campaigns. It is listed piece by piece in `Content/Production/src/data/campaigns/2026-12-year-in-review.json`, and explained in [caption.md](caption.md#claims-and-evidence).

- **Lower bounds.** "69+" pieces and "19+" sold are both lower bounds: pieces that sold and left the store before the first recorded check (30 October) were never counted. Shopify has the full sales total. To show it, change `stats.sold` in `Content/Production/src/creatives/year-in-review/year-in-review.json` and run `npm run render -- YearInReview2026`.
- **Countries** are those named in each piece's title (Murano is Italian, Bohemian is Czech, and so on). Styles such as chinoiserie are not counted as origins.

## Posting

1. Post as a Reel with the caption in [caption.md](caption.md), and share it to your Story.
2. Use the summary card as the Reel cover (`creative-01-2026-in-review/cover.jpg`, frame 705). It is the frame people screenshot.
3. The caption calls the jardinière the piece of the year. That stays true if it sells, but don't describe it as available without checking first.

## In this folder

| File | Contents |
|---|---|
| [caption.md](caption.md) | Arabic and English captions; claims and evidence |
| [licensing.md](licensing.md) | Rights and provenance |
| [asset-manifest.csv](asset-manifest.csv) | Every asset used, with SHA-256, source, price and availability at the check |
| [deliverables.json](deliverables.json) | The technical spec CI validates |
| [qa/safe-zone-check.jpg](qa/safe-zone-check.jpg) | Every card under the Reels interface overlay |

## Deliverables and QA

| | |
|---|---|
| File | `creative-01-2026-in-review/final/formanova-2026-in-review-24s.mp4` (5.4 MB) |
| Video | H.264 High, yuv420p, BT.709, 1080 × 1920, 30 fps, 720 frames; container, video and audio exactly 24.000 s |
| Audio | AAC-LC 48 kHz stereo · −14.2 LUFS · −1.2 dBTP |
| Checks | No black frames, silences or static segments (`blackdetect`, `silencedetect` at −50 dB, `freezedetect` at 0.5 s); all copy and photographs inside y 270–1250 px and x 80–1000 px |

**SHA-256**

```
c65f80753be4aab3507daa694013837a1936e5d37a1ad9e5c6b3d5f2e107873f  creative-01-2026-in-review/final/formanova-2026-in-review-24s.mp4
```
