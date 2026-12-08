# Design System — Soledayo Fadakinte Portfolio

**Register:** Brand (portfolio surface, with a product-grade information layer)
**Last updated:** 2026-12-08

---

## Color system

Dark editorial paper. A near-black canvas, warm off-white ink, and a single brass accent. The palette is defined as Tailwind theme entries in `tailwind.config.js` (`theme.extend.colors`) and consumed by name in every component.

### Surfaces — `paper`

| Token | Hex | Use |
|---|---|---|
| `paper` | `#0c0c0c` | Page canvas, inverted button text |
| `paper-50` | `#1a1a18` | Raised card fill |
| `paper-100` | `#161614` | Hover fill, preview well |
| `paper-200` | `#121210` | Nested fill |
| `paper-300` | `#0e0e0d` | Inset wells |
| `paper-500` | `#0a0a09` | Footer band |

### Text & rules — `ink`

| Token | Hex | Contrast on `paper` | Use |
|---|---|---|---|
| `ink-100` | `#f5f4f2` | 17.6:1 | Display headings, primary emphasis |
| `ink-200` | `#ebe9e7` | 16.1:1 | Card titles |
| `ink-300` | `#e0ddd9` | 14.2:1 | Active states, strong body |
| `ink-400` | `#d5d1cc` | 12.5:1 | Default body text |
| `ink-500` | `#b8b3ab` | 8.9:1 | Secondary body, taglines |
| `ink-600` | `#9c9690` | 6.7:1 | Mono labels, meta — **floor for text** |
| `ink-700` | `#78726c` | 4.1:1 | Non-text only: dividers, inactive glyphs |
| `ink-800` | `#57524d` | 2.6:1 | Borders, scrollbar |
| `ink-900` | `#3a3632` | 1.8:1 | Hairline rules, card borders |

### Accent — `brass`

| Token | Hex | Contrast on `paper` | Use |
|---|---|---|---|
| `brass-400` | `#e0bc71` | 11.4:1 | Link hover |
| `brass-500` | `#d4a853` | 9.6:1 | Accent text, active markers |
| `brass-600` | `#c4912e` | 6.9:1 | Labels, focus ring, small accent text |

**Rule:** `ink-700` and `ink-800` never carry readable text. They are structural only. Any text at or below 11px uses `ink-600` or lighter, or `brass-600`.

### Light band

`BrandDivider` inverts to `bg-ink-100` with `text-paper-400`. On that band, labels use `#6b6459` (5.3:1 on `#f5f4f2`), not `ink-500`.

### Focus

Single system-wide ring: `1.5px solid #c4912e` at `2px` offset, from `*:focus-visible` in `src/index.css`.

---

## Typography

Three families, each with one job.

| Role | Family | Token | Used for |
|---|---|---|---|
| Display | Instrument Serif | `font-display` | Section titles, hero name, pull quotes |
| Body | Inter | `font-sans` | Prose, UI labels, card copy |
| Metadata | JetBrains Mono | `font-mono` | Labels, periods, stack tags, index numbers |

Hero name is set at `clamp(3.75rem, 11vw, 8.5rem)` with `leading-[0.88]` and `tracking-[-0.03em]` — the largest type on the page by a wide margin. It flows with the viewport rather than snapping between breakpoints.

The hero portrait uses `me-removebg-preview.png` (genuinely transparent, 53.5% of pixels clear), not `me-removebg-2.png`, which despite its filename is an opaque white-background photo. The cutout carries a bottom mask (`linear-gradient` to transparent) so it dissolves into the canvas instead of ending on a hard crop line — no plate or frame around it.

### Scale

| Token | Size / line-height | Use |
|---|---|---|
| `text-3xs` | 0.625rem / 0.875rem | Dense meta |
| `text-2xs` | 0.6875rem / 1.125rem | Mono labels, tags, index numbers |
| `text-xs` | 0.75rem / 1rem | Captions |
| `text-sm` | 0.875rem / 1.375rem | Card body, list copy |
| `text-base` | 1rem / 1.625rem | Primary prose |
| `text-lg` | 1.125rem | Project row titles |
| `text-2xl` / `text-3xl` | — | Sub-headings |
| `text-4xl` – `text-8xl` | — | Display headings (serif) |

Display headings run at `leading-[1.02]`–`[1.08]` with `tracking-tight`. Serif is set in roman for statements and italic for the counterpoint line. Mono labels always sit at `tracking-[0.18em]`–`[0.22em]`, uppercase.

**Measure:** prose capped at `max-w-xl` / 60–70ch. Hero paragraph at `max-w-xl`.

---

## Spacing & layout

- Base unit 4px. Section rhythm: `py-24 md:py-32` (`.section-padding`).
- Container: `max-w-6xl`, gutters `px-6 md:px-12 lg:px-20`.
- Asymmetric splits in use: `1.4fr / 1fr` (About), `1fr / 22rem` (project index), `1.3fr / 1fr` (Contact), `1fr / 1.1fr` (BrandDivider).
- Section headings are a two-column band: title left, subtitle right, over a `border-t border-ink-900` rule.

### Component tokens

| Token | Value | Use |
|---|---|---|
| Radius | `0` | Everything. No rounded corners in the system. |
| Card border | `1px solid #3a3632` (`ink-900`) | All surfaces |
| Card fill | `#1a1a18` (`paper-50`) | Raised card |
| Rule | `1px solid #3a3632` | Dividers, list rows, section tops |
| Focus ring | `1.5px solid #c4912e`, offset 2px | All interactive |

### Motion

| Token | Value |
|---|---|
| `duration-fast` | 150ms |
| `duration-base` | 240ms |
| `duration-slow` | 500ms |
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |

Reveal: opacity 0→1, blur 10px→0, y 12px→0, stagger `index * 60ms` capped at 240ms. All motion respects `prefers-reduced-motion` (`Reveal` returns a static wrapper, the marquee halts, the count-up renders final values).

---

## Components

- **`.btn-primary`** — `bg-ink-100 text-paper`, inverts to white on hover. Square, 12/24px padding.
- **`.btn-outline`** — `border-ink-700`, text lifts to `ink-200` on hover.
- **`.dossier-card`** / **`.dossier-card-hover`** — bordered `paper-50` panel; hover lifts border to `ink-700` and fill to `paper-100`.
- **`.section-padding`**, **`.section-rule`**, **`.tag`**, **`.link`** — layout and text helpers.
- **`ProjectIndex`** — numbered ledger of projects with a sticky preview panel (desktop) and inline preview (mobile). The active project follows scroll position (row nearest 42% of the viewport), with hover/focus taking over on contact; a `NN — progress — MM` counter tracks position through the list.
- **`ProofLedger`** — four real metrics with a click-free count-up on first view.
- **`Reveal`** — blur-to-focus entrance wrapper.
- **`SectionHeading`** — ruled two-column heading band.

---

## Anti-references

- No blue/violet/indigo gradients, no gradient text.
- No glassmorphism or heavy backdrop blur on content surfaces.
- No equal-weight card grid used as the default answer for a section.
- No centered hero stacked over a particle canvas.
- No pill-shaped badges above every heading.
- No drop shadows on cards; depth comes from borders and fill steps.
