# DESIGN.md — Youssef Ahmed Portfolio Design System

> **Visual World:** Creative Editorial × Modern Product Design × Technical Craftsmanship  
> **Impeccable Mode:** Experience (work leads, chrome recedes)  
> **Source of Truth:** `styles/tokens.css` & `styles/themes.css`

---

## 1. Color System

| Token | Light (`Warm Paper`) | Dark (`Ink Black`) | Role |
|---|---|---|---|
| `--bg-page` | `#F2EFE8` | `#171918` | Primary canvas |
| `--bg-surface` | `#FFFFFF` | `#202321` | Elevated project plate |
| `--bg-surface-muted` | `#E7E2D6` | `#282C29` | Placeholder & subtle control hover |
| `--bg-surface-sage` | `#D7DEB8` | `#2A3022` | Editorial accent surface (Go Metro) |
| `--bg-surface-blue` | `#B8C9D5` | `#1E2830` | Technical accent surface (KIRA) |
| `--bg-surface-ink` | `#171918` | `#0F1110` | High-contrast surface (Boslah, Contact) |
| `--text-primary` | `#171918` | `#F2EFE8` | Primary headings & body copy |
| `--text-secondary` | `#3E4340` | `#C4C1B8` | Supporting copy & metadata |
| `--accent-primary` | `#E85D3F` | `#E85D3F` | Primary Vermilion action & brand accent |
| `--accent-ink` | `#B4381E` | `#FF785A` | WCAG AA accessible text/link accent |

---

## 2. Typography

- **Display (`--font-display`):** `Space Grotesk` (`500`, `600`, `700`), tight tracking (`-0.025em` to `-0.035em`), `text-wrap: balance`.
- **Body (`--font-body`):** `Inter` (`400`, `500`, `600`), `1.6` line-height, `68ch` max measure.
- **Technical Metadata (`--font-mono`):** `IBM Plex Mono` (`400`, `500`), `tabular-nums`, used for dimensions, dates, pending states, and architectural notes.

Fluid scale via `clamp()` from `--text-xs` (`0.75rem–0.8125rem`) up to `--text-display` (`2.5rem–5.5rem`).

---

## 3. Layout & Composition

- **Container:** `max-width: 84rem` (`1344px`), fluid horizontal gutter `clamp(1rem, 3vw, 2.5rem)`.
- **Hero:** Asymmetrical 2-column split (`1.35fr / 0.85fr` on desktop) with a 3-column metadata strip and `4:5` portrait plate.
- **Philosophy:** Sticky intro (`0.85fr`) paired with a hairline-ruled 4-principle list (`1.35fr`).
- **Selected Work:** Four distinct project compositions (`editorial-lead`, `split-technical`, `offset-transit`, `editorial-dual`), each with an authored SVG architectural schematic in placeholder mode.
- **Case Study Dialog:** Slide-over editorial drawer (`min(100%, 58rem)`) with keyboard focus trapping, `Escape` dismissal, and focus restoration.

---

## 4. Motion & Accessibility

- **Motion:** Exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), GPU-composited `transform` and `opacity` only. Content remains visible by default (`opacity: 1`) to avoid blank scroll voids; `@media (prefers-reduced-motion: reduce)` disables non-essential transitions.
- **Accessibility:** WCAG 2.2 AA contrast in both themes, `44px × 44px` minimum touch targets, semantic HTML5 landmarks, skip-to-content link, and `:focus-visible` outlines.
