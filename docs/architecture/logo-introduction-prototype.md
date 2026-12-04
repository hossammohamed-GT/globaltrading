# Logo Introduction — Frontend Prototype

> Scope history: the owner subsequently authorized the complete static homepage. The entry implementation described here is retained and now hands off to the [homepage prototype](homepage-prototype.md), which supersedes the earlier minimal-destination-only boundary below. Earlier entry-only measurements are historical, not the current complete-homepage bundle size.

## Authorization and boundary

The owner explicitly authorized the opening-logo implementation in the existing Angular frontend, one step at a time, with direction 01 light / direction 06 dark and performance-conscious glass. This is within the bounded frontend-first exception, not full SRS approval.

This iteration implements the introduction and a minimal destination/review shell only. The headline, supporting text, header arrangement and replay controls are review material, not an approved homepage composition or final marketing copy. No catalog, product journey, backend, authentication, order, quotation or payment implementation is included.

## Experience — Revision 2

The owner found the first version too ordinary and requested a more cinematic sequence, independent company-name animation and a percentage-style readout. Revision 2 replaces the simple fade/hold rather than adding a heavier motion engine.

- Three masked facets of the supplied symbol enter in staggered motion and resolve into the intact original image. A silhouette-clipped light pass follows the assembly.
- The independent display title **GLOBAL TRADING** reveals letter by letter through clipped word containers: one line on desktop and two lines on mobile. This is an animated presentation title, not a replacement logo or a newly approved brand typeface. The display title exits as the original raster wordmark appears, preserving the final branded composition.
- A single shallow orbital arc is drawn behind the symbol. A bounded ambient-light scale/opacity movement provides depth without video, WebGL, a decorative grid or a full-screen blur.
- A three-phase console follows **FORM → IDENTITY → ARRIVAL**. The percentage is explicitly labeled **INTRO SEQUENCE**, not loading: it samples the actual master animation clock every 80 milliseconds. It is neither random nor fabricated network progress. It reaches 100 at completion of the four-second choreography, then exits after a 180 ms completion beat. Decorative numerical updates are hidden from assistive technology; the existing concise status and skip controls remain accessible.
- The complete logo scales and translates continuously into its real header position. Destination geometry is measured once before animation; there is no per-frame layout-reading loop.
- Normal duration is approximately 4.18 seconds after image decoding. A 5.5-second safety timeout starts before decoding and can truncate the sequence when needed. Skip is always immediately available.
- The introduction runs on each full opening/refresh for this review prototype. A once-per-session policy remains a future decision, not implemented approval. Replay is available without refreshing.
- The theme switch stays available during the introduction. It defaults to an existing valid selection or the operating-system preference, and saves an explicit choice when storage permits.
- Theme tokens preserve all eleven source roles per mode from `docs/design/direction-08-pairing.json`. Small auxiliary glint/edge alpha tokens do not replace those controlled roles.
- Public UI is English-only and LTR. No audio, fake loading percentage, scroll hijacking, orientation lock or external content is used.

## Implementation

- `frontend/src/app/intro/`: isolated opening component, bounded Web Animations API sequence and deterministic cleanup.
- `frontend/src/app/core/theme.ts`: theme state with safe storage fallback.
- `frontend/src/app/app.*`: minimal review shell and logo destination.
- `frontend/public/brand/global-trading.webp`: 840 × 730, 69,710-byte derivative of the supplied 2272-square raster logo. Original proportions, artwork and blue/grey brand colors are retained; white-background removal and edge alpha are a raster adaptation, not a newly drawn vector master. A supplied transparent/vector master would improve the dark-mode edge quality.
- No third-party animation code or motion library was copied. Browser APIs drive primarily transform/opacity effects; the light pass uses a static logo mask. Short logo clipping and a single SVG stroke-dash effect are bounded paint work, not claimed to be compositor-only. Thirteen letter elements and three reused-image facets add no additional image download.
- Glass is restricted to two small controls with an 8px backdrop blur, never a full-screen moving blur. Solid translucent backgrounds remain available when backdrop filtering is unsupported; reduced motion, reduced transparency and save-data modes disable glass blur.
- No continuous animation or render loop remains after completion. Completion, skip, resize and component destruction cancel animations and remove listeners, the 80 ms readout interval, the completion beat and the safety timeout. The style warning threshold is now 5 kB per component (previously 4 kB) for the responsive opening choreography; the 8 kB style error ceiling and initial-bundle ceilings remain unchanged. The opening stylesheet compiles to approximately 4.88 kB.

## Accessibility and resilience

- Skip intro is keyboard accessible immediately. Skip to content also ends the sequence.
- Normal automatic completion does not steal focus. Keyboard activation of Skip intro returns focus to the main destination.
- Reduced motion and save-data skip the sequence. Changing reduced motion during playback also exits it.
- Resize/orientation-related viewport changes finish the sequence instead of flying toward stale header coordinates. Backgrounding the document also finishes it.
- Image decoding errors, missing Web Animations support and delayed decoding lead to a usable destination rather than a stuck overlay. Failed logo loading leaves the accessible text brand visible.
- Storage failures do not prevent theme switching.
- The document has English/LTR metadata, a meaningful title, landmark structure, status text, focus outlines and no-JavaScript text. `noindex,nofollow` is intentional for this review prototype and must be revisited for production.

## Build and review

From `frontend/`:

```sh
npm ci
npm start -- --port 4200
npm test -- --watch=false
npm run build
```

The configured development server listens on `0.0.0.0` and permits proxied review hosts. This development-only configuration is not a production server recommendation.

The build emits static files under `frontend/dist/frontend/browser/`. Production does not require Node.js. The generated SSR scaffold remains unused; SSR entries and hydration are not in the active build configuration. No deployment or production-data changes are made here. Serve only the emitted browser directory, not the repository or `docs/`.

Browser checks require a running review server and Chromium:

```sh
npx playwright install chromium
npm run test:e2e
```

`PREVIEW_URL` can point at an already running static build server. `CHROMIUM_EXECUTABLE_PATH` optionally selects an installed Chromium executable in restricted environments. Browser results are ignored by Git. Accessibility checks are automated evidence for the tested states, not a certification or a replacement for assistive-technology review.

## Verification result

- Production build: PASS; initial JavaScript + CSS 244.73 kB raw, estimated transfer 66.67 kB, plus the separately cached 69.71 kB logo. These are build estimates, not field-performance scores.
- Angular unit tests: 6 PASS.
- Chromium browser tests: 13 PASS against the revision-2 production static build, including light/dark at 1440 × 1000 and 390 × 844, 320px overflow/keyboard checks, continuous flight-to-header alignment within one CSS pixel, replay/skip/focus, theme persistence, preference changes, resize, failed image, blocked storage, stalled decoding timeout save-data behavior, percentage-to-master-clock correspondence, 100% completion and no remaining animations after completion/skip.
- Automated WCAG A/AA checks: zero reported violations for the four settled desktop/mobile theme states.
- Desktop and 390px-mobile opening, full identity title and settled states inspected visually in both themes. Cross-browser Safari/Firefox, physical low-end-device profiling and a transparent/vector source logo remain follow-up quality checks. No claim of a live reference-animation audit or identical reference implementation is made.

### Bounded performance smoke check

A local Chromium check of the static build at 390 × 844 with 4× CPU throttling completed without runtime errors or remaining document animations. It reported one 154 ms startup long task and no further long tasks during the sampled six-second window. The sample used local/cached assets and is not a cold-network test, a frame-rate guarantee, a field metric or proof of physical low-end-device performance. Do not infer a Lighthouse score from it. The new estimated initial transfer is approximately 3.3 kB above revision 1; the same logo asset is reused.

### Reference access and reuse

The Lando Norris page was retrieved again as text, including its loading-entry content; the Active Theory fetch returned HTTP 500. Neither result provides an observation of the current live motion. No reference JavaScript, artwork, fonts or protected site components were copied. The updated sequence is an original implementation guided by the owner's selected direction, not an assertion of pixel/motion fidelity to those sites.
