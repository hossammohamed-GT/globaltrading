# Scope and Governance

## 1. Business Scope
The platform connects Global Trading UAE's public presence and multi-brand catalog with commercial and operational capabilities. It shall preserve traceability from customer requirements to approved products, commercial terms, supply quantities, documentation, and delivery outcomes as those capabilities are released.

## 2. Confirmed Version 1 Boundary
DEC-25 is the owner's explicit correction: all functional systems in the original workflow package enter V1 except inventory/warehouse stock management. This supersedes earlier narrow commercial, portal and execution exclusions.

| Area | Included capability | Boundary |
|---|---|---|
| Website and products | Corporate/public portfolio/technical library, unified SKU catalogs, search/comparison/requirement lists, complete DEANTE management/import and authorized read-only LUFLY integration | LUFLY-owned master data is never edited; catalog presence is not warehouse stock |
| Commercial and online payments | Website and staff-created requests, line review, offer/PDF/proforma/final invoice, customer decisions, provider payment, financial verification, condition-based confirmation, amendment and execution handoff | USD-only; financial/provider/approval policies remain pending; submission is not paid confirmation |
| Projects and technical documents | Source files/requirements, human-reviewed matches/deviations, schedules, submittals, verified datasheets, drawings/revisions, approvals and customer PO validation | No invented technical equivalence or performance; professional terminology/rules require approval |
| Supply and delivery | Factory/supplier/source-quantity allocations, production/procurement, configurable versioned milestones, shipping/customs, order-related receipt/inspection, preparation/dispatch, partial delivery/POD | Assume no existing available warehouse stock; receipt/dispatch records do not post inventory balances or reservations |
| Customers, administration and reporting | Authorized account/guest access, decisions, commercial/project/payment/document/progress visibility, staff access/approval thresholds, audit, notifications/reminders and operational dashboards/reports | Scoped verified ownership; staff email opens authenticated admin update page; GET never mutates; no inventory reporting in V1 |
| Central Vacuum | Interactive 3D exploration, component education, room/inlet/routing configuration, reviewable compatible-product recommendations and estimated BOM/export/share | Approved technical rules/assets, accessible alternatives; not automatically certified engineering |
| Release quality | English/LTR public and staff interfaces, light/dark, approved palette only, accessible/responsive/performance-aware design, static frontend hosting and data-preserving Laravel/MySQL operation | Complete SRS and implementation authorization remain pending; no fixed layout or final artwork approval |

## 3. Deferred Boundaries and Inventory Interface
| Allocation | Capability | Boundary |
|---|---|---|
| V2 | INV-01–10: inventory/warehouse stock management | Warehouse/location hierarchy, ledger, reservations/releases/issues/transfers, stocktake/opening balances/adjustments, restricted stock, inventory units/barcodes, balance/aging/valuation/stock alerts are not V1 |
| P5 | EXT-01: separately contracted future CRM/ERP/accounting integrations | No unspecified provider/integration or broader ERP is commissioned |

All other existing functional requirements are V1 (75 of 86). P2/P3/P4/OPS labels in historical planning are superseded, not current release limits. Source stages and per-line/source/quantity progress are already described in VIS pp.7–8 and IMG pp.11–13; company-specific parameters remain open, not workflow release inclusion.

Current available warehouse stock is assumed absent. Incoming/accepted-for-this-order/prepared/dispatched/delivered quantities are V1 execution records, not reusable stock balances or inventory reservations. The stock-split and inventory-update examples in the PDFs/diagrams are V2-only. Extra supply remains separately identified and does not become V1 saleable stock. The zero-opening-stock assumption is not an instruction to reset production data. [Current detailed reconciliation](../planning/v1-reference-scope-reconciliation.md).

## 4. Explicit Exclusions
Unless approved through change control, the scope does not include:
- A complete ERP, general ledger, payroll, or human-resources system.
- A native mobile application or maintenance/service-management system.
- Independent factory, supplier, consultant, or carrier portals.
- Editing LUFLY master data or importing its user, customer, or operational database into Global Trading.
- Automatically certified engineering equivalence, manufactured performance values, or approved installation drawings generated without specialist review.
- Unspecified CRM, ERP, accounting, tax, or logistics integrations.
- Guaranteed real-time synchronization, zero-downtime releases, or service levels not supported by approved requirements and hosting capability.

## 5. Baseline Decisions
| ID | Decision | Requirement impact |
|---|---|---|
| DEC-01 | Laravel backend and Angular frontend | Separate presentation, business behavior, and API responsibilities |
| DEC-02 | MySQL production database | Database behavior and upgrade tests shall use a compatible MySQL environment |
| DEC-03 | No production Node.js runtime | Frontend build occurs outside production; indexing and content-refresh strategy must support static hosting |
| DEC-04 | Public host `globaltradinguae.com`; API host `api.globaltradinguae.com` | HTTPS, session, origin, and routing controls apply to both hosts |
| DEC-05 | Persistent business data and uploaded files must survive version changes | Reviewed upgrades, separate persistent storage, and no destructive reset deployment |
| DEC-06 | SRS approval precedes application implementation | Documentation changes do not authorize implementation |
| DEC-07 | Documentation and design references remain under `docs/` | Application deployment excludes reference and explanatory materials |
| DEC-08 | LUFLY published data is externally owned and read-only; DEANTE is locally managed | Source-specific authorization and data-ownership controls |
| DEC-09 | Multi-brand design and pragmatic SOLID principles | Defined domain responsibilities and replaceable integration boundaries |
| DEC-10 | V1 includes the public website, LUFLY integration, complete DEANTE catalog, and their unified administration | V1 allocation is confirmed; it is no longer an unresolved release-boundary proposal |
| DEC-11 | Formal SRS and its publications shall use English | English Markdown, HTML, diagram annotations, and formal supporting records |

## 6. Risk Register
| ID | Risk | Consequence | Required response |
|---|---|---|---|
| R-01 | Hosting lacks required CLI, scheduled tasks, process support, or secure document-root control | Unsafe or unavailable deployment and background processing | Verify hosting capability before selecting operational mechanisms |
| R-02 | Static product pages are not refreshed or indexed correctly | Outdated public information or poor discoverability | Approve indexing, rebuild, removal, and freshness policies |
| R-03 | LUFLY API contract or identifiers change | Catalog gaps, duplicates, or broken references | Approve the source contract, mapping, error behavior, and compatibility tests |
| R-04 | Concurrent reservations or duplicate dispatch | Overselling or incorrect stock | Enforce quantity integrity and test concurrency and retries |
| R-05 | Explicitly expanded V1 exceeds available delivery/hosting capacity | Delayed delivery and uncontrolled dependencies | Plan the expanded reference scope explicitly, separate the V2 inventory interface and validate delivery/hosting/acceptance dependencies |
| R-06 | Illustrative reference values are treated as policy | Incorrect commercial or engineering outcomes | Require financial and technical approval of operative values |
| R-07 | Sensitive reference or project files are publicly accessible | Confidentiality breach | Classify, restrict, and review stored and published materials |
| R-08 | Destructive migration or untested backup | Data loss or extended outage | Rehearse MySQL upgrades, recovery, and compatible rollback procedures |
| R-09 | Unapproved tax, invoice, or refund rules | Invalid documents or commercial disputes | Obtain finance and applicable legal review before commercial release |
| R-10 | Issued documents change after source updates | Loss of approval evidence | Preserve transaction snapshots, document versions, and package manifests |
| R-11 | Incomplete opening inventory is presented as reliable availability | Incorrect allocation commitments | Define verified opening scope and progressive reconciliation |
| R-12 | Recommendations lack technical evidence | Unsafe or unsuitable product selection | Require verified compatibility, provenance, and specialist review |

## 7. Change Control
A change request shall identify its origin, rationale, affected requirements, affected releases, data and migration implications, security and operational impact, acceptance changes, alternatives, and decision authority. Approved changes shall update the baseline revision and traceability matrix. Unapproved requests shall not alter implementation commitments.

## 8. Approval Record
| Approval item | Status |
|---|---|
| V1 website, LUFLY, DEANTE, and unified administration boundary | Confirmed by the owner |
| Formal documentation language | English confirmed by the owner |
| Public website language | English-only and left-to-right, confirmed by the owner; Q-03 resolved |
| Visual modes and expression | Light and dark modes confirmed; glass and expressive animation preferred, subject to accessibility and performance; final visual specification pending |
| Interface color palette | Direction 07 light/dark colors only approved by the owner; no typography, component-form, or fixed page-design approval |
| Decorative background patterns | Square/tile/checker/blueprint-grid decoration prohibited in new designs; historical examples are not approved templates |
| Staff administration language | English-only/LTR confirmed by the owner; Q-34 resolved |
| Public prices and availability | USD-only and tax-exclusive public display confirmed; prior AED/FX plan superseded. No reliable Global stock source exists: V1 uses inquiry/staff confirmation; inventory is V2. USD brand pricing/financial rules and readiness/progress details remain pending |
| Inquiries with attachments | General and product-linked inquiry scope confirmed; upload/access/retention controls remain pending |
| Staff role approach | Detailed role definition selected; actual permission matrix remains pending |
| Display conventions, source-service parameters, and hosting capability | Pending |
| Inventory release allocation | V2 confirmed; no existing available stock assumed in V1. Other reference-file operational workflows are V1 under DEC-25 |
| Financial and engineering policies for included capabilities | Pending |
| Measurable service and recovery objectives | Pending |
| Complete reference workflow package except inventory | V1 confirmed under DEC-25; online payment and authenticated admin-page email updates included; detailed policies remain pending |
| Complete SRS baseline and implementation authorization | Pending owner approval |
