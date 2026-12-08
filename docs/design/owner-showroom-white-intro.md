# Owner-Supplied Showroom — White Intro Integration

## Current scope and source

The owner supplied `global_trading_showroom_responsive.html` and explicitly requested that it replace the previous custom intro, be converted from dark to white mode, lose all hover-revealed wording/inspection behavior, and work correctly on small devices. This document supersedes the image-3 brand-reveal implementation and its earlier runtime/material instructions. It does not approve or redesign the homepage below the intro.

Read-only source review:
- Folder: `14wRy88BJCTstvMIDXTHIDP3yjY9pcUGC`.
- Selected HTML file: `1D7oCEatKb8uxqr0OEZdm4oUtiOg6xNNh` (approximately 1.19 MB, mostly embedded image data).
- The five logo pieces, unified logo and the source globe projection were inspected directly from that file.
- The separate `global_trading_emblem.webp` was also inspected. It is an opaque dark composited emblem, not a clean higher-resolution transparent replacement, and was not added to the frontend.
- No Drive file, permission or sharing setting was changed.

## What was integrated

The supplied scene structure was ported into a scoped Angular `ShowroomIntro` component rather than embedded in an iframe or executed as an unsanitized standalone HTML document.

Retained design elements:
- The source's 1672:941 stage coordinate system and centered circular showroom composition.
- Five-part metallic-logo assembly using the owner's embedded layers, followed by the supplied unified mark.
- Blue/silver brand material, warm golden architectural outlines, the circular plinth and Dubai skyline setting.
- The source's seeded geographic point clusters, tilted sphere projection and trade arcs, drawn with Canvas 2D. This is not a WebGL/Three.js renderer or a new claim about the reference's technology.
- Staggered brand-title, UAE and slogan reveals, and a warm introductory assembly line.

Removed completely from the runtime:
- The previous `LogoIntro`, six-layer material study, associated CSS/metadata, old background images, exclusive brand layers and obsolete preparation scripts.
- Hover pills, SVG inspection hotspots, category dialogs and all inspection descriptions/commercial assertions.
- Hidden control dock, guide overlays, fullscreen commands, presentation keyboard shortcuts and pointer-driven parallax.
- Optional ambient-particle canvas, infinite ambient pulses and the external Cloudflare Rocket Loader reference.

The only intro action is the accessible **Enter Website** / skip button. Desktop plaques and mobile category cards are decorative, not misleading buttons. There are no hover-generated category names, native `title` tooltips or modals.

## Genuine white mode

The original gallery is a largely baked raster image; changing CSS background colors cannot make its navy stone genuinely white. A white architectural counterpart was generated from the embedded scene, preserving its overall gallery/ring/panel composition while changing materials to ivory marble, pale pearl-blue glass, warm champagne lighting and a bright skyline. It is a light-mode reinterpretation, not a pixel-identical recoloring or an inverted dark photograph. Native generated size is 1376 × 768; the reference stage coordinate system is retained for composition.

The label text/icons were removed from the generated background and replaced with real HTML/SVG so category spelling and white-mode contrast do not depend on generated lettering. The brand title, UAE line and slogan are also real text rather than dark-matted raster typography.

The owner's five logo images contain dark-background spill around their soft alpha edges. `frontend/tools/prepare-owner-showroom.py` extracts their embedded data and removes that spill against the unified mark's foreground mask for white use. It does not redraw or generate replacement logo geometry. Matte cleanup changes some edge pixels, so this is not claimed to be a pixel-identical alpha reconstruction. The source asset's limited 390 × 270 logo resolution also limits edge fidelity at larger display scales.

The intro remains **white regardless of the stored/system homepage theme**, as requested. It does not overwrite the homepage's saved light/dark preference. The homepage theme control is hidden while the intro is open and becomes available normally afterwards. The original brand files and branded browser favicon are unchanged.

## Responsive repair

The supplied mobile wrapper combined percentage-derived width with a fixed height and an independent aspect ratio, which can stretch the internal coordinate system. It also changed to a single card column on narrow screens, creating unnecessarily tall presentation content.

The integration instead uses:
- Desktop/landscape: an undistorted 1672:941 scene contained in the viewport; unused letterbox space is pale rather than black.
- Phone portrait: a centered, proportionally cropped circular stage, followed by a compact two-column set of all four divisions. The outer decorative side panels may crop, but their labels/content remain represented by the four cards below.
- Tablet portrait: a larger centered stage and four-column detail strip.
- Small landscape: the full contained scene, no redundant detail-card strip, and a reachable entry button.
- Explicit short-height spacing and safe-area-aware entry-button placement.

The current application already has a 320 px minimum document width. Verified support starts at **320 px**, not below it. The 280 px exploratory viewport retains that existing global minimum-width overflow; this iteration did not change the rest of the homepage to support sub-320 px layouts.

## Motion, handoff and lifecycle

The supplied piece delays (200, 420, 640, 860 and 1080 ms) and transform directions are retained. Transform/opacity WAAPI animations replace the source's animated blur/brightness filters. The unified mark takes over at 2200 ms; title/UAE/slogan reveals begin at 1700/2020/2300 ms. The decorative line completes around 2900 ms and disappears after a brief hold. The invented loading percentage is omitted: this is choreography, not measured download progress.

The finite globe renderer:
- Caps scheduling to 30 fps and the backing canvas to 680 px with capped pixel density.
- Resizes once at start; it does not read layout or resize the canvas on every frame.
- Cancels its animation frame and clears the canvas on any exit or component destruction.
- Does not continue drawing behind the homepage.

At 4800 ms, the existing page-handoff contract makes the actual homepage visible/ready but still inert. A short expanding circular aperture exposes it; this is not a full-scene opacity fade. The intro then disposes around 5600 ms. The mask is activated only during the handoff. Browsers lacking the mask capability complete directly to the page; that fallback cannot reproduce the aperture.

The eight-second safety timer, missing-critical-image escape, reduced-motion/save-data bypass, Escape, visibility/resize exit, keyboard entry, skip-to-content and post-render focus handoff are preserved. No public Node runtime or backend change is required.

## Verification

- Production build: **340.89 kB initial / approximately 86.86 kB estimated transfer**, no budget warnings. These are JS/CSS bundle figures; approximately 464 KB of separately loaded intro image files are not included.
- Unit suite: **11 passing**.
- Complete browser suite: **43 passing**, including 14 unchanged homepage cases and 29 new intro cases.
- Nine asserted layouts: 320 × 568, 360 × 640, 390 × 844, 600 × 800, 768 × 1024, 1024 × 768, 667 × 375, 844 × 390 and 1672 × 941. Scene ratio, text/entry bounds, card-to-button separation and no horizontal overflow pass.
- Additional still review at 1440 × 900; desktop, phone, small-phone, tablet and landscape screenshots were captured. Desktop and 390/320 px phone stills were visually inspected.
- Both saved/system homepage themes produce the same white intro and retain the correct homepage theme afterwards.
- Tests verify absence of inspection/hover/control-dock elements and old asset/CDN requests, five-piece handoff, natural completion, missing assets, stalled decoding, reduced motion, save-data, resize, blocked storage, keyboard replay/skip/focus, branded favicon and actual inert-page aperture.
- A Canvas 2D call counter proves that globe painting stops after button, keyboard and Escape exits.

**Performance limitation:** functional completion is verified, not smooth physical-device playback. A natural software-Chromium sample still contained a roughly 3.9-second sampling/rendering gap around the first second before completing the intro at approximately 5.9 seconds. The software-rendered environment therefore cannot substantiate a smooth/60-fps claim for this replacement either. The 30-fps globe value is a scheduling ceiling, not measured delivered FPS. Hardware-device/Safari review remains outstanding. No controlled-timeline clip is offered as real-time proof.

## Current review stills

- [Desktop white showroom](reviews/owner-showroom-white-desktop.webp)
- [Phone portrait](reviews/owner-showroom-white-mobile.webp)
- [Small phone, 320 × 568](reviews/owner-showroom-white-small-mobile.webp)
- [Tablet portrait](reviews/owner-showroom-white-tablet.webp)
- [Landscape](reviews/owner-showroom-white-landscape.webp)

The earlier `logo-assembly-*` videos and image-3 review stills are historical documentation, not the currently integrated intro.

## Commercial and publication boundary

All gallery products, division-detail crops, skyline and environments are illustrative design imagery. They do not establish manufacturer SKUs, availability, technical performance, completed projects, or publication rights beyond the owner's review authorization. The supplied demo's inspection copy was not imported into the homepage or catalog. No backend, prices, sourcing, payment, delivery or inventory behavior was added.
