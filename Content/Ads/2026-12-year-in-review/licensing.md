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

A 120 BPM score in D major, generated deterministically:
- **Instruments:** marimba, bass, kick, finger snaps, hi-hats and a darbuka line on the Maqsum rhythm.
- **Sync:** an accent on every card change and ticks under the counting numbers.
- **Ending:** a resolution to D major on the summary card.

Every sound is synthesised; **no samples, loops, sample libraries, AI music services or recordings were used**. The master is `yir-2026-score.wav` in `Content/Production/assets/audio/` (48 kHz, 24-bit, −14 LUFS, true peak at or below −1.2 dBTP).

## Typefaces

Playfair Display (numbers and headlines, roman and italic) and EB Garamond (labels and lines, roman and italic), both under the SIL Open Font License 1.1; licence texts are in `Content/Production/assets/fonts/`.

## This repository

It contains proprietary brand material. No open-source licence is granted.
