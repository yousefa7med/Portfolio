# DESIGN.md — Youssef Ahmed Portfolio Design System

> **Visual Direction:** THE DIGITAL ARCHITECT — Editorial × Spatial × Interactive  
> **Default Theme:** Dark (`Velvet Charcoal`) with full Light (`Bone`) theme support  
> **Source of Truth:** `styles/tokens.css` & `styles/themes.css`

---

## 1. Color System

| Token | Dark (`#0E0E10` default) | Light (`#F4F1EA`) | Role |
|---|---|---|---|
| `--bg-page` | `#0E0E10` (Velvet Charcoal) | `#F4F1EA` (Bone) | Primary canvas |
| `--bg-surface` | `#18181B` (Warm Ink) | `#FFFFFF` | Elevated cards, Bento & project stages |
| `--bg-surface-elevated` | `#222227` | `#E8E3D8` | Nested controls & hover surfaces |
| `--text-primary` | `#F4F1EA` (Bone) | `#0E0E10` (Velvet Charcoal) | Primary headings & body copy |
| `--text-secondary` | `#B6B3AC` | `#46464D` | Supporting copy & metadata |
| `--accent-coral` | `#FF5436` (Coral Vermilion) | `#FF5436` | Primary branding accent & CTAs |
| `--accent-coral-ink` | `#FF6E54` | `#C63318` | WCAG 2.2 AA accessible link/label ink |
| `--accent-cyan` | `#22D3EE` (Electric Cyan) | `#0E7490` | Technical visualizations & architecture nodes |
| `--accent-lime` | `#C8F169` (Acid Lime) | `#C8F169` | Sparingly for interactive highlights |

---

## 2. Typography

- **Display (`--font-display`):** `Space Grotesk` (`500`, `600`, `700`), tight tracking (`-0.025em` to `-0.035em`), `text-wrap: balance`.
- **Body (`--font-body`):** `Inter` (`400`, `500`, `600`), `1.6` line-height, `68ch` max measure.
- **Technical Metadata (`--font-mono`):** `IBM Plex Mono` (`400`, `500`), `tabular-nums`, used for technical labels, indices, and architectural metadata.

---

## 3. Architecture & Interactive Patterns

- **Hero:** Full-viewport split with oversized kinetic typography, layered `4:5` portrait plate, floating technical chips, and a restrained Three.js spatial particle/node field (`scripts/hero-scene.js`) with WebGL fallback.
- **Capabilities:** Asymmetrical 12-column Bento Grid (`styles/sections.css`).
- **Projects:** Dedicated visual stages for **Inventra**, **KIRA**, **Boslah**, and **Go Metro** with project-specific ambient color, interactive **Problem → Decision → Craft** tabs, CSS 3D-tilting smartphone mockups, horizontal screenshot carousels, and dedicated `project.html?slug=<slug>` case-study pages (`scripts/case-study-page.js`).
- **Engineering Approach:** Interactive node diagram & live inspector panel (`#engineering`) using Electric Cyan.
- **Motion:** GSAP + ScrollTrigger reveals (`scripts/motion.js`) with `@media (prefers-reduced-motion: reduce)` guards.
