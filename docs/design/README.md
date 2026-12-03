# Global Trading UAE — UI Design Research

| Field | Value |
|---|---|
| Stage | Research and owner-authorized design-direction exploration |
| Revision | 1.3 |
| Date | 2026-12-02 |
| Approval | Visual direction, component foundation, and implementation not yet approved |

## Confirmed Brief
- The public website is English-only, with left-to-right layout. No public language switcher or translation journey is required.
- Both light and dark modes are required for the interface design study.
- Glass-like materials and expressive animation are preferred, subject to legibility, accessibility, and measured performance.
- V1 covers the public website, authorized read-only LUFLY catalog integration, a complete local DEANTE catalog, and unified administration. Research does not expand this scope.
- Framework constraints remain Angular, Laravel, and MySQL; production must not require a Node.js runtime.

The website-language decision does not independently settle staff-interface language. That narrower administrative question remains in the SRS decision register. Research examples below assume English labels without proposing an Arabic administrative interface.

## Interactive Design Directions
- **[Open the seven-direction HTML explorer](design-system-explorer.html)**
- **[Download the PDF review edition](Global-Trading-Design-System-Review.pdf)** — Retained six-direction baseline: 41 A4 landscape pages covering the original six directions, both modes, comparison, complete color mappings, and representative interaction states; includes navigation bookmarks.
- [Review guide, brand basis, and color mappings](design-system-directions.md)

Seven options are now available: the original six systems plus owner-guided **07 Atelier Signature**, combining direction 02’s neutral foundation with localized brand-blue accents. The current HTML opens on 07 by default when no direction fragment is supplied. The PDF remains the six-direction baseline and does not include 07. This documentation prototype does not change the application or constitute approval of a final Design System. The earlier research remains the evidence base.

## Research Documents
1. [Annotated Reference Library](reference-library.md) — 50 records, preserving all 15 owner-supplied URLs. Coverage distinguishes section/text reviews, limited extracts, and access/retrieval failures.
2. [Structured Reference Register](reference-library.json) — original and observed destination URLs, classification, review status, findings, and project application.
3. [Design Findings and Options](design-findings.md) — themes, color semantics, glass, animation, accessibility, Angular candidates, and decision gates.
4. [Immersive and Product Showcase References](immersive-showcase-references.md) — all ten newly supplied experiential/product sites, three related suggestions, supporting discovery links, the owner’s Active Theory continuity brief, and a browser-review plan.

The library contains more than 20 distinct reference places even after excluding restricted/failed sources and duplicate publisher pages. Gallery overviews and documentation sections were reviewed at the depth described in each record; individual gallery sites and full libraries have not been audited.

## Latest Owner Feedback
The owner prefers direction **02 Porcelain Atelier** for light-mode comfort and its simple, visually lighter dark treatment. Direction **03 Orbital Blue** is valued for stronger logo-related blue recognition in dark mode, but its overall dark treatment felt less comfortable. This is color-treatment feedback, not final approval of either complete system.

See the [feedback and proposed refinement record](owner-feedback.md). The proposed next step is direction 02's calm neutral foundation with more intentional, localized brand-blue accents—not direction 03's entire blue atmosphere. The owner authorized adding the refinement, and **07 Atelier Signature** is now present in the HTML in both modes, with shortcuts to original 02 and 03. The original six direction definitions are retained; the PDF remains the earlier baseline. No final direction has been selected.

## Current Recommendation
Develop a bespoke Global Trading identity on top of a small semantic-token model, with independently mapped light/dark themes. Explore restrained glass for navigation and transient layers, solid surfaces for technical product content and administration, and an expressive but bounded motion language for public storytelling.

The owner has additionally identified Active Theory as the leading reference for a connected, expressive public experience and perceived smoothness, with Unseen and its delivered work also emphasized. Explore this ambition alongside the earlier restrained direction; the new references are not a final visual selection or measured performance results. See the [focused showcase study](immersive-showcase-references.md).

The seven-direction explorer now makes these alternatives concrete for owner selection. This remains a recommendation, not an approved palette or finished production Design System. No component package, motion engine, font, or third-party service has been selected or installed.

## Proposed Sequence
1. Confirm brand assets, staff-language scope, theme behavior, and candidate quality budgets.
2. Review the six original HTML directions and refinement 07, select a preferred identity, and refine it against the representative public and administration tasks.
3. Validate contrast, keyboard behavior, reduced motion, variable imagery, and low-end-device behavior.
4. Approve a direction and document tokens, components, states, responsive rules, and interaction specifications.
5. After explicit SRS approval and implementation authorization, evaluate the chosen Angular foundation and measure representative interactions and bundles before broader adoption.

Public inspiration does not imply permission to reuse logos, fonts, photographs, code, or proprietary assets. Production imagery, product marks, and fonts require an approved source and usage rights.

## Requirements Context
- [SRS control and approval status](../srs/README.md)
- [Scope and decisions](../srs/scope-decisions-and-risks.md)
- [Decision register](../srs/open-questions.md)
- [Quality and operational requirements](../srs/nonfunctional-and-operations.md)
