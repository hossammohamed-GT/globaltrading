# UI Design Research — Findings and Options

| Field | Value |
|---|---|
| Document | GT-DES-STUDY |
| Revision | 1.0 |
| Date | 2026-12-02 |
| Status | Recommendations for review; not a final visual specification |

Reference IDs link to the [annotated library](reference-library.md). Findings synthesize the reviewed material; project recommendations are proposals unless explicitly marked confirmed.

## Current Decision Notice
The owner has subsequently [approved direction 07 colors only](approved-colors.md) and prohibited decorative square/grid backgrounds in new designs. Typography and fixed page composition remain unapproved. Current discussion concerns [V1 detail agreement](../planning/v1-agreement.md). The earlier proposals below are retained as research, not approval to implement them.

## 1. Evidence and Design Priorities

| Evidence | Consequence for Global Trading |
|---|---|
| Material 2 documents paired foreground/background roles but is no longer maintained; Material 3 develops semantic roles. [R-01](reference-library.md#r-01), [R-06](reference-library.md#r-06) | Preserve the requested legacy reference while using current role-based thinking. Do not copy a dated palette as the project identity. |
| Carbon distinguishes categorical, sequential, diverging, and alert colors. [R-02](reference-library.md#r-02) | A chart palette is not a website brand palette. Establish separate data and status semantics. |
| Carbon, Spectrum, Atlassian, Radix, and USWDS organize roles, layers, and states rather than isolated attractive swatches. [R-07](reference-library.md#r-07), [R-09](reference-library.md#r-09), [R-10](reference-library.md#r-10), [R-11](reference-library.md#r-11), [R-16](reference-library.md#r-16) | Build one coherent token model with explicit mappings for both themes and every interactive state. |
| Fluent distinguishes solid material from acrylic and other native material types. [R-08](reference-library.md#r-08) | Glass should describe a layer's purpose, not cover every surface. Native Mica is not equivalent to browser blur. |
| The Gemini case study connects gradients, geometry, and bounded motion. [R-03](reference-library.md#r-03) | Explore controlled energy in the public identity without imitating Gemini or overwhelming product presentation. |
| Platform guidance emphasizes rendering cost and user motion preferences. [R-13](reference-library.md#r-13), [R-14](reference-library.md#r-14), [R-15](reference-library.md#r-15) | Expressiveness must survive reduced-motion mode, no-blur fallback, touch use, and slower devices. |
| Galleries expose visual possibilities, not verified quality. [R-05](reference-library.md#r-05), [R-21](reference-library.md#r-21)–[R-23](reference-library.md#r-23), [R-29](reference-library.md#r-29)–[R-31](reference-library.md#r-31) | Later collect licensed, page-specific examples and evaluate them against actual tasks. No individual showcased implementation is endorsed here. |

## 2. Confirmed Requirements and Open Choices

**Confirmed:** English-only public website; light and dark visual modes; a strong preference for glass and impressive animation balanced against performance; existing V1 and hosting constraints.

**Not yet selected:** final brand colors, typography, icon family, density values, radius/spacing scales, theme default and persistence, library, motion engine, animation durations, glass opacity/blur values, and binding performance budgets.

The following is a proposed specification structure, not a delivered token set or approved design.

## 3. Color Architecture

### 3.1 Three Levels
1. **Primitive values:** brand and neutral ramps, semantic hue ramps, alpha values, spacing, type sizes, radii, elevation, durations, and easing.
2. **Semantic roles:** `surface.canvas`, `surface.panel`, `surface.raised`, `text.primary`, `text.secondary`, `text.inverse`, `border.default`, `border.strong`, `action.primary`, `action.onPrimary`, `focus.ring`, `status.error`, `status.onError`, `overlay.scrim`, and `material.glass`.
3. **Component roles:** a limited set of exceptions such as table row hover/selection, field invalid border, product-card surface, navigation glass, and chart axis text. Most components should reuse semantic roles rather than grow independent palettes.

Each role needs a value in **each** theme, intended usage, prohibited usage where relevant, and verified foreground/background pairings. Token names must describe meaning rather than the current hex color. Prefer a small auditable model over copying every token from several large systems. The Design Tokens Community Group format is a potential interchange model, not a W3C Recommendation or a tooling commitment. [R-35](reference-library.md#r-35)

### 3.2 Independently Mapped Themes

| Role | Light-mode intent | Dark-mode intent |
|---|---|---|
| Canvas | Quiet near-white foundation | Deep neutral foundation, not an indiscriminate black overlay |
| Panels and raised layers | Distinction through subtle tone, edges, and limited shadow | Distinction through deliberate tonal elevation, edges, and restrained shadow |
| Primary text | Strong contrast without making all text equally prominent | Soft light text with sufficient contrast, not universally pure white |
| Primary action | Brand-related fill with a verified paired foreground | Separately tuned fill and foreground; preserve recognizability without glare |
| Focus | Strong visible cue distinct from hover and selection | Equally visible on dark, glass, and image-backed contexts |
| Status | Meaning plus icon/label; separate role per state | Theme-specific tones and foregrounds retaining the same meaning |
| Glass | Strong enough tint to protect foregrounds over changing content | Separate dark tint and edge treatment, not just inverted light values |

Do not produce dark mode with a global inversion filter. Do not recolor product photographs, brand logos, or technical drawings indiscriminately. White-backed product imagery may need an intentional image well in either theme. Transparent logos need tested light/dark variants with approved brand usage.

**Proposed theme behavior:** honor system preference on first visit, offer a visible explicit override, persist the override locally, and avoid a wrong-theme first-paint flash. This behavior needs owner approval and must work with the static hosting/SEO strategy; it must not assume a production Node process. Define a legible default if storage or scripting is unavailable. No theme preference requires a customer account by default.

### 3.3 Data and Status Colors
- Categorical series need distinguishability and consistent identity across refreshes and themes.
- Sequential scales represent ordered magnitude; use perceived brightness intentionally in each theme.
- Diverging scales require a meaningful midpoint; do not use them merely for decoration.
- Reserve semantic colors for meaning: errors, warnings, success, and information need labels/icons and an agreed vocabulary. Do not make LUFLY/DEANTE identity colors imply stock or publication status.
- Charts require readable axes, labels, tooltips, selected series, and alternative textual/tabular information. Color is not the only distinguishing signal.
- Dashboard examples must stay within V1: publication/data-quality summaries, inquiries, and integration health. Do not imply that revenue, stock valuation, or fulfillment operations are approved for V1.

Reference: [Carbon data palettes](reference-library.md#r-02). Carbon's examples guide scale choice; Global Trading's actual series and palette still require design and testing.

## 4. Glass Without Losing Clarity

### 4.1 Recommended Material Hierarchy

| Surface | Proposed treatment | Reason / control |
|---|---|---|
| Public navigation over a hero | Bounded tinted glass, subject to contrast tests | Strong identity in a small area; increase opacity or use solid treatment over difficult imagery |
| Small popover or command surface | Selective frosted panel with clear boundary | Signals a temporary layer; cap the painted area and provide opaque fallback |
| Public feature callout | Occasional glass accent where background is controlled | Adds richness without competing with product imagery |
| Product specifications, downloads, and forms | Predominantly solid panels | Technical reading and error recognition take precedence over background effects |
| Administration tables and editing screens | Solid or lightly tonal surfaces | Stable contrast and scanning density; no blur per cell or row |
| Dialog backdrops | Simple scrim by default | Avoid stacking multiple full-screen filters beneath a dialog |
| Product cards in long grids | Solid, with restrained elevation/state changes | Prevent dozens of simultaneous blur regions during scrolling |

### 4.2 Guardrails to Validate
- Do not animate blur radius, large shadows, or full-screen filter fields as a default effect.
- Avoid nested backdrop filters and large overlapping transparent fixed layers.
- Every glass surface needs a legible opaque fallback when backdrop filtering is unsupported or disabled.
- Test the composited result, not just the tint swatch. Include bright, dark, high-detail, and moving backgrounds and content scrolling behind the header.
- Reduced motion and reduced transparency are different preferences. Where available, investigate reduced-transparency support; do not rely on it as the only fallback. Reduced-motion behavior can additionally simplify decorative materials but must address movement explicitly.
- Keep borders and foregrounds understandable in forced-colors/high-contrast use. Critical information cannot depend on a translucent edge alone.
- Treat graceful degradation as successful design, not an error screen. Browser support is not proof that blur is cheap on a particular device.

References: [Fluent materials](reference-library.md#r-08), [MDN backdrop filtering](reference-library.md#r-13), [WCAG text contrast](reference-library.md#r-12), [non-text contrast](reference-library.md#r-34).

## 5. Motion With a Performance Envelope

### 5.1 Motion Tiers

| Tier | Intended use | Proposed behavior | Reduced-motion equivalent |
|---|---|---|---|
| Functional | Focus, selection, validation, disclosure | Immediate feedback; short non-blocking transitions where useful | Direct state change; keep all feedback visible |
| Navigational | Menus, panels, route feedback | Small-distance movement or opacity; no delay before controls work | Instant change or restrained nonmoving fade |
| Editorial | Public hero, brand story, a selected product feature | One bounded sequence or user-triggered reveal; not continuous page-wide animation | Static composition with all meaningful content present |
| Advanced demonstration | A separately approved product interaction | Lazy load only if it explains an actual product benefit | Equivalent images, text, and usable controls |

Provisional timing bands for later testing: roughly 100–180 ms for small feedback, 180–300 ms for panels, and 400–700 ms for isolated editorial sequences. These are exploration ranges, not adopted requirements or universal accessibility thresholds. Never delay error messages, keyboard focus, or a user's ability to act until a decorative sequence completes.

### 5.2 Delivery Rules
- Start with CSS transitions/keyframes and native browser animation facilities for ordinary states. Prefer transform/opacity as the initial property choice, then profile actual effects.
- Use one optional animation engine only if a defined interaction cannot be maintained reasonably with native facilities. Do not add Motion and GSAP together by default.
- Avoid scroll hijacking, custom cursors replacing standard affordances, scroll-blocking introductions, hover-only essential content, and text that stays invisible until a reveal script runs.
- Do not recreate a large catalog DOM just to run a reveal. Avoid one scroll listener per product card; minimize observer/listener work and release it when views are destroyed.
- Stop/pause offscreen or inactive decorative animation; clean up timers/listeners on Angular route teardown. Prevent repeated animations from interfering with returning users.
- Avoid layout shifts by reserving image/media dimensions. Keep the hero's primary content and image discoverable without waiting for animation libraries or videos.
- Loading feedback must reflect real activity and be understandable without motion. Long-running automatic movement needs appropriate pause/stop controls; avoid flashing effects.
- Test native scrolling, touch, keyboard, background-tab behavior, rapid repeated actions, and slower devices. A transform can still be expensive when many large layers are composited.

References: [animation rendering guidance](reference-library.md#r-14), [motion preferences](reference-library.md#r-15), [Motion](reference-library.md#r-27), [GSAP resources](reference-library.md#r-28).

## 6. Accessibility and Performance Acceptance Proposals

The SRS accessibility target remains subject to approval; this study recommends WCAG 2.2 AA as the baseline for both themes. The following checks are proposed design gates, not test results.

| Area | Proposed acceptance evidence |
|---|---|
| Text | Normal text at least 4.5:1; qualifying large text at least 3:1, with criterion-specific exceptions assessed explicitly. Measure actual pairs, including translucent contexts. |
| Controls and graphics | Essential visible control/state cues and meaningful graphical objects meet the applicable 3:1 non-text contrast rule. Do not interpret this as requiring every decorative separator to reach 3:1. |
| Interaction | Complete keyboard journeys, visible and unobscured focus, correct accessible names and states, usable touch controls, and no color-only errors/status. |
| Dialogs and menus | Correct focus entry, containment where appropriate, dismissal, focus return, and readable content in each theme and fallback. |
| Adaptation | Usable narrow layouts and zoom, reduced motion, no-blur fallback, forced colors, and clear loading/empty/error states. |
| Page experience | Candidate good Core Web Vitals: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at p75, segmented by mobile/desktop. Bind objectives only after representative workload and measurement conditions are approved under Q-28. |
| Rendering | Profile scrolling and theme/menu interactions on an agreed lower-capability mobile device; inspect main-thread tasks, paint, compositing, memory, and interaction delays with effects on/off. |
| Assets and dependencies | Report compressed initial and route-level JavaScript/CSS, image/font sizes, and incremental blur/motion cost. Set numeric transfer and rendering budgets after a representative baseline exists. |

Sources: [R-12](reference-library.md#r-12), [R-14](reference-library.md#r-14), [R-15](reference-library.md#r-15), [R-33](reference-library.md#r-33), [R-34](reference-library.md#r-34). Lab profiling supports pre-release decisions but cannot establish production p75 field performance. No performance pass or accessibility certification is claimed by this research.

### Representative Evaluation Set
1. Public landing page: hero, navigation glass, light/dark switch, and readable first content.
2. Catalog listing: realistic image count, filters, sorting, empty/error/loading states, long-scroll behavior, and keyboard traversal.
3. Product detail: technical table, document downloads, image well, missing data, and unavailable LUFLY source state.
4. DEANTE administration: dense table, editing/validation, file upload states, permissions, and unsaved changes.
5. Integration oversight: refresh/status presentation with timestamps and explicit errors rather than color alone.

Use synthetic or authorized test content. Define viewports, browser/device matrix, catalog volume, network/CPU conditions, cache states, and source-service timing before implementation measurement. Heavy catalog images or API delay must not be hidden by reporting only an empty animated shell.

## 7. Angular Foundation Shortlist

This is a documentation-based comparison, not a compatibility or bundle benchmark. Actual application/Angular versions must be inspected before a technical selection. No dependency changes are authorized here.

| Candidate | Potential benefit | Main evaluation risk / question |
|---|---|---|
| Angular Material / CDK [R-24](reference-library.md#r-24) | Angular-oriented components, theming, and behavioral primitives; CDK may support a more bespoke visual system | Can the proposed identity and dense administration needs be achieved without extensive brittle overrides? Verify chosen component behavior and CSS/API version. |
| PrimeNG [R-25](reference-library.md#r-25) | Broad administration component coverage and tiered theming tokens | Verify only required components, dark-mode integration, keyboard behavior, version support, and licensing of any templates/extras; measure actual route weight. |
| NG-ZORRO [R-26](reference-library.md#r-26) | Enterprise-oriented tables/forms and Angular support | Evaluate density, brand customization cost, theme delivery, accessibility, and the exact Angular compatibility matrix. |

**Recommended selection process:** one representative table/filter/edit/dialog flow and one public product-card/menu flow, evaluated after approval. Compare keyboard behavior, customization through supported APIs, import granularity, route loading, maintenance, licenses, and measured production bundles. Select one principal suite or a deliberate CDK-based approach; do not ship all three suites to hedge a decision.

Motion and GSAP are separate, optional vanilla-JavaScript candidates, not Angular component suites. Vendor-reported download sizes are not project bundle measurements. A library still needs browser-only initialization where appropriate, cleanup, and compatibility with the chosen static rendering approach. Shopify's current Polaris references are platform-oriented web components; Radix color guidance does not imply adopting React; Fluent native material guidance is not an Angular implementation package.

## 8. Visual Directions for Later Exploration

Both options must support light/dark modes, English public content, truthful technical product presentation, and the same accessibility/performance gates.

| Direction | Character | Where glass/motion belongs | Risk to control |
|---|---|---|---|
| A — Architectural Precision | Spacious composition, crisp typography, quiet neutrals, prominent product imagery, a controlled brand accent | Glass navigation and small overlays; precise product/detail transitions; one bounded hero moment | Becoming generic or too restrained; distinguish through authentic content and refined detail rather than extra effects |
| B — Luminous Technical | More expressive tonal depth, controlled atmospheric gradients, stronger editorial rhythm | A small number of high-impact public compositions; layered light effects with stable foreground reading surfaces | Excess paint/layer cost, variable contrast, and competing with product imagery; keep administration deliberately quiet |

**Recommendation:** use A as the structural foundation and test a limited amount of B's atmosphere in the public hero and brand storytelling. Keep one coherent brand with different expression levels for visitors and staff, not two unrelated products. No exact palette or mockup is approved by this recommendation.

## 9. Decisions Required Before the Design System

| Decision | Recommended next action |
|---|---|
| Brand identity and rights | Confirm approved Global Trading assets and LUFLY/DEANTE usage rules; review existing logo rather than inventing replacement brand colors. SRS Q-32. |
| Interface language boundary | Keep the public site English-only; clarify whether unified administration is also English-only. SRS Q-34. |
| Theme scope and behavior | Confirm both-mode coverage for public and administrative screens; approve system-first default, explicit override, persistence, first paint, and embedded documents/print behavior. |
| Expression level | Compare direction A and the A/B hybrid using the same landing, product, and administration compositions. |
| Technical quality | Approve accessibility baseline, device/browser matrix, realistic catalog workload, and performance budgets. SRS Q-10/Q-28. |
| Content conventions | Confirm units, dates, time zones, and applicable price/currency display rules independently from the English-language decision. SRS Q-13/Q-35. |
| Component and motion tooling | Select only after representative, authorized implementation evaluation; do not install libraries based solely on gallery appeal. |

## 10. Expected Outputs of the Next Approved Design Stage
- Approved identity/color/type direction and page-composition rationale.
- Primitive, semantic, and selected component token tables with complete light/dark mappings and contrast evidence.
- Typography, spacing, grid, density, responsive behavior, iconography, elevation, and material rules.
- Component states: default, hover, focus, active, selected, disabled, loading, empty, invalid, success, and failure as applicable.
- Public product/storytelling and administration patterns, including source outages and ownership-aware editing.
- Motion specifications with purpose, triggers, interruption/cleanup behavior, reduced-motion equivalents, and cost evidence.
- Glass rules with approved backgrounds, contrast pairings, support/fallback behavior, and device measurements.
- Accessibility checklist, theme/browser/device matrix, and reviewed performance budgets.

Research is complete enough to discuss these choices; it is not a claim that the Design System or application has already been built.


## 11. Additional Owner-Selected Experiential References
The owner has supplied ten further sites, with particular emphasis on Active Theory's interconnected experience and perceived smoothness, and on Unseen including its delivered work. The [focused showcase collection](immersive-showcase-references.md) preserves every supplied URL, adds three related suggestions and two supporting discovery pages, and records review coverage and failures explicitly.

These references raise the creative ambition for public storytelling and continuity without selecting a specific rendering technique or replacing catalog usability and performance gates. A distinctive connected flagship exploration should be compared with the earlier visual directions before choosing the final expression level. The expanded main library now contains 50 records. No live-motion review or performance benchmark is implied by this update.
