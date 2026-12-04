# Global Trading UAE
# Software Requirements Specification

## Document Control
| Field | Value |
|---|---|
| Document identifier | GT-SRS |
| Revision | 0.10 |
| Status | For owner approval |
| Business owner | Global Trading UAE |
| Classification | Internal |
| Language | English |
| Approval authority | Project owner |

## 1. Purpose
This specification defines the functional, information, security, operational, and acceptance requirements for the Global Trading UAE platform. It establishes the first-release boundary and describes subsequent platform capabilities without implicitly including them in Version 1.

## 2. Confirmed First-Release Scope
Version 1 shall include:
1. The complete visitor-facing corporate and product website within the public-content scope.
2. Secure, read-only integration with the published LUFLY catalog.
3. Complete locally managed DEANTE catalog administration, including families, variants, technical data, media, documents, relationships, publication, quality checks, and validated import.
4. A unified administration platform for the public website, both brands within their ownership boundaries, technical documents, inquiries, staff access, audit history, and integration oversight.

The public website and staff administration shall be English-only/LTR. Both light and dark visual modes are required; final visual specification remains pending. V1 uses **USD only** for prices and monetary amounts; this supersedes the previous AED-base/multi-currency/automatic-FX plan. Public prices remain tax-exclusive; brand price authority and quotation financial rules require agreement.

V1 includes general/product-linked requests with attachments, formal quotation preparation/issue and downloadable PDF, fixed issued revisions, scoped emailed guest review links, minimal customer registration/login, authorized request/quotation access and in-platform notifications. Authorized staff manually maintain permitted customer-visible progress and notify customers. Manufacturing/transport stages may apply; the proposed six illustrations, exact stages/granularity and staff email-update interaction are not yet approved.

No reliable Global stock feed exists. Catalog publication or factory production ability is not warehouse availability. Staff verify requested items' warehouse/sourcing situation before asking for payment, without live-stock claims or guaranteed dates. Inventory remains V2. The exact readiness checkpoint, partial-item handling and whether any payment collection is requested for V1 remain Q-43; cart, order confirmation, payment, procurement, warehouse execution and fulfillment implementation are not included automatically. Stage tracking is manual communication, not execution. Staff permission matrix, complete SRS approval and application implementation authorization remain pending.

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
