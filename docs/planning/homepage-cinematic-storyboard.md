# Homepage — Cinematic Entry and Connected Scroll Proposal

| Field | Value |
|---|---|
| Status | Proposed storyboard; owner confirms cinematic logo-entry ambition, not this complete sequence |
| Authorized stage | Homepage frontend prototype with static products/data; backend later |
| Entry reference | Lando Norris homepage, explicitly selected by the owner for cinematic logo entry |
| Continuity reference | Active Theory, retained from the earlier owner brief |
| Visual baseline | Direction 08: exact 01 light / 06 dark; source-01 foreground architectural drawing |

## 1. Authority and Reference Evidence
The owner requests a cinematic logo opening like the Lando Norris website, potentially more cinematic, and asks for a complete homepage motion/scroll proposal. The owner also permits reuse of third-party components. Any reused code/assets must still have an appropriate license or permission; retain provenance and attribution where required. Recreating an interaction principle is not a license to copy proprietary source/assets.

The Lando homepage was retrieved in this turn. Extracted opening content confirms home/navigation, a loading-entry label, input/orientation prompts and content routes, but does not establish the actual opening animation, camera path, timing, shader or measured performance. The sequence below is an original proposal, not an assertion of observed reference behavior. Do not import the site's orientation restrictions or gesture locking by default.

## 2. Proposed Entry — A Brand Reveal, Not a Blocking Loader
- Reveal the supplied unmodified logo immediately on a theme-appropriate quiet field, with cinematic framing, negative space and restrained light/depth cues. Do not replace it with a generic cube icon or recolor the supplied mark.
- Propose approximately 2–3 seconds for the full first-visit sequence, subject to prototype review: reveal the mark through a mask/light pass; establish the complete logo; move/scale it into its persistent header position while the hero enters. These are proposed creative durations, not approved performance budgets.
- Keep the logo geometrically intact; avoid distorting individual letters, excessive rotations, flashing, particles on every surface or an unrelated hard cut to the homepage.
- Respect the visitor's selected theme. Initial theme policy remains a separate decision; a cinematic entry is not permission to force dark mode over an explicit preference.
- A visible keyboard/touch-accessible Skip intro action immediately completes the reveal. Do not impose a multi-second scroll/input lock, fake loading percentage, forced audio, or orientation requirement.
- Propose full playback once per tab session, not every internal navigation. Repeat visitors and reduced-motion users receive a short/static equivalent. Exact persistence policy is not yet approved. Header/content become usable without waiting for optional assets; effects failure must not leave an overlay blocking the site.

## 3. Proposed Homepage Sequence
| Scene | Scroll relationship | Moving elements | Stable elements / transition |
|---|---|---|---|
| Hero / brand promise | After entry, ordinary page navigation is available; first scroll may drive a short bounded narrative | Existing source-01 architectural illustration, restrained depth/light, headline lines and secondary text | Persistent header and clear product/contact actions; avoid mandatory cursor interaction |
| Brand discovery | A short sticky composition may connect hero to LUFLY/DEANTE discovery; no infinite pinned section | Artwork scale/position, text crossfades, brand panels and permitted product imagery | Scroll remains interruptible; final state becomes ordinary readable brand links |
| Featured products | Normal vertical browsing | Small entry reveals, finish preview/hover/focus feedback and a static-data detail layer | Stable SKU/brand/name information, accessible buttons; touch equivalent and no false stock/checkout claims |
| Material / flagship story | At most one additional bounded scroll-controlled section if appropriate assets exist | Product close-up or image sequence, finish/light emphasis and concise verified feature labels | Clear text and static fallback; no fabricated performance or manufacturer-accurate 3D claim |
| Sectors / projects | Normal scroll with restrained depth and transitions | Authorized image crops and section-heading reveals | Genuine approved portfolio/sector content, not invented clients/projects/metrics |
| Inquiry / footer | Normal scroll, limited decorative movement | Subtle continuation of the identity motif, interactive field/focus states | Contact routes and privacy information; prototype must not imply an inquiry was sent without a backend |

These are composition/motion proposals, not approval of a fixed homepage layout or a complete marketing content plan. Additional pinned scenes should earn their place rather than imitate a studio site at the expense of product discovery.

## 4. Assets and Implementation Options
- Supplied logo and the explicitly requested source-01 architectural drawing are available. A clean licensed SVG/AI/PDF logo source, if the owner has one, enables sharper paths and controlled masks; the current raster asset can support an initial reveal without claiming it is a vector master.
- SVG/CSS transforms and masks can produce an initial 2D/2.5D proof. A high-quality true-3D logo/product treatment would need a suitable model, materials, lighting and optimization; do not promise a studio-grade film from code alone.
- Real product cutouts, close-ups/finish images and authorized project photography are needed for final-quality product/material scenes. Temporary illustrative content must be identified clearly.
- Sound is not required for the first proof. If later desired, it needs rights, an explicit user action and a mute control.
- A motion or WebGL library is an implementation choice after the scene requirements are agreed, not a prerequisite to the storyboard. Preserve Angular and the static-production/no-Node constraint.

## 5. First Proof and Review
Implement only after agreement on the proposed opening: entry reveal → logo-to-header continuity → hero → first connected scroll transition. Review the light and dark modes, desktop/touch input, mobile layout, skip/revisit/reduced-motion behavior, asset failure and real loading cost. Then extend the homepage using static data behind a replaceable interface. No production backend/payment/stock behavior is commissioned by this storyboard.

The creative aim is comparable craft and continuity, not an unverified promise of being more cinematic than the reference or matching its exact performance. Full SRS/other-module implementation gates remain unchanged outside the bounded homepage prototype authorization.
