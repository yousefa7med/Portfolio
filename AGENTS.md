# AGENTS.md — Youssef Ahmed Portfolio

> **Status:** Project Initialized — Awaiting implementation approval.  
> **Primary Product Brief:** [PRODUCT.md](./PRODUCT.md)  
> **Primary Design Workflow:** Impeccable Skill (`C:\Users\youssef\.gemini\skills\impeccable\SKILL.md`)

---

## 1. Project Identity & Core Message

- **Portfolio Owner:** Youssef Ahmed (`Y/A` wordmark)
- **Positioning:** Flutter Developer and product-minded Software Engineer
- **Core Message:** *"From Problems to Digital Solutions."*
- **Tone of Voice:** Thoughtful, direct, professional, and editorially confident. Never hype, never corporate filler.
- **What the Site Must Communicate:**
  - Problem-solving mindset and structured product thinking
  - User-centered design sensibility
  - Creative editorial visual direction
  - Solid software engineering and Flutter craftsmanship

### Truth & Evidence Policy
- Claim **only** what is true and documented in `PRODUCT.md` or supplied by Youssef.
- **Never invent** screenshots, metrics, outcomes, employment dates, URLs, testimonials, degree titles, or certification names.
- Missing assets and unprovided links must be explicitly marked in JSON and rendered as intentional placeholders or pending states in the UI.

---

## 2. Technical Stack & Restrictions

### Allowed Technologies
- **HTML5** (semantic landmarks, accessible native elements)
- **CSS3** (Custom Properties, CSS Grid, Flexbox, `@layer`, container/media queries)
- **Vanilla JavaScript** (native ES Modules, no transpilation)
- **JSON** (external data files as the single source of editable content)

### Strictly Forbidden
- React, Vue, Angular, Svelte, or any frontend UI framework
- TypeScript or build/bundling tools (Webpack, Vite, Parcel, Rollup, etc.)
- CSS preprocessors (Sass/LESS) or utility frameworks (Tailwind, Bootstrap)
- Unnecessary third-party runtime dependencies

### Hosting & Serving
- Must run cleanly from any static HTTP server (e.g., `python -m http.server` or `npx serve`) and deploy directly to any static host.
- External requests are limited to justified typography (Google Fonts for `Space Grotesk`, `Inter`, and `IBM Plex Mono`, or self-hosted equivalents).

---

## 3. Target Project Structure

```text
portfolio/
├── AGENTS.md                 # Project rules, architecture, and workflow (this file)
├── PRODUCT.md                # Product truth, audience, positioning, and evidence
├── DESIGN.md                 # Design system documentation (generated via Impeccable `document`)
├── index.html                # Single-page semantic HTML5 entry point
├── data/                     # JSON single source of editable portfolio content
│   ├── site.json             # Identity, navigation, hero, philosophy, contact, metadata
│   ├── projects.json         # Selected work & structured case-study narratives
│   ├── experience.json       # Experience, journey, education, certifications
│   └── capabilities.json     # Engineering, product, and design capabilities
├── styles/                   # Modular CSS3 architecture
│   ├── reset.css             # Modern, minimal CSS reset
│   ├── tokens.css            # Palette, typography, spacing, z-index, motion tokens
│   ├── themes.css            # Light & Dark theme token mappings
│   ├── base.css              # Global typography, focus states, skip links, utilities
│   ├── layout.css            # Editorial grid system, containers, asymmetrical rhythm
│   ├── components.css        # Reusable UI (buttons, tags, placeholders, modals/drawers)
│   ├── sections.css          # Section-specific editorial compositions
│   └── motion.css            # Keyframes, scroll reveals, reduced-motion overrides
├── scripts/                  # Modular Vanilla ES Modules
│   ├── main.js               # App bootstrap and lifecycle coordination
│   ├── theme.js              # Theme toggle, system preference sync, localStorage
│   ├── data-loader.js        # JSON fetching, validation, and error handling
│   ├── renderers.js          # Safe DOM rendering from JSON data
│   ├── case-study.js         # Case-study modal/drawer, focus trap, keyboard handling
│   ├── navigation.js         # Smooth scroll, active section tracking, mobile menu
│   └── motion.js             # IntersectionObserver reveals & reduced-motion guards
└── assets/                   # Static media organized by domain
    ├── images/
    │   ├── portrait/         # Owner portrait(s)
    │   └── projects/         # Subdirectories per project slug (e.g., inventra/, kira/)
    ├── icons/                # Custom SVG icons and Y/A wordmark
    └── docs/                 # Downloadable CV / resume (when supplied)
```

---

## 4. Design Direction & Visual System

- **Aesthetic Direction:** Creative Editorial × Modern Product Design × Technical Craftsmanship
- **Impeccable Mode:** **Experience** (the work leads, chrome recedes, editorial hierarchy guides attention)

### Color Palette
| Token Name | Hex | Role |
|---|---|---|
| Warm Paper | `#F2EFE8` | Light surface / Dark primary ink |
| Ink Black | `#171918` | Light primary ink / Dark surface |
| Vermilion | `#E85D3F` | Primary recognizable accent |
| Sage Lime | `#D7DEB8` | Supporting editorial accent / surface tint |
| Dusty Blue | `#B8C9D5` | Supporting editorial accent / technical surface |
| Pure White | `#FFFFFF` | High-contrast surface / highlight |

### Typography
- **Display / Headings:** `Space Grotesk`
- **Body / UI:** `Inter`
- **Technical Metadata / Labels / Indices:** `IBM Plex Mono`

### Visual Principles & Anti-Patterns
- **Do:** Bold typographic scale, asymmetrical editorial layouts, structured grid systems, strong contrast, generous whitespace, intentional storytelling.
- **Avoid:** Generic developer-portfolio templates, repetitive equal-height card grids, centered SaaS hero layouts, unnecessary gradients, excessive glassmorphism, or hacker-terminal clichés.

---

## 5. Architecture & Code Conventions

### CSS Organization
- Load stylesheets in strict cascade order (or via CSS `@layer` in `styles/main.css`): `reset` -> `tokens` -> `themes` -> `base` -> `layout` -> `components` -> `sections` -> `motion`.
- **Tokens First:** Never hardcode hex colors, font families, or magic spacing numbers in component/section rules; reference CSS Custom Properties.
- **Naming:** Use clear, semantic class names (BEM-inspired or component-scoped prefixes like `.hero__title`, `.case-study__meta`).
- **No Inline Styles:** Avoid `style="..."` in HTML or JS except for intentional dynamic CSS variables (e.g., `--stagger-index`).
- **No `!important`:** Forbidden outside `@media (prefers-reduced-motion: reduce)` safety overrides.

### JavaScript Modularity
- Use `<script type="module" src="scripts/main.js"></script>`.
- Keep modules single-purpose with shallow nesting and explicit exports.
- **Safe DOM Construction:** Build elements using `document.createElement` and `textContent` (or strict template helpers that escape untrusted text). Never blindly inject raw HTML strings from JSON.
- **Resilience:** Handle missing JSON fields, network failures, and absent images gracefully without throwing unhandled exceptions.

### JSON as the Single Source of Editable Content
- All editable copy, project details, links, experience entries, and case studies must live in `data/*.json`.
- HTML and JS must remain content-agnostic renderers.
- **Optional Case-Study Fields:** The framework supports `overview`, `problem`, `targetUsers`, `role`, `constraints`, `keyDecisions`, `tradeOffs`, `designApproach`, `technicalImplementation`, `challengesAndLearnings`, and `outcome`. Each field is optional per project and must be omitted cleanly if empty/null.
- **Pending Links & Assets:** Represent unprovided URLs or assets explicitly (e.g., `"url": null, "status": "pending"`) so the UI communicates pending availability transparently.

### Asset Naming & Organization
- All filenames and folders must use lowercase `kebab-case` (e.g., `inventra-offline-flow.webp`).
- Group project images under `assets/images/projects/<project-slug>/`.
- Prefer `.webp` or `.avif` for raster imagery and `.svg` for icons/wordmarks.
- Always declare `aspect-ratio` or `width`/`height` attributes to prevent layout shift (CLS), and store descriptive `alt` text in JSON.

---

## 6. Responsive, Theme & Accessibility Standards

### Responsive Design
- Mobile-first implementation tested across **360px**, **768px**, **1024px**, and **1440px+**.
- **Zero horizontal overflow** at `360px` and above.
- Minimum **44px × 44px** interactive touch targets on all buttons, links, and controls.
- Asymmetrical desktop grids must collapse into clear, readable single-column or compact flows on mobile without losing narrative order.

### Light & Dark Themes
- Support both Light (Warm Paper base) and Dark (Ink Black base) themes via `[data-theme="light" | "dark"]` on `<html>`.
- **Initial State:** Respect `window.matchMedia('(prefers-color-scheme: dark)')` when no saved preference exists.
- **Persistence:** Store user choice in `localStorage`.
- **No Flash of Wrong Theme (FOWT):** Include a minimal synchronous inline script in `<head>` to apply the resolved `data-theme` before first paint.

### Accessibility (WCAG 2.2 AA Target)
- Maintain WCAG 2.2 AA contrast ratios for all text, controls, and Vermilion accents in both Light and Dark themes.
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and strict heading hierarchy (`h1` -> `h2` -> `h3`).
- Include a visible-on-focus "Skip to main content" link.
- Full keyboard operability (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`), visible `:focus-visible` indicators, focus trapping inside open case-study dialogs, and focus restoration upon closing.
- Case-study narratives must remain 100% readable even when imagery is absent or fails to load.

### Animation & Performance Rules
- Motion must be purposeful, crisp, and editorial—never decorative clutter.
- Animate **only** GPU-composited properties (`transform`, `opacity`). Never animate `width`, `height`, `top`, `left`, or `margin`.
- **Reduced Motion:** Respect `@media (prefers-reduced-motion: reduce)` across all CSS transitions, keyframe animations, and JS scroll/reveal observers.
- Use `loading="lazy"` on below-the-fold images and `preconnect` for font origins.

---

## 7. Mandatory Impeccable Workflow

The **Impeccable** skill (`C:\Users\youssef\.gemini\skills\impeccable\SKILL.md`) is the primary design quality workflow for this project.

### Session Rules
1. Before any UI work, load `SKILL.md` and read `reference/craft-floor.md`.
2. Run `.gemini/skills/impeccable/scripts/impeccable context` (or `impeccable.cmd` on Windows) once per session from the project root, or follow the Launcher Unavailable fallback in `SKILL.md` if the script cannot run.
3. Use **only** documented Impeccable commands—never invent commands.

### Lifecycle Mapping (Documented Commands Only)
| Phase | Documented Impeccable Commands | Purpose |
|---|---|---|
| **Exploration & Architecture** | `shape`, `new-work` (`reference/new-work.md`) | Plan UX/UI structure, surface brief, and visual world (`init` already captured `PRODUCT.md`) |
| **UI Implementation & Craft** | `typeset`, `layout`, `colorize`, `animate`, `delight`, `bolder`, `quieter`, `distill`, `adapt`, `harden` | Refine typography, editorial grid, palette balance, motion, responsiveness, and edge cases |
| **Visual Critique & Copy** | `critique`, `clarify`, `live`, `generate` | Heuristic UX review, copy clarity, and live browser element refinement |
| **Final Quality & Docs** | `audit`, `polish`, `optimize`, `document`, `extract` | Accessibility/performance/responsive audit, final polish, and generating `DESIGN.md` |

---

## 8. Validation Expectations

Before any implementation milestone is considered complete:
1. **Browser Verification:** Inspect rendered pages at `360px`, `768px`, and `1440px` in **both Light and Dark themes** using browser tools or `impeccable shot`.
2. **Zero Errors:** Confirm zero console errors, zero uncaught exceptions, and zero broken local network requests.
3. **Layout & Overflow:** Confirm zero horizontal scrollbars at `360px` and clean editorial alignment at `1440px`.
4. **Interactive & Keyboard Checks:** Verify theme toggle persistence, no-FOWT reload, skip link, keyboard navigation, and case-study modal open/close/Escape/focus-restore behavior.
5. **Reduced Motion:** Verify `prefers-reduced-motion: reduce` disables non-essential motion cleanly.
6. **Impeccable Gates:** Run `critique`, `audit`, and `polish`, and document the resulting system in `DESIGN.md` via `document`.
