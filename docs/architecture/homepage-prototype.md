# Homepage — Frontend Experience Prototype

> **Historical implementation:** the image-led composition below has been superseded by the [connected 3D homepage](immersive-homepage-prototype.md). Its asset usage, dependency list and test results describe the earlier prototype, not the current homepage.


## Authority and scope

The owner approved implementation of the proposed complete homepage narrative: cinematic logo entry, an architectural opening scene, a closer material perspective, product-world discovery, LUFLY/DEANTE discovery, a considered selection and a project-oriented closing. This supersedes the earlier opening-logo-only implementation boundary for this homepage prototype.

This remains a frontend-first static prototype, not full SRS approval or authorization for backend, database, account, payment, quotation or other business-module implementation. Final marketing copy, manufacturer assets, catalog identity and production contact submission still require review.

## Implemented experience

| Scene | Implementation |
|---|---|
| Entry | Existing cinematic logo assembly, letter reveal, truthful sequence percentage, skip and reduced-motion behavior retained |
| 01 — Perspective | Large conceptual architectural interior; title and primary collection link reveal after the logo docks into the fixed header |
| First scroll | On eligible desktop screens, a short native-scroll sticky scene zooms toward the material detail and transitions the title into “Every surface. Every detail.” No wheel/touch interception or forced scroll advancement |
| 02 — Details | Editorial metal-and-stone study, material-led copy and a collection link |
| 03 — Worlds | Staggered bathroom and fitting panels; links select the corresponding concept category before navigating to the selection |
| 04 — Brands | LUFLY/DEANTE selection changes the editorial setting and copy; a bounded crossfade connects the settings. No imagery is presented as a manufacturer product photograph |
| 05 — Selection | Typed, unbranded fixtures with category filters, result count, accessible concept-detail dialogs and a handoff into the project brief |
| 06 — Project | Project-oriented closing, the exact source-01 foreground architectural drawing, and a local brief-draft tool |
| Footer | Section navigation, entry replay, back-to-top link and an expandable explanation of the prototype |

The page is English-only and LTR. No invented project credentials, historical performance figures, customer logos, supplier certifications, available-stock badges, delivery promises, manufacturer specifications or commercial prices have been added.

## Frontend organization

- `app.*`: header, responsive navigation, theme control and intro/home coordination.
- `home/home.ts`: composition of homepage scenes.
- `home/hero.*` and `home/scene-motion.ts`: entry destination and bounded desktop scroll scene.
- `home/worlds.*`: materials and discovery panels.
- `home/brands.*`: local brand-discovery state.
- `home/concepts.ts`: readonly, typed editorial fixtures, clearly separate from actual SKU or manufacturer records.
- `home/products.*`: filters and native modal preview.
- `home/project-contact.*`: local project-draft preparation and text export.
- `home/architectural-mark.*`: source-01 foreground SVG, copied exactly from the original design explorer scene; no decorative square/grid background is introduced.
- `home/site-footer.*`: navigation, replay and prototype explanation.

No additional runtime or animation dependency was installed for this homepage. All media is local. The production build remains browser-only static output under `frontend/dist/frontend/browser/`; no Node production service is required. Existing SSR scaffold remains inactive. The review preview serves only that browser output, not repository documents or source references.

## Themes and imagery

All eleven controlled roles in each mode remain unchanged from `docs/design/direction-08-pairing.json`: source-01 light and exact source-06 dark. Fixed white text and protective neutral scrims are used over photography for contrast, separately from page-surface theme roles. Glass remains confined to a small control; there is no full-screen moving blur.

See the [homepage asset register](../design/homepage-asset-register.md). The three photographic studies are AI-generated, unbranded concepts, not real company projects or LUFLY/DEANTE product evidence. Visible scene labels, selection disclaimers, detail-dialog notices and footer information communicate this boundary. The actual supplied logo is preserved. LUFLY/DEANTE names are plain presentation typography, not newly invented official logo assets.

## Local brief behavior

“Prepare a project brief” and the concept-to-brief handoff open a native dialog. The visitor can enter a project name, select a project type, add notes and download a plain-text draft. The selected concept is included when applicable.

- No inquiry is submitted, no staff notification is simulated and no successful-send confirmation appears.
- No backend, external form service, email endpoint or analytics call is connected.
- No personal contact details, payment fields or upload pipeline are requested.
- Form contents remain in page memory only until the page is discarded. No form content is placed in local/session storage. A downloaded file is controlled by the visitor.
- The download explicitly states that it has not been submitted to or received by Global Trading.
- Object URLs are revoked when replaced or when the component is destroyed.

A real inquiry/contact flow must be commissioned and connected separately. This local tool is not a substitute for the SRS-defined production inquiry/quotation journey.

## Motion, input and accessibility

- Native anchors and native scrolling remain available; no snap lock, wheel interception, forced orientation or audio is introduced.
- The desktop scene uses IntersectionObserver and a passive scroll listener. At most one animation-frame callback is queued per event burst, and only for the active scene. There is no perpetual render loop. Geometry reads and a scoped CSS property update occur within that callback.
- Sticky motion is enabled only at widths of at least 1000px with no reduced-motion preference and no save-data flag. Mobile/touch-width layouts use normal vertical content; the readable content is the baseline if enhancement APIs are unavailable.
- Preference changes disable the desktop scene. Backgrounding suspends its scroll listener. Destruction removes observers, listeners and pending frames.
- Images below the hero use lazy loading, responsive renditions are supplied where useful, and media containers reserve layout space.
- Mobile navigation is a disclosure, not a focus-trapped modal; its state is announced, links close it, and Escape closes it and restores the toggle focus.
- Content and footer controls are inert during the bounded entry. Immediate intro skip and skip-to-content remain available.
- Product and brief dialogs use native modal semantics, focus containment and Escape behavior. Product dialogs restore focus to their invoking card.
- One h1, labeled sections, alt text, visible focus indicators, filter pressed states, live result counts and explicit form labels are included.

## Build, test and evidence

Use the commands in [logo prototype build and review instructions](logo-introduction-prototype.md#build-and-review). The same frontend scripts and static-output path apply. Run browser checks against an already running development or static-output server; `PREVIEW_URL` can override the base URL.

Verification on the current static build:

- `npm run build`: PASS, no budget warnings. Initial JS/CSS: **298.08 kB raw / 77.26 kB estimated transfer**. No performance threshold was raised for this homepage.
- `npm test -- --watch=false`: **8 PASS**, including theme resilience and editorial-fixture boundaries.
- `npm run test:e2e`: **22 PASS**, covering the existing entry plus the homepage, desktop/mobile light/dark, responsive navigation, 320px/768px overflow checks, brand state, category handoff, filters, native modal focus/Escape, local brief contents/download, no network submission, scroll enhancement and reduced-motion fallback.
- Automated WCAG A/AA scans report zero violations for the four settled desktop/mobile theme states, their product-preview dialogs, and the tested project-brief dialog. This is not accessibility certification.
- Desktop sections and the mobile layout were inspected visually. The original source-01 illustration and all 22 controlled theme tokens were checked for equality with their source definitions.
- SRS validator and whitespace checks remain clean. No SQL, backend or production-data change is included.

The logo is 69,710 bytes. The desktop hero is 78,514 bytes and its smaller rendition is 42,824 bytes. Asset byte sizes and build transfer estimates are not field-performance scores; real cold-network, physical-device and cross-browser checks remain necessary. No Lighthouse score or universal frame-rate guarantee is claimed.

## Review and next boundaries

Review the complete narrative, both themes, image crops, section density, first-scroll comfort and concept-to-brief interaction. Before production, replace conceptual imagery with authorized, verified product assets, approve the copy and actual category hierarchy, commission the catalog/contact destinations, connect approved APIs, complete SEO/indexing decisions, and test representative physical devices. The current `noindex,nofollow` review marker is deliberately retained.
