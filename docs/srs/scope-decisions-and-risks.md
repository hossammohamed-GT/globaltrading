# Scope and Governance

## 1. Business Scope
The platform connects Global Trading UAE's public presence and multi-brand catalog with commercial and operational capabilities. It shall preserve traceability from customer requirements to approved products, commercial terms, supply quantities, documentation, and delivery outcomes as those capabilities are released.

## 2. Confirmed Version 1 Boundary
| Area | Included capability | Boundary |
|---|---|---|
| Public website | Company pages, brands, catalog, product families and variants, sectors and solutions, public project portfolios, technical library, and inquiries | Public project portfolios do not constitute internal operational project management |
| LUFLY | Authorized published catalog integration, public presentation, source mapping, quality visibility, and integration oversight | Master data remains read-only; no direct source-database access or replication of unrelated source records |
| DEANTE | Local brand and catalog management; categories, families, variants/SKUs, specifications, dimensions, materials, finishes, media, document associations, related products, publication, quality controls, and validated import | “Complete DEANTE” concerns catalog and content administration, not automatic inclusion of payment, procurement, or warehousing |
| Unified administration | All included website and brand functions; content publication, technical-library revisions, inquiries, staff permissions, audit history, and role-based dashboards | LUFLY controls are limited to permitted local presentation and integration oversight; source master-data editing is prohibited |
| Release controls | Static frontend deployment, secure Laravel/MySQL operation, environment separation, persistent-file protection, reviewed upgrades, backups, and health verification | Hosting capabilities and measurable service objectives require confirmation |

Catalog import requirements IMP-01–03 and local product requirements CAT-01–07 are included in V1. Comparison and saved lists, CAT-08–09, remain in the subsequent commercial stage.

## 3. Subsequent Capabilities
| Allocation | Capability | Principal dependencies |
|---|---|---|
| P2 | Broader commercial requests and transaction capabilities, customer offer decisions, order confirmation, payments, proforma/final invoices; advanced comparison and saved lists. V1 quotation issue is separately approved under DEC-19. | Stable catalog identities, approved financial rules, permissions, reliable availability review |
| P3 | Customer accounts and workspaces, private transaction visibility, document review, and notifications | Customer/organization ownership model and established transaction records |
| P4 | Central Vacuum exploration, preliminary configuration, recommendations, and estimated BOM | Approved technical rules, compatible products, and suitable model assets |
| P5 | External integrations and expanded automation | Named target systems, ownership rules, reconciliation, and approved contracts |
| V2 — inventory | Global Trading warehouse/inventory system; detailed requirements remain to be agreed | Explicit owner allocation under DEC-18; trustworthy opening/source data, permissions, and inventory acceptance rules are prerequisites |
| OPS | Internal project workflows, procurement, production, inbound logistics, and delivery execution | Release placement remains pending separately; these capabilities are not all allocated to V2 by the inventory decision |

V1 includes formal quotation preparation/issue/PDF, fixed revisions and scoped guest review links; minimal customer accounts/notifications; and staff-maintained customer-visible progress. USD-only supersedes AED-base/FX. The full organization/order/payment/project portal remains later. Manual manufacturing/transport progress is communication, not inventory/procurement/dispatch execution. Staff review readiness before requesting payment; the checkpoint, exact stages, email-update interaction and payment release scope remain pending. [Latest agreement](../planning/v1-customer-progress-agreement.md).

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
| R-05 | V1 is expanded implicitly into a full operational platform | Delayed delivery and uncontrolled dependencies | Apply the confirmed boundary and explicit change control |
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
| Inventory release allocation | V2 confirmed; detailed scope pending. Other operational capabilities retain separate pending allocation |
| Financial and engineering policies for subsequent capabilities | Pending |
| Measurable service and recovery objectives | Pending |
| Complete SRS baseline and implementation authorization | Pending owner approval |
