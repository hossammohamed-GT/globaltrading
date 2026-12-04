# Global Trading UAE — UI Design Research

| Field | Value |
|---|---|
| Stage | Direction 08 theme-pairing study requested; complete design approval pending |
| Revision | 1.7 |
| Date | 2026-12-02 |
| Approval | Direction 07 colors only approved; typography, page design, component foundation, and implementation not approved |

## Confirmed Brief
- The public website is English-only, with left-to-right layout. No public language switcher or translation journey is required.
- Both light and dark modes are required for the interface design study.
- Glass-like materials and expressive animation are preferred, subject to legibility, accessibility, and measured performance.
- V1 covers the public website, authorized read-only LUFLY catalog integration, a complete local DEANTE catalog, and unified administration. Research does not expand this scope.
- Framework constraints remain Angular, Laravel, and MySQL; production must not require a Node.js runtime.

The owner subsequently confirmed that staff administration is also English-only/LTR. Earlier research records with pending staff-language wording are historical; resolved Q-34 in the current SRS governs.

## Current Owner Request — Direction 08
The owner requests light mode from **01 Global Signature** and dark mode from **06 Prism Glass**, combined as **08 Signature Balance**, with a separate HTML file. This reopens documentation-level design exploration without authorizing application implementation or a fixed production page layout. The latest owner correction selects **06, not 07**, for dark mode. All eleven dark color/material values are copied exactly from 06, with its surface/gradient/navigation treatment; no charcoal/serif treatment from 07 remains in 08. Exact source colors/materials are unchanged; source typography and corner treatments remain specimens for review. Decorative background squares, tiles, checker patterns and blueprint grids remain prohibited in the new direction.

- **[Download direction 08 PDF](Global-Trading-Direction-08-Signature-Balance.pdf)** — 10 A4 landscape pages: review guide, both modes, complete mappings, working components and static interaction states.
- **[Open direction 08 alone](direction-08-signature-balance.html)** — self-contained, both modes, no runtime dependency on the explorer.
- **[Open the eight-direction explorer](design-system-explorer.html#direction=hybrid&theme=light)** — original seven data definitions preserved; 08 is the default.
- [Pairing guide and all 22 source values](direction-08-signature-balance.md).
- [Structured direction-08 pairing](direction-08-pairing.json).
- [Historical direction-07 color approval](approved-colors.md) and [unchanged snapshot](approved-colors.json).
- [Review guide and historical direction mappings](design-system-directions.md).
- [PDF review edition](Global-Trading-Design-System-Review.pdf) — unchanged 41-page, original six-direction baseline; does not include 07 or 08.

The prior direction-07 color approval remains a historical record. The current owner-requested pairing uses 01 light/07 dark; creating it does not approve the entire visual system, specimen typography, component geometry, final illustration/motion or page layout.

## Research Documents
1. [Annotated Reference Library](reference-library.md) — 50 records, preserving all 15 owner-supplied URLs. Coverage distinguishes section/text reviews, limited extracts, and access/retrieval failures.
2. [Structured Reference Register](reference-library.json) — original and observed destination URLs, classification, review status, findings, and project application.
3. [Design Findings and Options](design-findings.md) — themes, color semantics, glass, animation, accessibility, Angular candidates, and decision gates.
4. [Immersive and Product Showcase References](immersive-showcase-references.md) — all ten newly supplied experiential/product sites, three related suggestions, supporting discovery links, the owner’s Active Theory continuity brief, and a browser-review plan.

The library contains more than 20 distinct reference places even after excluding restricted/failed sources and duplicate publisher pages. Gallery overviews and documentation sections were reviewed at the depth described in each record; individual gallery sites and full libraries have not been audited.

## Latest Owner Feedback
The owner prefers direction **02 Porcelain Atelier** for light-mode comfort and its simple, visually lighter dark treatment. Direction **03 Orbital Blue** is valued for stronger logo-related blue recognition in dark mode, but its overall dark treatment felt less comfortable. This is color-treatment feedback, not final approval of either complete system.

See the [feedback and proposed refinement record](owner-feedback.md). The earlier proposed refinement used direction 02's calm neutral foundation with more intentional, localized brand-blue accents—not direction 03's entire blue atmosphere. The owner authorized adding the refinement, and **07 Atelier Signature** is now present in the HTML in both modes, with shortcuts to original 02 and 03. The original six direction definitions are retained; the PDF remains the earlier baseline. The later direction-08 request supersedes the current review pairing, not the historical direction-07 color record.

## Current Recommendation
Develop a bespoke Global Trading identity on top of a small semantic-token model, with independently mapped light/dark themes. Explore restrained glass for navigation and transient layers, solid surfaces for technical product content and administration, and an expressive but bounded motion language for public storytelling.

The owner has additionally identified Active Theory as the leading reference for a connected, expressive public experience and perceived smoothness, with Unseen and its delivered work also emphasized. Explore this ambition alongside the earlier restrained direction; the new references are not a final visual selection or measured performance results. See the [focused showcase study](immersive-showcase-references.md).

The eight-direction explorer now includes the requested direction-08 pairing. Direction 07 colors are now approved; the complete production Design System, typography, composition, and technical foundation are not. No component package, motion engine, font, or third-party service has been selected or installed.

## Proposed Sequence
1. Review direction 08 in its standalone file or alongside the original options; continue resolving the remaining V1 financial, technical and launch parameters separately.
2. Preserve the historical direction-07 color snapshot and record the current 01-light/06-dark pairing separately. Confirm typography, geometry, theme behavior and page structure independently; do not freeze the specimen as a page design.
3. Validate contrast, keyboard behavior, reduced motion, variable imagery, and low-end-device behavior.
4. Approve a direction and document tokens, components, states, responsive rules, and interaction specifications.
5. After explicit SRS approval and implementation authorization, evaluate the chosen Angular foundation and measure representative interactions and bundles before broader adoption.

Public inspiration does not imply permission to reuse logos, fonts, photographs, code, or proprietary assets. Production imagery, product marks, and fonts require an approved source and usage rights.

## Requirements Context
- [SRS control and approval status](../srs/README.md)
- [Scope and decisions](../srs/scope-decisions-and-risks.md)
- [Decision register](../srs/open-questions.md)
- [Quality and operational requirements](../srs/nonfunctional-and-operations.md)

## Latest Illustration Selection
Direction 08 now uses the exact original architectural drawing from direction 01 in both themes, as explicitly requested by the owner. The earlier curved illustration is superseded. Source-01 light and exact source-06 dark palettes remain unchanged; this is foreground artwork, not permission for decorative background grids. Both HTML editions and the standalone PDF are updated together.
