# Licensing and provenance

Every element of the 2026 in review Reel, with its origin and the basis for using it. The file-level inventory, with SHA-256 checksums, is in [asset-manifest.csv](asset-manifest.csv).

| Element | Origin | Basis for use |
|---|---|---|
| Product photographs (31 pieces) | Formanova's public storefront (Shopify CDN), original listing files | Formanova's own imagery of Formanova's own pieces |
| Wordmark | Formanova storefront header (transparent PNG) | Formanova's own brand mark, unaltered |
| Typefaces | Google Fonts repository (unmodified) | SIL Open Font License 1.1 |
| Music and sound design | Created for this film by `Content/Production/scripts/synth-score.mjs` | Original work; no third-party material |
| Design, shapes and motion | Drawn in code (scalloped plates, rosettes, arches, sparkles) | Original work |
| Statistics | Counted from the owner's Shopify product export (not committed) | See [caption.md](caption.md#claims-and-evidence) |
| Voiceover, stock footage, generated imagery | None | — |

## The format

The Reel borrows the general idea of an end-of-year recap: bold colour cards, big numbers and ranked lists, changing on the beat. It uses no logo, name, typeface, colour scheme or artwork of any streaming service, and it does not call itself "Wrapped".

## Photography

Photographs are stored unaltered in `Content/Production/assets/products/` and are never retouched, recoloured or regenerated. The film crops, scales and moves them inside tiles, circles and an arch frame; nothing is drawn over a photograph.

## Music

A 120 BPM jazz-house track in D major, generated deterministically:
- **Instruments:** an FM electric piano, a plucked bass, a house kick, claps, hi-hats and a shaker, an oud (plucked-string synthesis) and the surface crackle of a record.
- **Arrangement:** the intro plays as if from a record, muffled until the first card change. The oud hook enters with the countries card. The band drops out under the piece of the year, over a hijaz-coloured run, and the summary lands home on D.
- **Sync:** an accent on every card change, typing under the web address and ticks under the counting numbers.

Every sound is synthesised; **no samples, loops, sample libraries, AI music services or recordings were used**. The master is `yir-2026-score.wav` in `Content/Production/assets/audio/` (48 kHz, 24-bit, −14 LUFS, true peak at or below −1.2 dBTP).

## The copy without music

`formanova-2026-in-review-36s-no-music.mp4` is the same picture over a silent track, for adding a sound from Instagram's own audio library when posting. A sound added that way is used under Instagram's music terms and stays on Instagram; it is not part of any file here. A Reel that uses a library song generally can't be boosted or run as an ad, so paid use should take the version with the original track.

## Typefaces

Playfair Display (numbers and headlines, roman and italic) and EB Garamond (labels and lines, roman and italic), both under the SIL Open Font License 1.1; licence texts are in `Content/Production/assets/fonts/`.

## This repository

It contains proprietary brand material. No open-source licence is granted.
