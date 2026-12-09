# DICS — Documentation of Removed & Unused Code

This file records every file, directory, and asset that was **deleted** during the
home-page wipe. Nothing here exists in the repo anymore. The liquid intro was
kept as-is; everything below was removed because it belonged to the old home page
and was not being used by the app shell after the wipe.

---

## Frontend — Deleted Components

| Path | Reason |
|------|--------|
| `frontend/src/app/home/` (entire directory) | The old home page: hero, brands, products, worlds, showroom, site-footer, architectural-mark, and all related styles. |
| `frontend/src/app/app.css` | Home-page-only root stylesheet; no styles applied after the wipe. |
| `frontend/src/app/core/theme.ts` | Standalone localStorage-backed Theme signal service; no references remained. |
| `frontend/src/app/core/theme.spec.ts` | Test for the removed Theme service. |
| `frontend/src/app/app.spec.ts` | Test for the removed home page (brand aria-label, h1, theme switch, etc.). |

### Home sub-components removed

| Component | Files |
|-----------|-------|
| Hero | `home/hero.ts`, `home/hero.html`, `home/hero.css` |
| Brands | `home/brands.ts`, `home/brands.html`, `home/brands.css` |
| Products | `home/products.ts`, `home/products.html`, `home/products.css` |
| Worlds | `home/worlds.ts`, `home/worlds.html`, `home/worlds.css` |
| Showroom discovery | `home/showroom-discovery.ts`, `home/showroom-discovery.html`, `home/showroom-discovery.css` |
| Showroom products | `home/showroom-products.css` |
| Showroom data | `home/showroom-data.ts`, `home/showroom-data.spec.ts` |
| Site footer | `home/site-footer.ts`, `home/site-footer.html`, `home/site-footer.css` |
| Architectural mark | `home/architectural-mark.ts`, `home/architectural-mark.html` |
| Concepts | `home/concepts.ts`, `home/concepts.spec.ts` |
| Category mark | `home/category-mark.ts` |
| Project contact | `home/project-contact.ts`, `home/project-contact.html`, `home/project-contact.css` |
| Reference image helper | `home/reference-image.ts` |
| Scene motion helper | `home/scene-motion.ts` |
| Home-wide styles | `home/home.css`, `home/home-atmosphere.css`, `home/home-controls.css`, `home/home-details.css`, `home/home-dialog.css` |

---

## Frontend — Deleted Public Assets

All images below belonged to the home page and were no longer referenced after
the wipe. The liquid-intro images (`public/images/liquid-intro/*`) and brand
icons (`public/brand/*`, `public/favicon.ico`) were **kept**.

### Architectural / shower / material scenes

| Path |
|------|
| `frontend/public/images/architectural-scene-960.webp` |
| `frontend/public/images/architectural-scene.webp` |
| `frontend/public/images/shower-scene-500.webp` |
| `frontend/public/images/shower-scene.webp` |
| `frontend/public/images/material-detail-500.webp` |
| `frontend/public/images/material-detail.webp` |

### Atmosphere

| Path |
|------|
| `frontend/public/images/atmosphere/architectural-suite-small.webp` |
| `frontend/public/images/atmosphere/architectural-suite.webp` |

### Showroom

| Path |
|------|
| `frontend/public/images/showroom/deante-setting.webp` |
| `frontend/public/images/showroom/lighting-setting.webp` |
| `frontend/public/images/showroom/stone-setting.webp` |
| `frontend/public/images/showroom/products/1610-0202.webp` |
| `frontend/public/images/showroom/products/1620-112.webp` |
| `frontend/public/images/showroom/products/agawa-tall.webp` |
| `frontend/public/images/showroom/products/agawa.webp` |

---

## Frontend — Deleted Test Files

| Path | Reason |
|------|--------|
| `frontend/e2e/homepage.spec.ts` | E2E tests for the removed home page. |
| `frontend/src/app/app.spec.ts` | Unit tests for the removed home-page shell. |
| `frontend/src/app/core/theme.spec.ts` | Tests for the removed Theme service. |
| `frontend/src/app/home/concepts.spec.ts` | Tests for removed concepts component. |
| `frontend/src/app/home/showroom-data.spec.ts` | Tests for removed showroom data. |

---

## Kept (Still in Use)

- `frontend/src/app/intro/liquid-intro/` — the approved liquid intro (HTML, TS, CSS, responsive CSS).
- `frontend/src/app/app.ts` / `app.html` — minimal app shell that hosts the intro and a `<main>` placeholder.
- `frontend/src/styles.css` — intro-only global styles (dark background, sr-only, skip-link, focus, reduced-motion).
- `frontend/src/app/app.config.ts`, `app.config.server.ts`, `app.routes.ts`, `app.routes.server.ts`, `main.ts`, `main.server.ts`, `src/server.ts` — Angular SSR bootstrap.
- `frontend/public/images/liquid-intro/*` — intro scene, logo pieces, panel images, title/subtitle assets.
- `frontend/public/brand/*`, `frontend/public/favicon.ico` — brand icons.
- `frontend/e2e/liquid-intro.spec.ts` — updated to match the simplified app shell.

---

## SOLID Summary

- **Single Responsibility:** `LiquidIntro` owns all intro logic and presentation; `app.ts` owns only shell lifecycle (introducing / reveal / finish signals).
- **Open/Closed:** The intro is a standalone component; adding new page content inside `<main>` does not require touching the intro.
- **Liskov Substitution:** `finishIntro(moveFocus)` accepts any boolean flag; skip-link and natural finish both call the same method.
- **Interface Segregation:** The intro emits narrow `(revealing)` and `(done)` events instead of a broad output contract.
- **Dependency Inversion:** The shell depends on the intro component via Angular's signal-based binding, not on a concrete implementation detail.
