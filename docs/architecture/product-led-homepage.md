# Product-Led Homepage — Current Frontend Implementation

> **Current visual revision:** the owner subsequently rejected the procedural scene and fractured-logo opening and selected the legacy-site glass identity plus the `11-46-40` recording. The product references/discovery functions below remain, but current visuals, motion, assets and superseding rules are in [Architectural Glass Design System](../design/architectural-glass-system.md). Three.js and the assembly/finish controls have been removed.

## Authority and acceptance status

The owner explicitly commissioned implementation after supplying the LUFLY and DEANTE websites and rejecting the previous abstract 3D demonstration. This is a homepage-only frontend revision. It does not authorize other public routes, database/API integration, production deployment, commercial transactions or full SRS approval.

The current result is an implemented review version, not a claim of reference-studio parity, manufacturer-accurate 3D assets, production asset clearance or owner visual acceptance. It supersedes the compositions described in the earlier image-led and connected-procedural homepage implementation records.

## Homepage structure and behavior

| Area | Current behavior |
|---|---|
| Entry | Existing cinematic logo sequence, skip, replay and controlled themes retained |
| Company opening | Clear sanitaryware/material positioning, direct selection/category links and both brand entry controls; no long abstract-story prerequisite |
| Spatial setting | One persistent Three.js scene across six camera stops: a floating vanity, basin/fitting concept, framed wall, mirror-like surface, pendant lights, fluted screen, steps and material samples. This is an original application study, not a branded product model |
| Brands | LUFLY uses the actual mapped `1610-0202` product reference photo; DEANTE uses an interior setting from the supplied company profile. Each brand has a discovery control and source-site link |
| Categories | Seven normalized discovery labels: Washbasins, Taps & mixers, Showering, Bath mixers, Sanitaryware, Kitchen and Accessories. Brand filtering exposes only categories grounded in the reviewed sources; it is not a claim that the reviewed taxonomy is exhaustive |
| Product edit | Four source-grounded references, two per brand, with local imagery. Brand/category filters intersect; a category without a curated sample has an honest empty state and source link, not invented items or an out-of-stock claim |
| Reference dialog | Native accessible modal, source link, verified identity, restrained summary and clear specification/sourcing limitations; no prices or stock |
| Saved references | Add/remove a product from a transient page-local selection; the closing section shows saved names |
| Wider company offering | Lighting and stone application studies from the historical company profile, explicitly not a verified completed-project portfolio |
| Project closing | Saved brand/name/model/source references are included in a locally downloaded text brief; nothing is submitted, emailed or persisted remotely |

The old numbered spatial navigation was removed in favor of direct commercial-content navigation in the existing header. Camera pause and simplified-view controls remain. Concept finish/assembly exploration is separated from product references and labelled as a scene study, not a product configurator.

## Data and source boundaries

`showroom-data.ts` contains a small editorial data set, not a catalog replica or import:

- LUFLY Above Counter Wash Basin — `1610-0202`.
- LUFLY Wall Hung Water Closet — `1620-112`.
- DEANTE AGAWA Washbasin Tap, Tall.
- DEANTE AGAWA Washbasin Tap; its displayed image is an actual spout close-up, described as such in the dialog.

LUFLY detail pages and DEANTE homepage listings establish the website references. DEANTE numeric URL identifiers are deliberately not represented as manufacturer SKUs. The LUFLY WC's dimensions differ between the supplied historical pack and current website, so no dimensions are published for it; the UI asks for technical confirmation. Only the inspected `1610-0202` dimensions are shown, as source dimensions rather than an approved specification.

No manufacturer warranty, compliance, dispatch, savings, stock, PLN/AED price, converted USD amount, exclusive-distribution statement or checkout promise is copied into Global Trading's homepage. Nothing from the reference database is imported or executed.

## Asset provenance and optimization

### LUFLY product imagery

Read the supplied Drive product-assets package and its associated asset mapping spreadsheet. Used only the explicit product-code-to-photo-filename mapping to select the two images:

| Current local derivative | Supplied mapping | Use |
|---|---|---|
| `images/showroom/products/1610-0202.webp` | `1610-0202` → `22.png` | Reference card, dialog and LUFLY introduction |
| `images/showroom/products/1620-112.webp` | `1620-112` → `1.png` | Reference card and dialog |

The association was not guessed from row order, a visually similar model or a third-party repository. The original ZIP and mapping export remain in ignored research cache. The spreadsheet also includes commercial/project fields; these are not used, copied into source, imported, deployed or represented as platform policy.

### DEANTE reference imagery

Retrieved cached image-search renditions of actual image URLs associated with the supplied site. The direct website detail requests failed; identity evidence remains the retrieved homepage/listing links, with this limitation retained in the source review.

| Local derivative | Source image / listing | Use |
|---|---|---|
| `images/showroom/products/agawa-tall.webp` | `https://deante.net/24-home_default/agawa-washbasin-tap-tall.jpg`, exposed on the homepage | Tall AGAWA reference |
| `images/showroom/products/agawa.webp` | `https://deante.net/52-medium_default/agawa-washbasin-tap.jpg`, associated with `/washbasin-taps/23-agawa-washbasin-tap.html` | AGAWA spout detail; not a whole-product or technical drawing |

The original image-search files are not deployed. Renditions are modest source-resolution references, not newly generated manufacturer imagery or high-resolution campaign masters.

### Company-profile application studies

Extracted the individual images from the supplied June 2024 company profile on `origin/main`, without recreating or inventing project photographs:

- Page 21, DEANTE interior setting → `images/showroom/deante-setting.webp`.
- Page 22, decorative lighting setting → `images/showroom/lighting-setting.webp`.
- Page 23, stone architectural setting → `images/showroom/stone-setting.webp`.

These are identified as historical company-profile settings, not as currently verified Global Trading completed works. The profile PDF itself is not shipped in the frontend. All local reference images are optimized WebP files, lazy-loaded below the opening. Production publication rights, current brand approval and higher-resolution originals still require review. Review access is not a blanket redistribution license.

There are no runtime requests to manufacturer sites for images, fonts or scripts. Source sites are opened only by the visitor's explicit external-link action. A failed local image shows an expressly unavailable-image state and retains product identity/source navigation; its generic category line art is not presented as the exact product shape.

## Frontend responsibilities

- `home.*`: composition, shared brand/selection state, source-detail dialog, brief handoff and persistent-scene lifecycle.
- `showroom-discovery.*`, `showroom-products.css`: normalized categories, intersecting filters, result/empty states, reference cards and saved state.
- `showroom-data.ts`: typed, source-linked editorial references and category mappings.
- `reference-image.ts`: local image rendering and honest failure presentation.
- `category-mark.ts`: original generic illustrative category icons, not technical drawings.
- `immersive/world.ts`: original geometry, materials, environment, six camera stops and disposal; no copied manufacturer models.
- `project-contact.*`: retained local-only text-brief download, now accepting saved references and supporting a hidden duplicate trigger.

Layout changes are observed to refresh chapter offsets. Rendering remains event-driven and stops at idle, offscreen or in a background tab. Save-Data begins in the source-01 illustrated fallback, reduced motion uses discrete camera stops, and WebGL failure/context loss preserves semantic content. Production remains static browser output without a Node runtime.

## Verification and limitations

- Unit suite: **11 passed**.
- Browser suite: **27 passed in the complete run**, including all retained intro cases, four light/dark desktop/mobile combinations, local image loading, six scene stops with persistent canvas identity, filtering, unsupported-category reset, honest empty state, product dialog accessibility/focus restoration, save/remove/export of source references, local-image failure, pause/idle/simple mode, Save-Data, unavailable WebGL and synthetic context lifecycle.
- After the final LUFLY introduction image swap, the production build passed without warnings and all five targeted desktop/mobile theme and saved-reference scenarios passed again. Final initial bundle: 329.86 kB raw / 84.59 kB estimated transfer; lazy 3D chunk: 597.19 kB raw / 125.45 kB estimated transfer.
- Axe WCAG 2 A/AA and 2.1 AA: no violations in tested homepage, intro, reference-dialog and brief-dialog states. Automated checks are not full accessibility certification.
- Browser review caught a 320 px heading overflow and an unintended mobile flex-layout override after stylesheet splitting; both were fixed before the final full suite.
- Visual screenshots inspected at 1440 px in both themes and 390 px dark: opening, brands, categories, selected products and closing. All four reference images loaded locally with valid intrinsic dimensions; no horizontal overflow at those sizes. Browser tests additionally cover 320 and 768 px.
- One earlier software-rendered run missed a final camera-stop assertion within the default five-second polling window. That scenario passed three repeated targeted runs. The final full run uses an explicit 15-second stop-assertion window for the software-rendered environment while retaining the same exact target-position requirement. No frame-rate guarantee is inferred.

The sandbox uses headless software rendering and responsive emulation, not representative physical phones, Safari or a calibrated desktop GPU. Real-device frame time, thermal/battery impact, network audit and final visual acceptance remain outstanding. The scene's mirror is environment-mapped, not a live planar reflection; there is no water simulation, particle transformation system or manufacturer-accurate interactive product model. The homepage is more product-led and useful but should not be described as having achieved the recorded reference sites' production art quality merely because it compiles or passes tests.
