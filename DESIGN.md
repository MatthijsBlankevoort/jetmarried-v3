---
name: Jet married
description: Champagne wedding site for Mariëtte Boot, trouwambtenaar on Texel. The page is one length of bridal veil.
colors:
  champagne: "#f7efe2"
  champagne-deep: "#ead9bb"
  ink: "#1d1812"
  muted: "#5c5142"
  gold: "#cba35c"
typography:
  display: "Tenor Sans, Optima, sans-serif"
  body: "Hanken Grotesk, system-ui, sans-serif"
---

# Design system: Jet married

The tokens live in `:root` in `src/layouts/Layout.astro`. That file is the source of truth; this one explains the choices.

## The idea

A sheer bridal veil hangs over the opening photo and is drawn aside while you scroll. Its train turns into the champagne page. Everything below stands on that same fabric: **photos dissolve into it, dark text stands on it.**

The mood is chic, calm and personal. Subtle beats spectacular.

## Colour

- **Champagne** is the page. It must equal `GROUND` in `src/scripts/veil.ts`, because the fabric turns into it.
- **Ink** is all text, the buttons and the lines. **Muted** is for dates, names under messages and side notes.
- **Gold** comes from the logo. It fills a button on hover, marks a focused field and colours a selection. It is never a text colour: the contrast on champagne is too low.
- White text exists only in the header over the opening photo.

## Type

Tenor Sans for headings, messages and Mariëtte's own words. Hanken Grotesk for everything you read or click. One weight for headings, no italics, no capitals, no letter-spaced labels.

| Token | Use |
| --- | --- |
| `--text-statement` | the large sentences and the names of the steps |
| `--text-section` | section headings |
| `--text-title` | titles inside a section |
| `--text-letter` | Mariëtte's own words and the first paragraph of a story |

## Layout

- `--edge` is the side margin below the opening. It equals `--gutter` until the page stops growing at 1680px.
- Neighbours share a grid: equal columns, equal type sizes, and rows that line up (`subgrid`). No staggered or offset blocks.
- Corners are square. No cards, no shadows.
- Below 820px everything is one column.

## Sections

- **Opening** (`Hero.astro`, `veil.ts`): approved, leave it as it is.
- **Ceremonies** (`Services.astro`): the photo stays on the right while the texts pass on the left; the next photo rises through the previous one. This is the only scroll effect below the opening.
- **Mariëtte** (`About.astro`): her portrait dissolves on all sides, her name lies over its lower edge, her words are set as a letter.
- **Steps** (`Werkwijze.astro`): set like a printed wedding programme, names against one central axis, closed by the button to the form.
- **Texel** (`Planning.astro`): a full-width photo that dissolves at the top and bottom.
- **Messages**: a line, the names, then the words, in equal columns.
- **Blog** (`BlogCard.astro`): photo, date, title, excerpt, in equal columns with shared rows.

Add `data-fabric` to a homepage section to show the folds of the veil behind it.

## Motion

The veil moves slowly on its own. With `prefers-reduced-motion` it stands still and every ceremony shows its own photo in place. Without WebGL the opening falls back to a gradient.

## Do not

- Put text on a darkened photo.
- Add a second scroll effect.
- Number steps in columns, or put icons in tiles.
- Invent messages, figures or facts.
