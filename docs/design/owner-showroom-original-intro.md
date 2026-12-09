# Owner-Supplied Showroom — Original Dark Intro Integration

## Current scope and source

The owner supplied `global_trading_showroom_responsive.html` and requested that it replace the previous custom intro exactly as supplied, except that the logo must use the project's previously built six-part animated logo because its quality is higher. This document supersedes the earlier white-mode conversion and the image-3 brand-reveal implementation. It does not approve or redesign the homepage below the intro.

Read-only source review:
- Folder: `14wRy88BJCTstvMIDXTHIDP3yjY9pcUGC`.
- Selected HTML file: `1D7oCEatKb8uxqr0OEZdm4oUtiOg6xNNh` (approximately 1.19 MB, mostly embedded image data).
- The source scene, materials, lighting, raster text layers, loader, globe, logo-stage coordinates and responsive structure were inspected directly from that file.
- The separate `global_trading_emblem.webp` was also inspected. It is an opaque dark composited emblem, not a clean transparent logo replacement, and was not added to the frontend.
- No Drive file, permission or sharing setting was changed.

## What was integrated

The supplied scene structure was ported into a scoped Angular `ShowroomIntro` component rather than embedded in an iframe or executed as an unsanitized standalone HTML document.

Retained design elements:
- The source's exact 1672:941 stage coordinate system and centered circular showroom composition.
- The source's original dark scene image, original raster brand-title/UAE/slogan layers, original division-card images, loader label/track/fill colors and Canvas 2D globe projection.
- The source's globe geometry, axial tilt and warm grid/rim colors, ported with the same cleanup-on-exit behavior used by the application.
- The project's prior six-part logo and its established animation choreography, fitted into the source's symbol and wordmark slots.

Logo exception:
- The source's five embedded logo pieces were not used.
- `frontend/tools/prepare-showroom-logo.py` composes the prior six source layers into `symbol.webp` and `wordmark.webp` without resampling the individual layer artwork.
- `frontend/src/app/intro/showroom-logo-parts.ts` records the pixel-identical layer-to-lock handoff coordinates.
- The prior animation uses the established foundation/architecture/orbit/global/trading assembly and unified-lock timing rather than the source's five-piece timing.

Removed completely from the runtime:
- The previous white-mode scene, white CSS, cleaned owner logo pieces and HTML replacement typography.
- Hover pills, SVG inspection hotspots, category dialogs and all inspection descriptions/commercial assertions.
- Hidden control dock, guide overlays, fullscreen commands, presentation keyboard shortcuts and pointer-driven parallax.
- Optional ambient-particle canvas, infinite ambient pulses and the external Cloudflare Rocket Loader reference.

The only intro action is the accessible **Enter Website** / skip button. Desktop plaques and mobile category cards are decorative, not misleading buttons. There are no hover-generated category names, native `title` tooltips or modals.

## Original source media

`frontend/tools/prepare-owner-showroom.py` extracts the owner's embedded media byte-for-byte without recompression or recoloring:
- `scene-original.webp` — the supplied dark showroom scene.
- `text-uae.webp` and `text-tagline.webp` — the supplied raster brand text layers.
- `sanitary.webp`, `tiles.webp`, `lighting.webp` and `glass.webp` — the supplied division-card images.

The script intentionally does not extract the source's logo layers or `textTitle`. The superseded white-mode and owner-logo runtime assets are removed when the extractor runs.

## Responsive repair

The supplied mobile wrapper combined percentage-derived width with a fixed height and an independent aspect ratio, which can stretch the internal coordinate system. The integration retains the source's mobile breakpoint and globe/logo composition while repairing layout.

The integration uses:
- Desktop/landscape: an undistorted 1672:941 scene contained in the viewport.
- Phone portrait: only the globe and its surrounding stage, centered vertically; the logo, wordmark, UAE and slogan are stacked in a centered flex column beneath it. The bottom division-card strip is removed entirely on small devices.
- Tablet portrait: the same centered globe/logo column.
- Small landscape: the full contained scene with a reachable entry button.
- Explicit short-height spacing, safe-area-aware entry-button placement and a scrollable mobile intro surface.

The current application already has a 320 px minimum document width. Verified support starts at **320 px**, not below it. The 280 px exploratory viewport retains that existing global minimum-width overflow; this iteration did not change the rest of the homepage to support sub-320 px layouts.

The original division-card images were extracted from the source but are no longer rendered. They are not part of the runtime on any breakpoint.

## Motion, handoff and lifecycle

The prior six-part logo animation is retained: foundation and architecture assemble from below/above, the silver and blue orbits rotate into place, the global/trading wordmark parts converge, and the unified lock plus sheen complete the handoff. The source's brand-text reveal values are retained for the raster UAE and slogan layers.

The finite globe renderer:
- Caps scheduling to 30 fps and the backing canvas to 680 px with capped pixel density.
- Resizes once at start; it does not read layout or resize the canvas on every frame.
- Cancels its animation frame and clears the canvas on any exit or component destruction.
- Does not continue drawing behind the homepage.

At 4800 ms, the existing page-handoff contract makes the actual homepage visible/ready but still inert. A short expanding circular aperture exposes it; this is not a full-scene opacity fade. The intro then disposes around 5600 ms. The mask is activated only during the handoff. Browsers lacking the mask capability complete directly to the page; that fallback cannot reproduce the aperture.

The ten-second safety timer, missing-critical-image escape, reduced-motion/save-data bypass, Escape, visibility/resize exit, keyboard entry, skip-to-content and post-render focus handoff are preserved. No public Node runtime or backend change is required.

## Verification

- Production build: **341.53 kB initial / approximately 86.88 kB estimated transfer**, no budget warnings. These are JS/CSS bundle figures; separately loaded intro image files are not included.
- Unit suite: **11 passing**.
- Complete browser suite: **43 passing**, including 14 unchanged homepage cases and 29 intro cases.
- Nine asserted layouts: 320 × 568, 360 × 640, 390 × 844, 600 × 800, 768 × 1024, 1024 × 768, 667 × 375, 844 × 390 and 1672 × 941. Scene ratio, text/entry bounds and no horizontal overflow pass. On mobile portrait the scene-stage ratio is intentionally the viewport ratio, since only the centered globe/logo column is shown.
- Additional still review at 1672 × 941, 1440 × 900, 1024 × 768, 768 × 1024, 390 × 844, 320 × 568, 360 × 640, 600 × 800, 844 × 390 and 667 × 375. Desktop, phone, small-phone, tablet and landscape screenshots were captured.
- Tests verify absence of inspection/hover/control-dock elements and old asset/CDN requests, the six-part prior-logo handoff, natural completion, missing assets, stalled decoding, reduced motion, save-data, resize, blocked storage, keyboard replay/skip/focus, branded favicon, actual inert-page aperture, and that mobile division cards are absent on every breakpoint.
- A Canvas 2D call counter proves that globe painting stops after button, keyboard and Escape exits.

**Performance limitation:** functional completion is verified, not smooth physical-device playback. A natural software-Chromium sample still contained a sampling/rendering gap before completing the intro. The software-rendered environment therefore cannot substantiate a smooth/60-fps claim for this replacement either. The 30-fps globe value is a scheduling ceiling, not measured delivered FPS. Hardware-device/Safari review remains outstanding. No controlled-timeline clip is offered as real-time proof.

## Current review stills

- [Desktop showroom](reviews/owner-showroom-original-desktop.webp)
- [Desktop 1440](reviews/owner-showroom-original-desktop-1440.webp)
- [Phone portrait, 390](reviews/owner-showroom-mobile-390.webp)
- [Small phone, 320 × 568](reviews/owner-showroom-mobile-320.webp)
- [Phone, 360](reviews/owner-showroom-mobile-360.webp)
- [Phone, 600](reviews/owner-showroom-mobile-600.webp)
- [Tablet portrait](reviews/owner-showroom-mobile-tablet.webp)
- [Landscape](reviews/owner-showroom-original-landscape.webp)
- [Small landscape](reviews/owner-showroom-original-landscape-small.webp)

The earlier `logo-assembly-*` videos and image-3 review stills are historical documentation, not the currently integrated intro.

## Commercial and publication boundary

All gallery products, division-detail crops, skyline and environments are illustrative design imagery. They do not establish manufacturer SKUs, availability, technical performance, completed projects, or publication rights beyond the owner's review authorization. The supplied demo's inspection copy was not imported into the homepage or catalog. No backend, prices, sourcing, payment, delivery or inventory behavior was added.
