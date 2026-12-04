# Approved Interface Colors and Visual Boundaries

| Field | Value |
|---|---|
| Record | GT-DES-COLOR-01 |
| Decision authority | Project owner |
| Approved scope | Direction 07 Atelier Signature colors, light and dark only |
| Structured values | [Approved color snapshot](approved-colors.json) |
| Not approved | Typography, page layout, component form, illustrations, motion implementation, complete Design System, SRS baseline, or application code |

## 1. Color Decision
The owner explicitly approves the light/dark colors of direction 07. This approval does not select the entire Atelier Signature prototype. The values below snapshot the approved interface palette independently of later changes to the comparison explorer. The supplied logo remains unchanged; these interface values do not replace an official brand manual. Verify each actual foreground/background pairing during design; color approval does not certify arbitrary pairings, translucent compositions, or accessibility.

| Role | Light | Dark |
|---|---|---|
| Canvas | `#f5f2ec` | `#181b20` |
| Panel | `#fffdf8` | `#24282f` |
| Secondary surface | `#e9e4dc` | `#30363f` |
| Primary text | `#252d36` | `#e5e3df` |
| Secondary text | `#626268` | `#c1bcb5` |
| Decorative edge color | `#cfc9c0` | `#555c66` |
| Signature / primary action | `#164f89` | `#8db4df` |
| Primary action foreground | `#ffffff` | `#142b43` |
| Supporting accent | `#45647f` | `#a5bdd5` |
| Glass tint | `rgba(255,253,248,.94)` | `rgba(36,40,47,.95)` |
| Illustration-tone color only | `#dfd8cb` | `#47433f` |

## 2. Explicit Visual Restrictions
- Do not use decorative squares, repeated square tiles, checker/blueprint grids, or similar square-pattern background treatments in new design deliverables or the eventual application.
- Palette approval does not approve any square/block illustration shown in earlier studies. Historical reference examples are not permitted-pattern specifications.
- Do not freeze or implement the explorer's page composition as an approved fixed design. Page structure and expression remain open for subsequent agreement.
- The restriction concerns decorative backgrounds; it does not itself prohibit useful catalog tables, rectangular fields, accessible controls, or an internal responsive layout grid. Any proposed visual use must respect the owner's intent rather than reproduce the rejected decoration under another name.
- No inference is made that all content must continuously animate, that static accessible fallbacks are forbidden, or that sticky/fixed positioning has been decided. Those are separate behavior decisions, not resolved by the owner's wording about a fixed design.

## 3. State of Earlier Deliverables
The seven-option HTML and original six-option PDF remain comparison/history artifacts, not approved page templates. They may contain unselected directions and decorative examples that must not be carried into new design work. The color approval and restrictions in this record take precedence. No layout/visual prototype update or production implementation is authorized merely by this approval.

## 4. Next Discussion
Agree the details of [Version 1](../planning/v1-agreement.md) before further page design or application implementation. The existing first-release boundary remains confirmed; open details do not reopen that boundary automatically.


## Subsequent Review Pairing
The owner subsequently requested [direction 08](direction-08-signature-balance.md), combining direction 01 light with direction 07 dark, plus a standalone HTML. This document and its JSON retain the earlier exact direction-07 approval as historical evidence. The requested pairing is recorded separately; it does not approve a full component system or fixed layout.


The latest direction-08 correction replaces its dark source with **06 Prism Glass**, retaining 01 light. This current review pairing supersedes the earlier 01/07 pairing note above; this historical direction-07 approval record and JSON are not rewritten. See the [current 08 guide](direction-08-signature-balance.md).
