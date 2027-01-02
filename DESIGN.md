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

A sheer bridal veil hangs over the opening photo and is drawn aside while you scroll. Its train turns into the champagne page. That fabric runs on, softly, to the end of the page: **photos stand in an arch and dissolve into it, dark text stands on it.**

The mood is chic, calm and personal. Subtle beats spectacular.

## Colour

- **Champagne** is the page. It must equal `GROUND` in `src/scripts/veil.ts`, because the fabric turns into it.
- **Ink** is all text and the buttons. **Muted** is for dates, names under messages and side notes.
- **Gold** comes from the logo. It draws the line around the arches and between items, fills a button on hover, marks a focused field and colours a selection. It is never a text colour: the contrast on champagne is too low.
- White text exists only in the header over the opening photo.

## Type

Tenor Sans for headings, messages and Mariëtte's own words. Hanken Grotesk for everything you read or click. One weight for headings, no italics, no capitals, no letter-spaced labels.

| Token | Use |
| --- | --- |
| `--text-statement` | the large sentences |
| `--text-section` | section headings |
| `--text-title` | titles inside a section |
| `--text-letter` | Mariëtte's own words and the first paragraph of a story |

## Layout

- `--edge` is the side margin below the opening. It equals `--gutter` until the page stops growing at 1680px.
- Neighbours share a grid: equal columns, equal type sizes, and rows that line up (`subgrid`). No staggered or offset blocks.
- Photos below the opening stand in the arch (`.arch` in `Layout.astro`). Arches are for photos only.
- Everything else is square. No cards, no shadows.
- Below 820px everything is one column.

## Sections

- **Opening** (`Hero.astro`, `veil.ts`): approved, leave it as it is.
- **Ceremonies** (`Services.astro`): names and words scroll along with the page, left and right of one arch that stays in place. The photo in it changes while one text makes way for the next. A strip of fabric separates two photos; they never overlap or blend.
- **Mariëtte** (`About.astro`): arch on the left, her words on the right.
- **Texel** (`Planning.astro`): the same, mirrored.
- **Messages** (`Testimonials.astro`): one at a time while you scroll; the names beside it show where you are and lead to a message.
- **Blog** (`BlogCard.astro`): arch, date, title, excerpt, in equal columns with shared rows. The photo comes closer on hover.
- **Contact** (`Contact.astro`): arch on the left, the form on the right. Every field is a row on a line in `--color-gold-deep`, the gold that is dark enough to show where a field is. On a phone the photo is left out, so the form comes first.

## Motion

The veil moves slowly on its own. Below the opening the folds are softer and move at an eighth of the scroll speed, so they stay calm behind the words. The arch of the ceremonies and the whole messages section stay in place while you scroll past; on smaller screens (ceremonies below 1100px, messages below 820px) everything simply follows on. With `prefers-reduced-motion` all of this stands still. Without WebGL the opening falls back to a gradient.

## Do not

- Put text on a darkened photo.
- Let photos blend into each other, or hang fabric in front of them below the opening.
- Number steps in columns, or put icons in tiles.
- Invent messages, figures or facts.
