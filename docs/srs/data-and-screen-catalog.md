# Information and Interface Catalog

## 1. Business Information
This catalog defines required business information and validation responsibilities. It does not prescribe physical tables or storage structures.

| Concept | Core information | Controls |
|---|---|---|
| Brand and source | Identity, name, source type, ownership, status | Integration credentials are never public fields |
| Product family | Identity, name, brand, category, related variants | External-source mapping must be explicit |
| Variant / SKU | Stable source identity, code, finish, lifecycle, applicable data | Code uniqueness and reuse policy require approval; withdrawn items remain referenced historically |
| Specification or dimension | Name, value, unit, applicability, evidence | Missing is distinct from zero; inheritance and conversion rules are defined |
| Media and technical file | Type, language, owner, classification, revision, provenance | Content validation and access authorization apply independently of filename extension |
| Customer or organization | Business identity, contact channels, addresses, delegated people | Minimum necessary personal data; organization and branch authority follow Q-12 |
| Inquiry or requirement request | Reference, channel, contact, message, selected product/variant where applicable, attachment references/access classification, status | Contact inquiry does not establish a confirmed commercial order |
| Project | Reference, name, customer, location, parties, responsibility | Private operational information is separate from approved public portfolio content |
| Project requirement | Original description, reference code, quantity, unit, specification, file and row | Source content remains separate from the selected replacement product |
| Match review | Candidate, classification, deviations, decision, reviewer, time | Technical equivalence requires review; illustrative percentages are not verified evidence |
| Quotation revision | Identity, revision, customer/project, currency, validity, terms, lines, totals | Issued content is fixed; concurrent acceptance/replacement requires a defined rule |
| Quotation line | Variant snapshot, description, quantity, unit, price, discounts, tax, lead time | Monetary precision, rounding, and calculation order are approved |
| Commercial order | Reference, accepted revision, conditions, states, parties | Commercial, payment, and fulfillment states are separate |
| Payment attempt or receipt | Provider, reference, amount, currency, outcome, verification, effect | No sensitive card-data storage; verification and duplicate protection required |
| Approval | Subject, revision, decision, authority, actor, time, channel, evidence | External approval recording retains both recorder and actual approving party |
| Customer PO | Incoming reference, versioned file, lines, differences, disposition | Distinguished from the supplier PO |
| Supply or production | Source, references, customer quantity, extra quantity, total, unit, milestones | Consolidation across demands is allowed without concealing excess customer allocation |
| Milestone | Template revision, dependencies, status, owner, expected/actual dates, reason, evidence | Template changes do not rewrite existing execution |
| Inbound shipment | Reference, source, destination, route, ETD/ETA, documents, line quantities | Direct delivery requires explicit approval; port arrival is not stock acceptance |
| Receipt and inspection | Incoming reference, quantities, units, outcomes, location, discrepancies, evidence | Duplicate, short, excess, and damaged receipt handling is controlled |
| Storage location | Warehouse, code, hierarchy, status | Location identity remains unambiguous across warehouses |
| Inventory event or reservation | Effect type, variant, quantity, unit, location, reference, reason, actor, time | Physical and reservation effects are distinct; corrections reference the original |
| Outbound delivery | Reference, line quantities, destination, partial-delivery authority, documents, state | Packed and dispatched quantities are not assumed delivered |
| Delivery proof | Recipient, date, accepted/rejected quantities, evidence, notes | Required evidence and rejection handling are approved |
| Audit or notification | Event, target, actor/recipient, timestamp, result, reason | Secrets are redacted; access and retention are controlled |
| Vacuum configuration | Inputs, components, product/rule revisions, BOM, sharing scope | Estimated result requires technical review |

Field lengths, mandatory-entry stages, retention periods, and deletion behavior shall be established through the applicable decision items rather than inferred from source samples.

## 2. Public Website Information Architecture — V1
- Home.
- Company information, vision, expertise, and capabilities.
- Brands: LUFLY and DEANTE; brand-specific catalog access.
- Categories, families, variant selection, technical information, and permitted downloads.
- Sectors and solutions with related products and inquiry context.
- Approved public project portfolios.
- Technical library with authorized search and retrieval.
- General and product/variant-linked inquiry submission with attachments under approved file/handling rules and reference confirmation.
- Public tax-exclusive USD-only prices (prior AED/FX plan superseded); no automated in-stock assertions or warehouse quantities in V1. Availability is subject to inquiry and staff confirmation; response details remain pending.
- Approved privacy and terms content.
- Appropriate not-found, unavailable-service, restricted-access, and invalid-link states.

V1 also includes comparison, saved/requirement lists, SKU/quantity requests, quotation/customer decision and online payment pages, authorized account/project/order/document/progress views, scoped guest review/tracking and the interactive Central Vacuum experience. Authentication and public indexing depend on classification; private pages are not public catalog content.

## 3. Unified Administration — V1
| Workspace | Required management capabilities |
|---|---|
| Content | Company pages, sectors, solutions, public project portfolios, editing and publication |
| Brands | Both brand records, approved public presentation, data-source ownership and status |
| LUFLY | Eligible source-product visibility, source mapping, data quality, freshness, failures, and permitted local presentation; no master-data write access |
| DEANTE | Categories, families, variants/SKUs, complete technical fields, media, documents, relationships, lifecycle, and publication |
| Product quality | Missing mandatory data, change history, review and publication readiness |
| Imports | Template access, spreadsheet and image validation, preview, confirmation, and results for locally managed data |
| Technical library | File types, language, product associations, access classification, revisions, publication, and withdrawal |
| Inquiries | Submitted inquiry details, product/variant context, authorized attachment access, ownership, status, and follow-up |
| Staff and security | Users, roles, permissions, authorized configuration, and audit access |
| Dashboard | Role-appropriate summary of V1 content, both catalogs, quality issues, inquiries, document tasks, and LUFLY integration state |

V1 dashboards include permitted commercial/payment/project/supply/delivery data, pending actions and notifications. They shall not present warehouse balances, reservations, stock aging/valuation or source example KPI values as implemented inventory data.

## 4. Subsequent Administration Areas
| Area | Principal capabilities |
|---|---|
| Commercial | Request review, staff entry, line pricing, approvals, quotation revisions, confirmation, amendments, and documents |
| Project operations | Private parties/files, requirements, candidate comparison, schedule, submittals, drawings, revision decisions, and customer PO validation |
| Inventory | Warehouses, locations, verified opening scope, movements, reservations, receipt, inspection, transfer, count, and adjustment |
| Supply and delivery | Source allocation, factory/supplier work, milestone templates, inbound shipping, customs, picking, dispatch, and delivery proof |
| Finance | Applicable payment attempts, confirmation, reconciliation, refund, and invoice functions; not a complete accounting system by default |
| Reporting | Scoped operational reports, exports, exception queues, and review tasks |

## 5. Customer Portal Structure
The portal shall provide authorized summaries, orders and item progress, quotation revisions and decisions, payments and documents, projects and requirements, technical packages and drawing reviews, notifications, and approved account or organization functions.

Guest access shall expose only the minimum authorized transaction scope. It shall not reproduce the complete customer workspace by default.

## 6. Output Register
| Output | Basis and version identity | Acceptance controls |
|---|---|---|
| Product import template | Approved template revision | Explicit identifiers and required fields; no production personal data or credentials |
| Import report | Import operation and row outcomes | Accurate success/failure status; spreadsheet exports protected against formula injection |
| Quotation / Proforma / Final Invoice | Issued transaction revision | Approved numbering, financial calculations, company details, and legal content |
| Project Product Schedule | Source requirements and reviewed selections | Original and selected identifiers, differences, units, and quantities retained |
| Standard Datasheet | Approved technical-data revision | No unsupported performance section |
| Performance Datasheet | Verified observations and conditions | Traceable values and units; no invented points or unsupported interpolation |
| Technical Submittal | Fixed manifest of document versions | Contents, index, revision, and review status remain traceable |
| PO / GRN / Packing List / DN / POD | Applicable commercial or quantity event | Incoming/outgoing purpose and customer/supplier document types remain distinct |
| Operational report | Period, filters, source events, and user scope | Reconciliation possible; financial valuation requires an approved method |
| Vacuum BOM | Configuration, rule, and component revisions | Estimated status and review requirement stated; format approved before implementation |

## 7. Presentation and Identity Requirements
The uploaded Global Trading logo is the brand reference. Final typography, color values, spacing, document templates, and component standards require brand approval. Operational reference diagrams do not define the website's visual identity.

Every applicable screen shall define loading, empty, error, partial-data, and access-denied behavior. Navigation, direct retrieval, export, and bulk actions shall apply consistent authorization. Detailed visual specifications shall conform to the approved requirements and brand standards.


## V1 Quotation Extension Screens and Evidence
- Staff quotation draft/line review, authorized commercial changes, mandatory-input validation, issue/revision history, proposed PDF output, and mail delivery outcomes within the approved quotation boundary.
- Guest platform page showing only the quotation revision and files permitted by its scoped link; no login required. Invalid, expired, or revoked links do not expose protected details. Internal notes/costs and other customers' records are excluded.
- Issued product/USD-amount context remains fixed despite later catalog or pricing changes. Quotation PDF is not a proforma/final invoice.
- Customer registration/login and authenticated notifications are V1; secure request linking/verification and visibility details remain Q-39. Full source-defined supply/delivery execution needs staff allocation/template/milestone/shipment/inspection/preparation/partial-delivery/POD controls and permitted customer views. Progress granularity follows the line/source/quantity allocation, not one forced whole-order status. Staff emails open authenticated admin update pages. USD is the only current monetary currency. No fixed page layout or account design is approved by listing these capabilities.

## V1 Operational Interfaces — DEC-25
Administration includes staff-entered commercial requests, pricing/approval, quotation/proforma/final invoice issue, payment reconciliation, confirmation/amendments, project requirement import/matching/review/schedules, Technical Submittals, verified-performance datasheets, drawing/PO revisions/approval, source/quantity allocation, versioned templates, production/procurement, shipping/customs, order-related receipt/inspection, packing/dispatch, authorized partial delivery/POD, operational reports and staff notification tasks. No warehouse ledger/reservation/location/stocktake/adjustment screens are V1. Central Vacuum exploration/configuration/recommendation/BOM outputs require approved technical data and accessible alternatives. This catalog grants no fixed layout or final artwork approval.
