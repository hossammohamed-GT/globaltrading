# Global Trading UAE
# Software Requirements Specification

## Document Control
| Field | Value |
|---|---|
| Document identifier | GT-SRS |
| Revision | 0.11 |
| Status | For owner approval |
| Business owner | Global Trading UAE |
| Classification | Internal |
| Language | English |
| Approval authority | Project owner |

## 1. Purpose
This specification defines the functional, information, security, operational, and acceptance requirements for the Global Trading UAE platform. It establishes the first-release boundary and describes subsequent platform capabilities without implicitly including them in Version 1.

## 2. Confirmed First-Release Scope
Version 1 includes all functional systems described in the supplied workflow package, except inventory/warehouse stock management. The owner's explicit DEC-25 correction supersedes earlier narrower phase allocations:
1. Complete English/LTR public website and multi-brand catalog, read-only authorized LUFLY integration, complete local DEANTE catalog/import, search/comparison and requirement lists.
2. Website/staff requests, line review, quotation/PDF/proforma/final invoice distinctions, customer decisions, online payment after staff review, condition-based order confirmation, amendments and execution handoff.
3. Project specification/Excel input, human-reviewed product matching/deviations, schedules, submittals, standard and verified-performance datasheets, drawings/revisions, approvals and PO validation.
4. Source/quantity supply planning, production/procurement, configurable milestones, shipping/customs, order-related arrival/inspection, preparation/dispatch, approved partial deliveries and POD.
5. Authorized account/guest commercial/project/payment/document/progress access, email/in-platform notifications, authenticated staff update links, unified administration, permission/approval controls, audit, operational reporting and reminders.
6. Central Vacuum interactive 3D/component exploration, room/inlet/routing configuration, technically reviewed product recommendations and preliminary BOM/export/share.

**USD only** applies to current prices and amounts; earlier AED/FX plans are superseded. Public prices remain tax-exclusive; financial/provider/technical/source-service/security policies need agreement. Public and staff interfaces are English-only/LTR with light/dark modes; only direction-07 colors are visually approved.

**Inventory exception:** INV-01–10 are V2. Assume no existing available warehouse stock in V1; no live balances, reservations, ledger posting, opening balance reset, transfer, stocktake or stock adjustment is included. Factory production ability is not warehouse availability. V1 order-related receipt/inspection/preparation/dispatch quantities remain execution records and do not create reusable warehouse stock. EXT-01 remains a separately approved future integration boundary. Current allocation is 75 V1, 10 V2 and 1 P5 requirements.

Reference stages and per-line/source/quantity progress are established; company-specific templates/permissions/visibility and financial rules remain pending. The seven reusable main delivery illustrations are a source-derived design recommendation, not approved/generated artwork or a final page design. [Current reference-scope reconciliation](../planning/v1-reference-scope-reconciliation.md) records source evidence, stage details and exceptions. Complete SRS approval and application implementation authorization remain pending.

## 3. Specification Structure
| Section | Controlled document |
|---|---|
| Business overview | [Platform Overview](../PROJECT_OVERVIEW.md) |
| Scope, baseline decisions, dependencies, and risks | [Scope and Governance](scope-decisions-and-risks.md) |
| Actors, terminology, ownership, and authorization | [Actors, Data, and Permissions](actors-data-and-permissions.md) |
| Functional requirements and acceptance criteria | [Functional Requirements](functional-requirements.md) |
| States, business journeys, and exceptions | [Workflows and Use Cases](workflows-and-use-cases.md) |
| Information requirements, screens, and outputs | [Information and Interface Catalog](data-and-screen-catalog.md) |
| Security, quality, integration, and release controls | [Nonfunctional and Operational Requirements](nonfunctional-and-operations.md) |
| System and process models | [Diagrams](diagrams.md) |
| Verification and acceptance coverage | [Acceptance and Traceability](acceptance-and-traceability.md) |
| Unresolved business and service parameters | [Decision Register](open-questions.md) |
| Supporting references | [Reference Register](../references/README.md) |

The consolidated [SRS publication](../Global-Trading-SRS.html) contains the same business requirements and models. The source documents remain the controlled basis for revisions.

## 4. Interpretation
- **Shall** indicates a required capability or control within its allocated release.
- **V1** identifies the confirmed first-release scope.
- **P2–P5** identify later roadmap stages.
- **OPS** identifies operational capabilities awaiting release allocation.
- A requirement depending on an unresolved parameter shall not be accepted until that parameter has an approved value or disposition.
- Examples illustrate expected behavior and do not establish prices, tax rates, approval thresholds, service commitments, or engineering values.
- Conceptual relationships describe information requirements; they do not prescribe a physical database schema.

## 5. Approval and Change Control
The owner's first-release scope, English-only public website, light/dark interface, and direction-07 color-only decisions are incorporated into this revision. Decorative square/grid backgrounds are prohibited; no fixed page design is approved. Approval of the complete SRS baseline remains outstanding. Unresolved decisions are listed explicitly; they shall not be resolved by implementation assumptions. Approved changes shall update affected requirements, process models, and acceptance coverage.

| Revision | Change |
|---|---|
| 0.1 | Initial scope inventory |
| 0.2 | Expanded requirements, process models, and acceptance coverage |
| 0.3 | English-language formal specification; confirmed V1 website, LUFLY, DEANTE, and unified administration scope |
| 0.4 | Confirmed English-only public website and light/dark modes; separated staff-language and display-convention decisions |
| 0.5 | Approved direction 07 colors only; prohibited decorative square/grid backgrounds; retained open page design and full-baseline approval |
| 0.6 | Confirmed English-only administration, public prices/availability, inquiries with attachments, and detailed staff-role definition approach; retained pending implementation rules |
| 0.7 | Confirmed multiple currencies, tax-exclusive prices, and physical-stock meaning of availability; retained stock authority/delivery/pricing rules and role proposal as pending |
| 0.8 | Confirmed AED/USD conversion, Global warehouse meaning of stock, V1 inquiry/staff confirmation without live stock claims, and V2 inventory allocation; response workflow detail pending |
| 0.9 | Explicit V1 formal quotation/PDF and email guest-review extension; AED base and automatic USD rates; account-notification scope pending |
| 0.10 | USD-only supersedes FX plan; minimal customer accounts/notifications and quotation PDF confirmed; manual visual progress/readiness recorded, stage/email/payment details pending |
| 0.11 | Owner corrects scope to all reference workflows in V1 except inventory (V2), with zero opening availability; online payment and authenticated admin-page email updates confirmed; source stage/quantity reconciliation and 75/10/1 allocations |
