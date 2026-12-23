# ASSETS.md — Asset Inventory & Replacement Guide

All personal photographs, project screenshots, and documents are managed outside application code. Drop your files into the exact paths below and set `"status": "ready"` in the corresponding JSON file under `data/` without touching HTML, CSS, or JavaScript.

---

## 1. Directory Structure

```text
assets/
├── icons/
│   ├── ya-wordmark.svg       # Editorial Y/A brand mark (included)
│   └── favicon.svg           # Browser tab icon (included)
├── images/
│   ├── portrait/
│   │   └── youssef-ahmed-portrait.webp
│   └── projects/
│       ├── inventra/
│       │   ├── inventra-cover.webp
│       │   ├── inventra-offline-sync.webp
│       │   └── inventra-arabic-workflow.webp
│       ├── kira/
│       │   ├── assets/images/projects/kira/kira-banner.webp
│       │   ├── kira-bi-dashboard.webp
│       │   └── kira-decision-flow.webp
│       ├── go-metro/
│       │   ├── go-metro-cover.webp
│       │   ├── go-metro-route-finder.webp
│       │   └── go-metro-bilingual-stations.webp
│       └── boslah/
│           ├── boslah-cover.webp
│           ├── boslah-map-offline.webp
│           └── boslah-ai-chatbot.webp
└── docs/
    └── youssef-ahmed-cv.pdf
```

---

## 2. Required Assets & Specifications

| Asset Path | Usage | Recommended Dimensions | Aspect Ratio | Preferred Format | JSON Reference |
|---|---|---|---|---|---|
| `assets/images/portrait/youssef-ahmed-portrait.webp` | Editorial portrait in Hero / About composition | `960 × 1200 px` | `4:5` | `.webp` (fallback `.jpg`) | `data/profile.json` |
| `assets/images/projects/inventra/inventra-cover.webp` | Inventra primary project visual | `1600 × 1000 px` | `16:10` | `.webp` | `data/projects.json` |
| `assets/images/projects/inventra/inventra-offline-sync.webp` | Inventra case study — ObjectBox offline architecture | `1400 × 900 px` | `14:9` | `.webp` | `data/projects.json` |
| `assets/images/projects/inventra/inventra-arabic-workflow.webp` | Inventra case study — Arabic-first RTL inventory UI | `1400 × 900 px` | `14:9` | `.webp` | `data/projects.json` |
| `assets/images/projects/kira/assets/images/projects/kira/kira-banner.webp` | KIRA primary project visual | `1600 × 1000 px` | `16:10` | `.webp` | `data/projects.json` |
| `assets/images/projects/kira/kira-bi-dashboard.webp` | KIRA case study — BI & decision-support views | `1400 × 900 px` | `14:9` | `.webp` | `data/projects.json` |
| `assets/images/projects/kira/kira-decision-flow.webp` | KIRA case study — product requirements & API flow | `1400 × 900 px` | `14:9` | `.webp` | `data/projects.json` |
| `assets/images/projects/go-metro/go-metro-cover.webp` | Go Metro primary project visual | `1600 × 1000 px` | `16:10` | `.webp` | `data/projects.json` |
| `assets/images/projects/go-metro/go-metro-route-finder.webp` | Go Metro case study — route finding & nearest station | `1400 × 900 px` | `14:9` | `.webp` | `data/projects.json` |
| `assets/images/projects/go-metro/go-metro-bilingual-stations.webp` | Go Metro case study — bilingual UI & favorites | `1400 × 900 px` | `14:9` | `.webp` | `data/projects.json` |
| `assets/images/projects/boslah/boslah-cover.webp` | Boslah primary project visual | `1600 × 1000 px` | `16:10` | `.webp` | `data/projects.json` |
| `assets/images/projects/boslah/boslah-map-offline.webp` | Boslah case study — maps & offline tourism mode | `1400 × 900 px` | `14:9` | `.webp` | `data/projects.json` |
| `assets/images/projects/boslah/boslah-ai-chatbot.webp` | Boslah case study — AI chatbot assistant | `1400 × 900 px` | `14:9` | `.webp` | `data/projects.json` |
| `assets/docs/youssef-ahmed-cv.pdf` | Downloadable CV / Resume link | — | — | `.pdf` | `data/contact.json` |

---

## 3. Naming & Quality Guidelines

1. **Lowercase `kebab-case` only:** Never use spaces, uppercase letters, or underscores in filenames.
2. **Optimize before committing:** Keep raster images under `350 KB` where possible using `.webp` (quality `80–85`).
3. **Graceful Placeholders:** Until an image is placed at its path and `"status"` is updated to `"ready"` in JSON, the UI renders an intentional editorial blueprint placeholder with the asset's exact aspect ratio and descriptive caption—zero broken image icons.
