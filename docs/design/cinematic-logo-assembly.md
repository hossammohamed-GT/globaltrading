> **Historical, replaced:** The owner subsequently supplied the actual responsive showroom HTML and requested the supplied showroom used exactly as supplied, with only the prior six-part animated logo substituted and no hover/inspection UI. See [Owner Showroom — Original Intro](owner-showroom-original-intro.md) for the current implementation and verification. The runtime described below has been removed.

> **Superseded visual/material treatment:** The current owner-requested image-3 brand reveal, its actual-page aperture, verification and unresolved smoothness limitation are documented in [Brand Reveal — Image-3](brand-reveal-image-3.md). Historical results and exact-original-color handoff descriptions below apply to earlier revisions. Reused review video/still paths have been refreshed for the new iteration.

# Cinematic Logo Assembly — Isolated Opening Review

## Current authorization and scope

The owner rejected the prior homepage composition, including its lighting split, imagery and simple logo fade. The owner then explicitly commissioned **only the opening logo experience**, to be reviewed as a small, carefully finished slice before any further homepage redesign.

This revision does not approve or redesign the homepage beneath the opening. Its products, brand panels, categories, hero and project sections are unchanged. The owner-supplied architectural-glass image remains the identity reference. The latest instruction specifically requests cinematic assembly of the actual logo, not preservation of the previous static portrait/fade or a repeat of the old arbitrary sliced-image effect.

## Visual treatment

- A large supplied Global Trading logo is the focal point. No generated substitute, geometric approximation or oversized competing headline is used.
- A broad curved glass lens, fine silver-lit frame, pearl glass logo surface and restrained material highlights interpret the reference image's visual language.
- Light mode uses a genuinely bright limestone/daylight setting and dark navy text. Dark mode uses a separately relit evening setting, deep blue glass and warm architectural highlights. A stable pearl surface keeps the original blue/silver logo legible in both.
- The contextual architecture is an AI-generated illustrative setting, not a named manufacturer model or a completed Global Trading project. The logo artwork itself is not AI-generated or recolored.
- The small phrase “Considered materials. Exceptional spaces.” supports the brand rather than replacing the logo as the visual lead. No maintenance announcement, countdown, fake loading percentage or commercial claim has been introduced.

## Assembly and source fidelity

Six disjoint layers are extracted from the supplied `brand/global-trading.webp`:

1. Architectural structure.
2. Foundation diamond.
3. Silver orbit.
4. Blue orbit.
5. GLOBAL word artwork.
6. TRADING word artwork.

`frontend/tools/prepare-logo-assembly.py` extracts alpha-connected semantic shapes, assigns their anti-aliased edge pixels without overlap, and crops each image to its actual bounds. It generates the corresponding relative placement metadata in `logo-assembly.ts`. This is not random polygon chopping or a redraw.

The preparation utility verifies exact reconstruction of the supplied artwork on both white and black backgrounds after decoding the saved lossless WebP layers. It requires Pillow only when deliberately regenerating the committed assets; it is not a Python runtime or installation requirement for the Angular application.

At the end of assembly, the layer group is hidden and the unchanged original logo image is shown in exactly the same bounds. This avoids accumulating double alpha at the settled logo edges. Highlights are a temporary overlaid lighting treatment, not a permanent change to the source artwork.

## Choreography

All Web Animations API effects share one start epoch. No interval, self-scheduling rendering loop, WebGL renderer or runtime video is involved.

| Approximate timeline | Action |
|---|---|
| 0–1.3 s | Architectural plate gently settles; the glass lens and logo surface resolve |
| 0.45–1.3 s | Foundation arrives |
| 0.65–1.9 s | Architectural structure seats above it |
| 1.0–2.35 s | Silver orbit sweeps into alignment |
| 1.4–2.7 s | Blue orbit follows a complementary settling motion |
| 2.1–3.05 s | Original GLOBAL and TRADING lettering arrives |
| 3.2 s | Exact source image takes over from aligned layers |
| 3.1–4.15 s | Restrained masked logo sheen and glass reflection |
| 2.85–3.8 s | Supporting signature appears |
| 4.8–5.6 s | Opening dissolves to the existing homepage |

The animation starts after logo images decode. An independent eight-second safety timeout prevents a stalled decode from trapping visitors. “Continue to website” is always available, with the accessible name “Skip intro.” There is no mandatory ten-second development gate.

## Accessibility and integration

- Reduced motion and Save-Data skip the assembly; replay honors these preferences.
- Escape, resizing, a hidden document, missing source art, missing assembly layers and decoding failure safely complete the opening.
- The complete visual tableau is decorative to assistive technology; the skip control remains semantic and keyboard accessible.
- The header's theme control remains available. Other homepage content is inert/visually suppressed while the opening is active, and background scrolling is locked only for that interval.
- Keyboard skip transfers focus after Angular has rendered the visible content destination. A microtask-only focus handoff was insufficient once the background was visually suppressed; it was replaced with an after-render handoff.
- Preparation hints are bounded to the intro elements and disappear with the component. The curved left lens filters the live architectural backdrop, with a low-opacity tint and a fine specular edge. The pre-softened plate is retained only for browsers without backdrop-filter support.
- Smartphone portrait, narrow 320 px and short landscape compositions preserve the logo, signature and skip control. Review caught a signature/button overlap at 1280 × 800; the desktop composition was raised and a non-overlap assertion was added.

## Assets

| Asset family | Origin and treatment |
|---|---|
| `brand/global-trading.webp` | Existing owner-supplied source; unchanged |
| `brand/assembly/*.webp` | Six lossless, cropped, pixel-preserving source derivatives |
| `images/intro/suite-light.webp` | New AI-generated daylight architectural plate, 1376 × 768, quality-93 WebP |
| `images/intro/suite-dark.webp` | Separately relit evening interpretation of the same composition, 1376 × 768, quality-93 WebP |
| `suite-*-small.webp` | 960 × 536 responsive renditions |
| `suite-*-refraction.webp` | Pre-softened decorative plate inside the glass lens |

These plates are native generated resolution, not advertised as 4K masters. Source PNGs, temporary frames, recordings and research files remain outside the deployed assets and Git. Background plates are not used to re-skin the rest of the homepage in this revision.

## Review artifacts and evidence boundaries

- [Light motion review](reviews/logo-assembly-light.mp4)
- [Dark motion review](reviews/logo-assembly-dark.mp4)

The MP4 files are **browser-rendered timeline review exports**: the actual implemented DOM/animations were stepped at 40 ms intervals and encoded at 25 fps. They show the designed assembly through its settled hold, before the exit fade. They are not recordings of real-time browser frame delivery, production videos used by the site, or evidence of smoothness on a physical device.

Real-time headless software-rendered captures showed substantial first-paint/timeline stalls and did not consistently deliver the intermediate assembly frames smoothly. Cropped source layers, bounded compositor preparation, removal of the group drop-shadow and a transform-driven rather than repaint-driven sheen reduce unnecessary cost, but **real-time smoothness remains unverified on representative physical desktop/mobile hardware**. Do not use the controlled review exports or passing functional tests to claim that performance issue is resolved.

![Light opening, assembled hold](reviews/logo-assembly-light.webp)

![Dark opening, assembled hold](reviews/logo-assembly-dark.webp)

## Verification status

- Source-layer reconstruction check: exact on white and black.
- Unit suite: **11 passed across four files**, rechecked after the final focus-handoff adjustment.
- Browser suite: **36 passed in the latest complete run**. Cases cover both themes at desktop/mobile widths, intermediate versus settled assembly state, exact source handoff, replay/keyboard focus, narrow/short layouts and caption/button separation, theme persistence, motion preference changes, asset failures, decoding timeout, Escape, scroll unlock and existing discovery/brief regressions.
- Axe WCAG 2 A/AA and 2.1 AA: no violations in the tested post-intro homepage/modal states. This is not an accessibility certification or a complete manual screen-reader audit.
- Production build succeeds without budget warnings: 335.40 kB raw initial output, approximately 84.40 kB estimated transfer, excluding separately loaded image assets.
- Visual stills reviewed at 1440 × 900 light/dark, 390 × 844 light/dark, 320 × 568 light and 844 × 390 dark. Timeline frames additionally reviewed at 1280 × 800. These checks do not equal owner creative acceptance.

The review gate remains the owner's judgment of this opening only. No other homepage redesign, PR merge or production deployment is authorized by this work.

## Narrow correction — transparent left glass

The owner specifically rejected the left lens as a flat color fill. Only that material treatment was changed; the logo surface, artwork, assembly choreography, geometry, background plates and homepage composition are unchanged.

- Replaced the heavy navy/ivory veil with a tint whose maximum alpha is 24% in light mode and 22% in dark mode.
- The lens now uses actual `backdrop-filter` / `-webkit-backdrop-filter`: 12 px blur and 1.2 saturation on desktop, 9 px blur on mobile. The architecture and warm light visibly continue through the surface rather than being replaced by a colored/pre-softened bitmap.
- The pre-softened bitmap is hidden when live backdrop filtering is supported and is only an unsupported-browser fallback. Reduced-transparency/minimal-effects preferences retain a readable opaque alternative.
- A thin reflected edge and inset highlight define the material without a solid panel fill. This does not change the pearl circular logo surface.
- New browser assertions check live filtering, hidden fallback media and bounded tint alpha in both themes, plus the reduced-transparency alternative. The full suite passes 36 cases; unit tests remain 11 passing and the build has no budget warnings.
- Both desktop/light-dark review stills and controlled timeline clips were regenerated. The review clips remain designed-timeline exports, not real-time performance evidence. Live blur adds compositing cost; representative physical-device smoothness remains unverified.

### Follow-up — clearer glass and circular logo clearance

The owner requested a further reduction of the glass treatment and reported that the logo exceeded its circular surface. Only these two visual ratios were adjusted; artwork, plate geometry, animation timing and homepage content remain unchanged.

- Current live lens: 6 px blur on desktop, 4 px on mobile, saturation 1.08. Tint alpha is now at most approximately 10.2% in light mode and 9.1% in dark mode, with a very faint independent surface highlight. These replace the heavier values recorded in the preceding correction.
- The logo's rectangular artwork must fit inside a circle, not merely the circle's enclosing square. The previous fixed 79% width did not provide enough clearance for the wordmark's lower corners. The artwork now uses `calc(75% - 33px)` uniformly; the circle is unchanged. This reserves approximately 22 px of radial clearance, including on small landscape/portrait surfaces.
- Added a geometric browser assertion for all four artwork-box corners: at least 20 px inside the circular boundary. It passes at 320 × 568, 1280 × 800 and 844 × 390. Light/dark transparency assertions and the reduced-transparency case also pass: **six targeted browser tests** after this follow-up. Unit suite: **11 passing**; production build: no warnings. The earlier full 36-test run predates this narrow follow-up and was not repeated for it.
- Desktop and mobile stills were inspected; the linked light/dark motion-review exports and desktop stills were refreshed. Controlled timeline exports remain visual review artifacts, not real-time performance evidence.

### Follow-up — logo directly on glass and browser identity

The owner requested the logo directly on the glass, without the white circular surface. The previous disc and circular clearance requirement are superseded: its layout-only wrapper remains for stable composition/animation, but now has no background, border, shadow, clipping or edge. The moving disc reflection and its animation were removed. Artwork dimensions, original colors, six-part assembly, source handoff and the glass treatment are unchanged. No white disc is restored for reduced-transparency preferences.

The browser tab now uses the genuine symbol from the supplied logo (wordmark excluded for small-size legibility). `frontend/tools/prepare-favicon.py` generates transparent 16–64 px ICO sizes, a 32 px PNG and a 180 px touch icon without redrawing/recoloring the mark. The default Angular favicon was replaced and explicit icon links added to the document head. Existing title text is unchanged.

Verification of this follow-up:
- Production build passes without budget warnings: 334.40 kB initial / approximately 84.19 kB transfer.
- All 11 unit tests pass. The new browser case verifies the absence of a white disc/edge/reflection and checks icon links, successful responses and image content types.
- Seven controlled desktop/mobile/partial-assembly screenshots have no overflow. Desktop light/dark images were visually inspected and review stills/clips refreshed; clips remain controlled timeline exports, not real-time playback proof.
- Full browser suite: **34 passing / 3 failing** in the isolated run. The remaining failures are two desktop natural-exit timing assertions and the global-animation-cleanup assertion after skip. A first run concurrent with frame export was worse (31/37), so it was repeated without competing rendering. No test timeouts were relaxed or assertions removed to hide the failures. Software-browser real-time timing remains an unresolved limitation, not a verified device-performance result.
- Original blue branding has lower contrast on the dark scene without the white disc. It is deliberately not recolored or placed on a replacement white plate; this is a focused owner-review iteration, not visual acceptance.
