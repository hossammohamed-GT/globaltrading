# Global Trading — Architectural Glass Design System

> **Latest owner review:** the owner rejected the homepage composition and simple logo fade described below, then commissioned only a carefully reviewed cinematic logo-opening slice. See [Cinematic Logo Assembly](cinematic-logo-assembly.md). The supplied identity image remains a reference, but the earlier page composition and simple-opening prescription are not accepted and must not be treated as a mandate to extend the design.

## Design authority

The owner's latest instruction establishes the supplied legacy-site announcement image as the identity reference, combined with Global Trading's logo colors. It explicitly rejects the procedural 3D homepage and the previous fractured-logo opening, requests more prominent glass, and selects `2026-12-08 11-46-40.mp4` as the motion reference.

This instruction supersedes the earlier requirement to preserve cinematic introduction revision 2 and the earlier procedural-world implementation direction. It does not authorize a maintenance announcement, a mandatory countdown, other pages, backend integration, deployment or copying another studio's assets. The existing product-led content requirements remain: both brands, understandable categories, source-grounded products and useful project discovery.

![Owner-supplied identity reference](references/owner-glass-identity.webp)

The reference image is retained only in design documentation, not distributed as a production homepage image.

## Identity principles

1. **Architecture before effects.** Use carefully composed architectural imagery with believable stone, timber, metal, reflections and light. Do not replace art direction with primitive geometry.
2. **Glass is a visible material.** Smoky translucent surfaces, a fine silver-lit edge, restrained internal highlight and soft shadow establish layering. Do not apply opacity to the whole panel and weaken its text.
3. **Blue and silver identify Global Trading.** Warm stone and amber practical lighting belong to photography, not the primary interface palette. Gold is not the universal action or text color.
4. **One continuous atmosphere.** Preserve architectural cues through opening, brands, discovery and project closing. Transition the content's visual density without making visitors navigate an abstract scene to find products.
5. **Real product identities remain separate.** Concept imagery is not a manufacturer model, technical drawing, offer or verified portfolio project.

## Palette and material tokens

The existing controlled 01-light / 06-dark base roles remain intact in `frontend/src/styles.css`. The new identity changes their composition and material treatment rather than silently replacing them with a gold palette.

| Role | Light | Dark |
|---|---|---|
| Background | `#eef2f6` | `#081b27` |
| Surface | `#ffffff` | `#102d3d` |
| Soft surface | `#e3eaf2` | `#1c4256` |
| Foreground | `#15283f` | `#eaf8ff` |
| Muted foreground | `#526176` | `#aacbdc` |
| Line | `#c5d0de` | `#426d83` |
| Accent | `#064b98` | `#92d5ff` |
| On accent | `#ffffff` | `#0f3044` |
| Secondary | `#2b6982` | `#9ae3dd` |
| Existing glass | `rgba(255,255,255,.86)` | `rgba(16,45,61,.84)` |
| Architectural tint | `#cfdeed` | `#20536b` |

Material extensions:

- `--panel-glass`: light `rgba(246,249,252,.9)`; dark `rgba(12,31,46,.9)`. Provides a reliable text-reading surface even over complex imagery.
- `--chapter-wash`: light `rgba(238,242,246,.94)`; dark `rgba(8,27,39,.92)`. Quietens the persistent image under dense product/category content without erasing architectural continuity.
- `--glass-shadow`: one inset light line plus a broad, low-opacity depth shadow; never a hard neon glow.
- Existing `--glass-edge` and `--glint` provide theme-specific highlights. Blur enhances the material where supported; opacity, border and gradient must preserve the design without it.

The photographic opening uses a deliberately stable dark-reading context in both themes: white/silver type, pale-blue primary action and a dark navy smoky lens. These local context values do not redefine the application-wide semantic roles. A theme switch still updates the navigation, discovery, products and dialogs.

## Shape, typography and spacing

- **Signature silhouette:** a broad curved glass lens with a thin illuminated outline. Use it in the opening rather than repeating decorative circles behind every section.
- **Containers:** 22–32 px rounded corners; one more generous arch/elliptical corner is appropriate for a flagship closing or opening panel. Images receive slightly tighter internal corners.
- **Actions:** restrained pill buttons; circular icon controls only when the function is obvious and the accessible name is explicit. Main controls target at least 44 px interaction height.
- **Typography:** clean sans-serif for navigation, product names, body copy and actions. A restrained Georgia editorial accent can soften a flagship phrase; do not distort the logo or convert every product heading to display serif.
- **Hierarchy:** one homepage H1; large but bounded chapter headings; readable body copy; microcopy only for non-essential labels. Titles must fit 320 px without horizontal scrolling.
- **Rhythm:** wide desktop gutters and intentional room around product identity; approximately 16–24 px gutters on small screens. Dense product data needs a calm surface, not full-strength imagery immediately behind text.
- **Forbidden:** checker/tile/blueprint-style decorative backgrounds, fake loading readouts, excessive glow, low-poly sanitaryware used as branded product imagery, automatic availability/price promises, ornamental UI that obstructs discovery.

## Component rules

| Component | Treatment |
|---|---|
| Header | Theme-aware frosted surface, silver lower edge, brand mark kept intact, clear navigation inside a restrained glass capsule |
| Opening | Full architectural image, smoky curved lens, blue/silver action, direct brand/category/product entry; no mandatory development notice or countdown |
| Brand introduction | Rounded material panels; genuine source imagery remains individually attributed |
| Category discovery | Architectural arch illustration and glass index; filtering remains ordinary accessible buttons rather than a camera gesture |
| Product edit | Quiet white image wells inside glass-framed cards; name, brand, code where verified, source detail and saved state remain readable |
| Filters | One clear frosted toolbar, visible selected state, labeled category control, truthful empty results |
| Dialogs | Native modal behavior, glass-enhanced readable surface, obvious close, keyboard dismissal and focus return |
| Project closing | Large glass panel over the same atmosphere; source-linked saved references and explicitly local-only brief download |
| Experience control | Small pause/resume control for decorative scene motion; reduced-motion preference takes priority |

## Motion reference: observation versus implementation

The selected recording shows a coherent pastel architectural world, reflective water-like motion, layered typography, a reframing/distortion into a gallery, and a related architectural contact setting. The screen recording cannot establish whether the original uses real-time 3D, rendered video, frame sequences or a hybrid. Do not document speculation as a technical fact.

The current original implementation uses an optimized static architectural image with subtle scroll-bound scale/translation and persistent imagery behind quiet chapter washes. HTML remains selectable and usable. It does **not** reproduce the recording's animated water, distortion shader, gallery warp or contact-room camera transition. It is the new design-system application and a lower-cost motion foundation, not a claim of an exact visual replica.

No reference frames, recordings, source code, geometry or textures are deployed. Reproducing richer authored scene animation would require an original, reviewed media/animation asset and a measured delivery strategy; it is not achieved merely by adding CSS blur or Three.js.

### Current opening

Display the actual supplied logo as one undistorted image within a silver-toned portrait surface and frosted architectural frame. Fade in the identity, then dissolve the veil into the homepage. Nominal sequence length is 2.2 seconds after image decoding, with a 3.5-second safety timeout from setup. It is not a network progress bar, simulated 3D reconstruction or fly-to-header sequence.

Skip, replay, image-error escape, resize escape, background-tab escape, reduced motion and Save-Data remain supported. Skipping with keyboard restores the content focus destination. No event submits data.

## Performance and accessibility

- No WebGL renderer, Three.js bundle, continuous video or idle animation loop in this revision. Scroll events coalesce to one animation-frame update; no self-scheduling render loop.
- Stop scene movement for reduced motion and when manually paused. Save-Data starts in the still experience. Nothing important is hidden behind motion.
- Do not put full-viewport backdrop blur on the animated introduction. Use bounded material surfaces and gradient/edge treatment instead; large software-rendered blur proved unnecessarily costly during review.
- Disable backdrop filtering for reduced transparency and Save-Data/minimal-effects mode. Use solid readable surfaces where required. Unsupported blur must not remove content or controls.
- A failed atmospheric image falls back to the navy background; product/reference imagery has its own honest unavailable state. No catalog fact depends on successful decorative-media loading.
- Preserve visible keyboard focus, native dialog semantics, focus restoration and no horizontal overflow. Automated accessibility tests complement, not replace, human/device review.

## Asset provenance

- `images/atmosphere/architectural-suite.webp`: new AI-generated architectural illustration for this homepage; stone/walnut/silver/dusk composition. Not supplied manufacturer photography, an exact model, an approved installation or a completed Global Trading project. The preview footer makes the origin explicit.
- Desktop source rendition: 1376 × 768, approximately 108 kB WebP; responsive 860 × 480 mobile rendition: approximately 33 kB WebP. No generated PNG master is shipped.
- Existing LUFLY/DEANTE product references and company-profile images retain their provenance in [Product-Led Homepage](../architecture/product-led-homepage.md). Their continued use does not turn the new illustration into manufacturer imagery.

## Review status

The design identity reference is owner-selected. This particular homepage composition and motion treatment still require owner visual review; passing tests is not creative acceptance or a claim of parity with the recording. The scope remains the frontend homepage only, with no merge or deployment authorized.

### Implementation verification

- Final production build succeeds without budget warnings: 321.50 kB initial output, approximately 81.84 kB estimated transfer. The former approximately 597 kB raw lazy Three.js world chunk is no longer produced.
- Unit suite: **11 passed across four files**.
- Browser suite: **27 passed in a complete run**, including desktop/mobile in both themes, category/brand filtering, source-linked detail dialogs, local brief download, saved-reference removal, image failures, still-motion preferences, Save-Data, intact-logo reveal/replay/skip, missing logo, unavailable storage and decoding timeout.
- Automated Axe WCAG 2 A/AA and 2.1 AA checks found no violations in the tested homepage and modal states. This is not an accessibility certification.
- Screenshots reviewed at 1440 px in both themes and 390 px dark; browser overflow checks also cover 320 and 768 px. All four selected product images loaded locally. Software-rendered Chromium is not a representative real-phone/Safari performance benchmark.
- The opening tests allow a longer wall-clock observation window for software-rendered desktop compositing; the application still has its own nominal 2.2-second sequence and 3.5-second safety timeout. No performance equivalence to the reference site is claimed.

### Homepage review captures

These are captures of the implemented homepage in reduced-motion mode, not separately generated interface mockups and not owner acceptance.

![Desktop homepage application of the identity](references/architectural-glass-1440.webp)

![Mobile homepage application of the identity](references/architectural-glass-390.webp)
