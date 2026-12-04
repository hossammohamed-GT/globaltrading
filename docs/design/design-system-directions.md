# Global Trading — Design System Directions

| Field | Value |
|---|---|
| Document | GT-DES-DIRECTIONS |
| Revision | 1.1 |
| Stage | Owner-authorized visual design exploration |
| Main deliverable | [Open the interactive HTML explorer](design-system-explorer.html) |
| Repository path | `docs/design/design-system-explorer.html` |
| Status | Direction 07 colors only subsequently approved; page design and the complete system remain unapproved |

## Current Approval Boundary
The owner has now [approved direction 07 colors only](approved-colors.md), not the prototype’s typography, illustrations, component geometry, or page composition. Decorative square/tile/blueprint-grid backgrounds are prohibited in new work; the historical studies are not approved templates. No fixed page design is approved. Current work is [V1 detail agreement](../planning/v1-agreement.md). This decision supersedes pending-color statements in the earlier comparison notes below.

## Subsequent Owner Feedback
The owner has provided color/comfort feedback favoring direction 02's light theme and quiet dark treatment, while valuing direction 03's brand-blue presence. [Feedback and proposed refinement](owner-feedback.md) are recorded separately. The original six direction definitions remain unchanged. Owner-authorized refinement **07 Atelier Signature** has been added to the HTML; the PDF remains the earlier six-direction edition. This feedback is not final approval of any full system.

## PDF Review Edition
The [41-page PDF companion](Global-Trading-Design-System-Review.pdf) presents the original six directions in both light and dark modes using three pages per theme: identity/website composition, foundations/working components, and interaction language/identity logic. It also includes a cover/index, six-way comparison, all 132 color/material values, representative product finish/detail-dialog states, filtering/input/switch feedback, and review notes. Navigation bookmarks organize directions and themes.

The PDF retains selectable text and vector illustrations where supported by export. It is a static review document, not an interactive replacement: tabs, motion, dialogs, and browser-local selection do not operate in the PDF. Representative shared interaction states are shown separately in Global Signature rather than repeating every state in every direction. The PDF is the retained six-direction baseline and does not include direction 07. The current HTML is revision 1.1 with seven options.

## 1. How to Review
1. Open the HTML in a current browser. All seven options, CSS, JavaScript, illustrations, and the supplied logo are embedded; no build, API, font service, or internet connection is required for the visual preview.
2. Use the seven numbered tabs to change direction. Keyboard users can use Left/Right, Home, and End while focused on a tab.
3. Switch between **Light** and **Dark** for each direction. Both are separately mapped palettes, not color inversions.
4. Try finish selection, sample detail dialog, brand filtering, text validation, and the technical-detail state switch. These are local demonstration interactions, not live catalog operations.
5. Use **Compare all seven** to compare character, material, motion intent, strengths, and risks.
6. Choose a preference using the numbered button at the bottom. It is stored in this browser when storage is available; otherwise it remains a session preference. Report the direction number/name to confirm the next design step. Selection does not approve the SRS or authorize production implementation.

The URL fragment retains the open direction and theme. The preference is separate from that fragment. The demo inquiry input is neither transmitted nor persisted. Only the selected design preference is optionally stored, under `gt-design-explorer-v1`.

## 2. Brand Basis and Boundaries
The identity study uses the actual supplied **Global Trading logo** from `DOCS/globalTrading.png` on `main`, and the **Global Trading Profile & Pre Qualification June 2024** company profile, particularly its company positioning, target market, and product/sector descriptions. The current SRS and overview determine scope where historical profile content differs.

The profile positions the company around building materials, sanitaryware, interior finishes, customer-oriented supply, reliability, and construction-sector relationships in the UAE. Architects, contractors, developers, and related project stakeholders are the intended audience. The preview therefore pairs material-led public presentation with legible technical/catalog administration, not a generic software-service identity.

### Identity Invariants
- Retain the supplied blue/silver logo without recoloring or redrawing it. The embedded preview derivative removes surrounding whitespace and resizes/compresses it for display; the mark and wordmark are preserved together.
- Display the logo on an intentional white plaque in both themes. No unapproved inverse logo is invented.
- Keep blue as the primary interface identity. Warm, violet, cyan, and stone treatments are supporting proposals, not replacement brand standards.
- Interpret the rising architectural geometry and orbital sweep as original supporting visual motifs, without representing the new illustrations as the actual logo.
- Keep public content English and left-to-right. Staff-language scope remains pending; English administration labels here are illustrative, not resolution of that question.
- Show LUFLY read-only source ownership and local DEANTE management explicitly. No prices, stock quantities, live integration health, client testimonials, partner endorsements, or performance claims are fabricated.

Hero copy is proposed positioning language, not an approved corporate claim. The mixer and architectural illustrations are original schematic studies, not actual branded products, completed company projects, or technical evidence. Final production work requires authorized product imagery, verified technical fields, reviewed content, font licensing where applicable, and brand-owner approval.

## 3. The Original Six Directions

| No. | Direction | Identity and composition | Primary reason to choose it | Main trade-off |
|---|---|---|---|---|
| 01 | **Global Signature** | Blue/silver, structured architectural planes, a strong sans-serif hierarchy, balanced density, and 12 px corners | Closest evolution of the supplied identity; a versatile corporate/catalog foundation | Needs excellent real imagery and content to avoid a generic corporate result |
| 02 | **Porcelain Atelier** | Porcelain canvas, arched framing, editorial serif headlines, generous spacing, and 3 px corners | Premium materials and specification for architects/interior designers | Editorial pacing must not impede technical lookup or dense staff tasks |
| 03 | **Orbital Blue** | Spatial orbital composition, compact oversized type, outlined accent, atmospheric glass navigation, and 24 px corners | Strongest interpretation of the owner's connected, immersive public-experience ambition | Larger compositions and effects require actual device profiling before production use |
| 04 | **Precision Grid** | Blueprint grid, exploded geometry, uppercase architectural type, monospace metadata, compact spacing, and square corners | Strong technical catalog and administration clarity | Needs warmth in photography and copy to remain approachable |
| 05 | **Element & Earth** | Warm stone, tactile forms, a softer humanist type voice, blue actions, and 18 px corners | A human, material-led architectural brand expression | Supporting earth tones must not dilute recognition of Global Trading blue |
| 06 | **Prism Glass** | Optical planes, silver/cool-blue light, lighter typography, shallow translucent navigation, and 28 px corners | Most glass-forward digital expression | Transparency must be assessed against actual backgrounds and fall back to solid surfaces |

The options deliberately share comparable tasks while changing the visual grammar. They are not six unrelated palettes applied to an otherwise identical hero: the architectural composition, framing, typographic voice, corner/density language, and scene geometry vary. Shared component anatomy makes side-by-side evaluation more useful.

### Selection Guidance
- Start with **03 Orbital Blue** if continuity and an expressive flagship are the leading priorities.
- Compare it with **06 Prism Glass** for a brighter, optical treatment and **01 Global Signature** for the clearest direct evolution of the existing identity.
- Consider **02 Porcelain Atelier** when premium product/material presentation is the main differentiator.
- Use **04 Precision Grid** and **05 Element & Earth** to compare technical confidence against human warmth.

These are review recommendations, not a selected direction. A chosen direction may borrow a specific secondary principle from another only after a coherent identity is agreed; avoid combining all six systems.

## 4. What Each Prototype Includes
- An individual identity rationale, hero composition, original schematic illustration, and reference lens.
- Explicit light and dark semantic values for canvas, panels, secondary surfaces, text, muted text, edges, primary actions, action foregrounds, supporting accents, glass tint, and illustration tone.
- Typography specimens, proposed density, corner radius, and shared spacing rhythm.
- Public product-card anatomy with three finish states and a detail dialog.
- A compact V1 administration example, brand filters, readable ownership, and text-labelled content states.
- Primary, secondary, text, and disabled actions; input validation; a switch state; focus-visible treatment; and motion replay.
- A motion pause/simplification control and support for `prefers-reduced-motion`.
- A seven-way comparison dialog and a browser-local owner-preference control.

This is a **design-system selection prototype**, not seven fully governed production libraries. It does not yet specify every component, breakpoint, error pattern, semantic status ramp, visualization scale, or complex workflow in the full platform. Following selection, consolidate the chosen primitives, semantic tokens, component states, responsive rules, and acceptance evidence into the controlled Design System.

## 5. Typography, Space, and Motion
All typefaces are local/system fallbacks to keep the preview self-contained. Arial/Helvetica underpin the grotesk directions; Georgia provides editorial serif; Arial Narrow is an optional local technical-display preference; Trebuchet MS is an optional local humanist preference. Their availability and metrics vary by device. These are type directions, not a commitment to a licensed production font family.

The shared spatial base is a 4 px rhythm with 8/16 px recurring units. The preview adapts its grids, navigation, hero, tables, and controls for narrow screens. Table overflow is contained inside the table wrapper, rather than widening the whole page.

Motion timing labels describe each direction's proposed language. The comparison prototype uses simplified common CSS transitions and SVG transforms to communicate intent; it does not reproduce the references' rendering engines or claim the proposed timings are production benchmarks. Some schematic scenes include a slow float/orbit loop. **Pause motion** stops animation and removes navigation backdrop blur. Operating-system reduced-motion preference suppresses animation, including replay. Text/state color changes are immediate to avoid low-contrast color interpolation.

Only selected Orbital/Prism navigation surfaces use a bounded backdrop filter where supported. Without support, a sufficiently tinted surface remains. Solid technical/admin reading surfaces are intentional. No WebGL, third-party animation engine, video, external font, or component suite is shipped in the preview.

## 6. Scope and Next Gate
The owner's request authorizes these interactive HTML design documents under `docs/`; it is not application implementation authorization. No Laravel, Angular, MySQL, deployment, or application dependency changes are part of this deliverable.

After selection:
1. Confirm whether the selected visual direction is final or needs refinement, and resolve staff-interface language and detailed theme behavior separately.
2. Replace schematic product imagery with authorized assets and finalize brand/type usage.
3. Complete token/state coverage, data-visualization rules where needed, responsive patterns, accessibility evidence, glass fallback rules, and motion specifications.
4. Approve realistic performance/accessibility budgets and the final design specification.
5. Begin application implementation only after explicit SRS approval and implementation authorization.

See [Design Findings](design-findings.md), [Immersive Showcase References](immersive-showcase-references.md), and the [50-reference library](reference-library.md) for evidence and the inspiration context. Sources are a conceptual reference, not a license to copy assets or site-specific compositions.

## 7. Proposed Color Mappings
The following values match the HTML's embedded direction data. `Signature` is a proposed interface role; it is not an official measurement of the supplied logo color. Each dark mapping is authored separately.

### 01 — Global Signature

| Role | Light | Dark |
|---|---|---|
| Canvas | `#eef2f6` | `#0b1421` |
| Panel | `#ffffff` | `#142238` |
| Secondary surface | `#e3eaf2` | `#1d3049` |
| Primary text | `#15283f` | `#f0f5fc` |
| Secondary text | `#526176` | `#adbed3` |
| Decorative edge | `#c5d0de` | `#3e5674` |
| Signature / primary action | `#064b98` | `#a1caff` |
| Primary action foreground | `#ffffff` | `#102943` |
| Supporting accent | `#2b6982` | `#99d9e8` |
| Glass tint | `rgba(255,255,255,.86)` | `rgba(20,34,56,.88)` |
| Illustration tone | `#cfdeed` | `#1c3d61` |

### 02 — Porcelain Atelier

| Role | Light | Dark |
|---|---|---|
| Canvas | `#f5f2ec` | `#181b20` |
| Panel | `#fffdf8` | `#24282f` |
| Secondary surface | `#e9e4dc` | `#30363f` |
| Primary text | `#252d36` | `#f7f1e8` |
| Secondary text | `#626268` | `#c1bcb5` |
| Decorative edge | `#cfc9c0` | `#555c66` |
| Signature / primary action | `#124d86` | `#aed1f5` |
| Primary action foreground | `#ffffff` | `#132c46` |
| Supporting accent | `#786043` | `#dec3a0` |
| Glass tint | `rgba(255,253,248,.89)` | `rgba(36,40,47,.90)` |
| Illustration tone | `#dfd8cb` | `#47433f` |

### 03 — Orbital Blue

| Role | Light | Dark |
|---|---|---|
| Canvas | `#edf1fd` | `#090e21` |
| Panel | `#ffffff` | `#121c38` |
| Secondary surface | `#dfe7fb` | `#202e51` |
| Primary text | `#19264c` | `#f0f4ff` |
| Secondary text | `#52618a` | `#b4c2e3` |
| Decorative edge | `#bac9e8` | `#465986` |
| Signature / primary action | `#234ac3` | `#a5bfff` |
| Primary action foreground | `#ffffff` | `#15224b` |
| Supporting accent | `#634294` | `#d0b4ff` |
| Glass tint | `rgba(255,255,255,.78)` | `rgba(18,28,56,.82)` |
| Illustration tone | `#c5d3f4` | `#243b7a` |

### 04 — Precision Grid

| Role | Light | Dark |
|---|---|---|
| Canvas | `#eef3f4` | `#0b191f` |
| Panel | `#ffffff` | `#132831` |
| Secondary surface | `#dfe9eb` | `#203c48` |
| Primary text | `#172e36` | `#ecf6f9` |
| Secondary text | `#50646b` | `#a5c1cb` |
| Decorative edge | `#bdcdd2` | `#436674` |
| Signature / primary action | `#064d87` | `#98cfff` |
| Primary action foreground | `#ffffff` | `#102d42` |
| Supporting accent | `#24616a` | `#8bd6d6` |
| Glass tint | `rgba(255,255,255,.93)` | `rgba(19,40,49,.94)` |
| Illustration tone | `#c8dde3` | `#244957` |

### 05 — Element & Earth

| Role | Light | Dark |
|---|---|---|
| Canvas | `#f4efe7` | `#201d1a` |
| Panel | `#fffcf6` | `#2c2824` |
| Secondary surface | `#e9dfd1` | `#403830` |
| Primary text | `#302c29` | `#f7f0e5` |
| Secondary text | `#696059` | `#c9bbac` |
| Decorative edge | `#cec2b2` | `#6c5f50` |
| Signature / primary action | `#15517a` | `#a1cfff` |
| Primary action foreground | `#ffffff` | `#142d42` |
| Supporting accent | `#89563c` | `#e8b796` |
| Glass tint | `rgba(255,252,246,.89)` | `rgba(44,40,36,.91)` |
| Illustration tone | `#d9c8b2` | `#574733` |

### 06 — Prism Glass

| Role | Light | Dark |
|---|---|---|
| Canvas | `#eaf3f7` | `#081b27` |
| Panel | `#fafdff` | `#102d3d` |
| Secondary surface | `#d9eaf2` | `#1c4256` |
| Primary text | `#133447` | `#eaf8ff` |
| Secondary text | `#476779` | `#aacbdc` |
| Decorative edge | `#b7d0dd` | `#426d83` |
| Signature / primary action | `#085b8a` | `#92d5ff` |
| Primary action foreground | `#ffffff` | `#0f3044` |
| Supporting accent | `#386b78` | `#9ae3dd` |
| Glass tint | `rgba(250,253,255,.77)` | `rgba(16,45,61,.84)` |
| Illustration tone | `#c2e2ed` | `#20536b` |


## 8. Owner-Guided Refinement 07 — Atelier Signature
**Status:** Added for comparison, not selected or approved. Open the seventh tab in the [HTML explorer](design-system-explorer.html#direction=refined&theme=dark). On a fresh opening without a direction fragment, the explorer starts at 07; existing valid direction/theme fragments still work. Its shortcuts open original 02 or 03 while preserving the current mode.

This controlled refinement keeps direction 02's hero copy, typographic specimen, serif composition, corner radius, density, schematic scene, and neutral canvas/panel/layer values. It localizes blue in the headline emphasis, key actions, selected-state cues, product labels, and navigation rule. The selected review tab uses a neutral panel with a slim blue indicator rather than a large blue-filled block.

The light theme retains the original porcelain neutrals. The dark theme retains the original neutral background layers, uses a softer proposed primary text color, and introduces a muted blue action/accent value. Supporting accents become blue-grey instead of the original warm supporting tone. No broad blue atmospheric gradient is added. These are proposed interface derivatives, not newly approved logo colors. Visual comfort remains an owner judgment to be reviewed, not a measured guarantee.

Keeping typography and composition steady isolates the color comparison; it does not mean those choices are approved. The original six data definitions remain unchanged, while shared navigation now accommodates seven options. The existing 41-page PDF remains the six-direction baseline and has not been silently regenerated.

### 07 — Color Mappings

| Role | Light | Dark |
|---|---|---|
| Canvas | `#f5f2ec` | `#181b20` |
| Panel | `#fffdf8` | `#24282f` |
| Secondary surface | `#e9e4dc` | `#30363f` |
| Primary text | `#252d36` | `#e5e3df` |
| Secondary text | `#626268` | `#c1bcb5` |
| Decorative edge | `#cfc9c0` | `#555c66` |
| Signature / primary action | `#164f89` | `#8db4df` |
| Primary action foreground | `#ffffff` | `#142b43` |
| Supporting accent | `#45647f` | `#a5bdd5` |
| Glass tint | `rgba(255,253,248,.94)` | `rgba(36,40,47,.95)` |
| Illustration tone | `#dfd8cb` | `#47433f` |


## Direction 08 — Current Owner-Requested Pairing
**[Signature Balance — standalone HTML](direction-08-signature-balance.html)** combines exact 01 light colors with exact 06 dark colors. The [pairing guide](direction-08-signature-balance.md) lists all 22 values, source-informed per-mode specimens and exclusions. The shared explorer now has eight options and opens on 08; earlier seven/six-direction counts above are historical. The existing PDF remains six-direction only. No decorative grid/square backgrounds, final page design or application implementation is approved.

[Direction 08 standalone PDF](Global-Trading-Direction-08-Signature-Balance.pdf) is now available separately: 10 A4 landscape pages covering the paired modes, exact palettes, components and static states. The historical six-direction PDF is unchanged.

Latest correction: direction 08 dark now matches **06 Prism Glass**, not 07. Light remains 01. The standalone HTML, explorer and PDF are updated together; exact original source roles are retained without blending.
