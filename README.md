# Youssef Ahmed — Personal Portfolio

**Positioning:** Flutter Developer and Product-Minded Software Engineer  
**Core Message:** *"From Problems to Digital Solutions."*

An editorial, JSON-driven personal portfolio built with semantic HTML5, modular CSS3, and Vanilla JavaScript ES Modules — zero frameworks, zero bundlers, and full Light/Dark theme support.

---

## Running Locally

Because the site loads external JSON files via `fetch()` and uses native ES Modules, serve it over a local HTTP server rather than opening `index.html` with `file://`:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## Project Structure

- [index.html](./index.html) — Semantic HTML5 entry point and pre-paint theme script
- [data/](./data/) — 10 modular JSON files (`profile`, `navigation`, `philosophy`, `projects`, `skills`, `experience`, `education`, `certifications`, `contact`, `social`)
- [styles/](./styles/) — Layered CSS3 architecture (`reset`, `tokens`, `themes`, `base`, `layout`, `components`, `sections`, `motion`)
- [scripts/](./scripts/) — Vanilla ES Modules (`main`, `theme`, `data-loader`, `renderers`, `case-study`, `navigation`, `motion`)
- [assets/](./assets/) — Static media, SVG wordmark/favicon, and CV document slots
- [AGENTS.md](./AGENTS.md) — Engineering rules, design direction, and workflow conventions
- [PRODUCT.md](./PRODUCT.md) — Product brief, audience, and verified evidence
- [ASSETS.md](./ASSETS.md) — Exact asset filenames, dimensions, and replacement guide

---

## Editing Content & Replacing Assets

1. **Copy, Projects, Experience, Links:** Edit the corresponding JSON file in `data/`. Set `"status": "ready"` when adding real URLs or dates.
2. **Images & CV:** Place files at the exact paths listed in [ASSETS.md](./ASSETS.md) and update `"status": "ready"` in JSON. Missing assets render intentional editorial placeholders automatically.
