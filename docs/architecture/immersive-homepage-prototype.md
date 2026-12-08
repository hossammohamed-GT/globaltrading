# Connected 3D Homepage — Implementation and Verification

> **Superseded composition:** the owner rejected this abstract presentation and commissioned the [product-led homepage revision](product-led-homepage.md). Current product/asset usage and test results are recorded there; the implementation below is historical.

## Authorization and scope

After reviewing the owner-supplied reference recordings, the owner explicitly commissioned the proposed interconnected 3D direction **for the homepage only**. This supersedes the review-only status at the end of the recorded-reference assessment and the image-led homepage composition. It is not authorization for other public pages, backend integration, production catalog data, commercial workflows, deployment or a full SRS approval.

The implementation is a reviewable original procedural prototype, not an assertion of reference-studio visual parity or owner visual acceptance. The earlier image-led prototype and its verification remain historical records.

## Implemented journey

One sticky WebGL canvas and one persistent Three.js scene span five semantic HTML chapters. Native scrolling drives interpolated camera positions and targets; the scene is not destroyed and recreated between chapters. No wheel/touch interception, scroll-jacking or forced scroll advancement is used.

| Chapter | Spatial treatment and useful controls |
|---|---|
| The world | Architectural platforms, genuine open arch portals, columns, stairs, a halo and an original basin/fitting concept |
| The approach | Camera approaches the same architecture; portals separate/reorient subtly through this passage |
| The detail | Close view of the original fitting; silver, champagne and graphite alter the actual metal material. An assembly control separates and reunites the spout, lever and collar as an illustrative composition, not engineering instructions |
| The connections | Camera moves across the bridge to two architectural portals; LUFLY/DEANTE selection changes the emphasis/orientation of abstract sculptures, not manufacturer models or catalog routes |
| Your perspective | Wider closing composition; the existing native project-brief dialog creates a local text download only |

The cinematic logo introduction, theme controls, responsive navigation, skip link and footer replay remain. The source-01 foreground architectural SVG remains the low-cost fallback. Visible copy and the footer disclose procedural concepts, unverified specifications and absent catalog/backend connections. Former image-led product cards and concept dialogs are no longer mounted in the homepage.

## Files and runtime

- `frontend/src/app/home/home.ts`: lifecycle, preferences, scroll measurement, signals, lazy world loading, event-driven render scheduling and cleanup.
- `home.html`, `home.css`, `home-controls.css`, `home-details.css`: semantic chapters, responsive presentation and controls.
- `home/immersive/world.ts`: original procedural geometry/textures, lighting/environment, material changes, camera choreography and GPU disposal.
- `home/project-contact.*`: existing local-only brief dialog, now also supporting compact placement.
- `home/site-footer.html`: updated disclosure.

The initial Angular bundle loads the world module dynamically after entry readiness. The production output remains static browser files under `frontend/dist/frontend/browser/`. Three.js executes in the visitor's browser; a production Node process is not required. No backend, database or deployment changes are part of this work.

## Assets and rights

Architecture, basin, fitting, portal sculptures and textures are generated procedurally in project source; no reference-site geometry, imagery, shaders or animation code was copied. Metallic reflections use the Three.js room environment; the ground is a reflective-looking physical material, not a live planar reflection or simulated water. There is no fluid simulation, dense particle system or photographic product model.

Three.js and its bundled `RoomEnvironment` addon are MIT-licensed dependencies. `three` is a runtime dependency; `@types/three` is build-only. The original supplied Global Trading logo is retained. LUFLY and DEANTE are plain-text names; abstract sculptures are explicitly not their products or official brand marks. Manufacturer-accurate representations still require approved assets or a separately authorized modeling process.

Prior AI image studies remain historical local assets but are not loaded by this homepage. Raw reference recordings, extracted frames and browser tooling stay in ignored local caches, outside deployed files.

## Performance and accessible alternatives

- Pixel ratio is capped at 1.5 on standard devices, 1 on lower-power devices and 0.75 when a software renderer is detected. Mobile/low-memory/software rendering disables dynamic shadows; a lightweight contact shading plane remains.
- Shadows refresh only when requested, rather than recomputing at idle.
- Rendering is event-driven. Camera easing and a bounded interaction tail stop after settling; there is no permanent idle animation loop. Background tabs and an offscreen homepage do not keep drawing.
- Pause camera preserves readable HTML scrolling and material controls. Simplified view hides the canvas and stops rendering; the user can return to 3D.
- Save-Data starts in the illustrated fallback and does not construct the 3D world until explicitly requested.
- Reduced motion bypasses the intro and uses discrete camera stops rather than interpolated camera travel. Content and controls remain ordinary HTML.
- A WebGL initialization error or context loss reveals the illustrated fallback without removing text/navigation. Context restoration attempts reconstruction.
- Event listeners, observers, pending animation frames, textures, geometries, materials, environment target and renderer are disposed on component destruction.
- All eleven controlled UI roles remain source-01 light / source-06 dark. Geometry lighting/material colors are separate scene-art values, not edits to the controlled UI tokens.

## Verification

Verified against the built static output served by a local Python HTTP server, not an Angular/Node runtime server:

- Production build: PASS, no budget warnings. Initial JavaScript/CSS: **290.83 kB raw / 77.17 kB estimated transfer**. Lazy world module: **597.46 kB raw / 125.48 kB estimated transfer**. These are build estimates, not network timing or device performance measurements.
- Unit tests: **8 passed** across shell, theme and retained concept-data fixtures. They do not prove rendering quality.
- Main browser suite: **23 passed**, including four desktop/mobile light/dark combinations, the retained intro suite, persistent canvas identity across five camera stops, semantic content, finish/assembly/brand control state, native brief download, idle frame stability, camera pause, simple view, Save-Data opt-in, synthetic context lifecycle, 320/768 px navigation and overflow.
- Additional unavailable-WebGL test: **passed** with WebGL context creation forced to return null. The context-lifecycle test also passed again in this targeted run. Total current browser scenarios: **24**, with 23 run together and the new scenario verified separately.
- Axe WCAG 2 A/AA and 2.1 AA checks: no violations in the tested light/dark desktop/mobile page states, intro states and brief dialog. This is automated coverage, not a complete accessibility certification.
- Visual inspection: desktop light/dark architectural entry, detail and portal chapters; mobile dark entry/detail/portals. At 390 px the page had no horizontal overflow. Mobile chapters intentionally continue vertically; not every control is visible in the first viewport of a chapter.

Two old intro cleanup assertions initially detected a new canvas opacity transition remaining active in headless Chromium. The unnecessary canvas fade was removed; the full existing intro suite then passed without relaxing those assertions.

### Remaining acceptance work

The sandbox browser uses software graphics and responsive viewport emulation, not physical phone hardware. No guaranteed frame rate, Lighthouse score, Safari/WebKit support, battery budget, thermal behavior or low-end device quality is claimed. The economy-mode imagery is intentionally simpler and visibly lower-resolution than normal GPU rendering.

Visual acceptance, final copy, higher-fidelity product assets, representative-device performance measurements and any production rollout remain outstanding. Reference-grade water/refraction, simulation, dense particles, detailed manufacturer assets and a wider public-site journey are not delivered or implied by this bounded homepage implementation.
