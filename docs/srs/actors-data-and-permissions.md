# Actors, Data Ownership, and Permissions

## 1. Actors and Responsibilities
| Actor | Responsibility | Access boundary |
|---|---|---|
| Visitor | Explore public company, brand, product, and technical content; submit inquiries | Published public information only |
| Authenticated customer | Review authorized transactions, documents, and decisions | Own permitted customer or organization scope |
| Guest recipient | Access a specifically authorized transaction through a limited link | Approved action, resource, and validity period only |
| Content editor | Maintain public pages, sectors, solutions, and portfolio content | No commercial or warehouse authority by default |
| Product manager | Maintain DEANTE and other locally managed catalog data, quality, and documents | Cannot edit LUFLY-owned master data |
| Sales officer | Review requests, prepare quotations, and manage customer communication | Assigned access scope and commercial limits |
| Project specialist | Review requirements, technical matches, submittals, and drawing revisions | No implicit authority to approve for the customer |
| Procurement officer | Manage factory and supplier requests and inbound milestones | Cannot rewrite accepted customer terms |
| Warehouse officer | Receive, inspect, reserve, pick, issue, transfer, and count stock | Adjustments and exceptions require applicable authorization |
| Delivery officer | Manage outgoing delivery and evidence | Dispatch authority does not imply payment or commercial authority |
| Finance officer | Review payments and financial documents within policy | No sensitive card-data storage or unaudited correction |
| Business approver | Authorize specified exceptions and sensitive actions | Assigned thresholds and separation-of-duties policy |
| System administrator | Manage delegated staff access and technical configuration | Technical responsibility does not confer customer or financial approval automatically |
| External service | Provide LUFLY product data, payment processing, email, or another approved service | Contract-defined data and operations only |

Factory and supplier portals are not assumed. The customer organization and delegated-user model remains subject to Q-12.

## 2. Authorization Model
Access shall be denied unless an explicit permission and applicable record scope permit the action. Server-side checks shall apply to reads, writes, publication, downloads, exports, bulk operations, approvals, and configuration changes.

The following matrix defines the proposed responsibility model. Role assignment, financial thresholds, and approval separation require business confirmation. **R** = scoped read; **W** = create or maintain permitted work; **A** = approval within delegated authority; **—** = no default permission.

| Action | Customer | Content | Products | Sales | Projects | Procurement | Warehouse | Delivery | Finance | Approver |
|---|---|---|---|---|---|---|---|---|---|---|
| Public content and portfolio | Public R | W | R | R | R | R | R | R | R | A |
| Local catalog data | Public R | — | W | R | R | R | R | R | R | A |
| LUFLY source master data | Public R | — | R | R | R | R | R | R | R | R |
| Technical document publication | Public R | — | W | R | W | — | — | — | — | A |
| Requests and quotations | Own R/decision | — | — | W | Assigned R | Necessary R | Necessary R | Necessary R | R | A |
| Exceptional discount | — | — | — | Request | — | — | — | — | Review | A |
| Project requirements and matches | Own R | — | Necessary R | Assigned R | W | Necessary R | — | — | — | A |
| Customer revision approval | Delegated A | — | — | Evidence entry | Evidence entry | — | — | — | — | — |
| Procurement and inbound milestones | Limited R | — | — | R | R | W | R | R | R | A |
| Stock receipt, reservation, and issue | Limited R | — | — | Request/R | Request/R | R | W | R | R | As required |
| Inventory adjustment | — | — | — | — | — | Request | Request | — | Review | A |
| Delivery and evidence | Own R | — | — | R | R | R | R | W | R | Exception A |
| Payment confirmation or refund | Own R | — | — | Request/R | — | — | — | — | W | Threshold A |
| Audit access | — | Scoped R | Scoped R | Scoped R | Scoped R | Scoped R | Scoped R | Scoped R | Scoped R | Delegated R |

Recording external customer approval shall retain the recording employee, claimed approving party, authority, channel, revision, and evidence. It shall not impersonate a customer login.

Separate permissions shall govern purchase cost, margin, other customers' prices, private downloads, personal-data exports, publication, permission changes, reservation release, inventory adjustment, post-confirmation cancellation, and refunds.

## 3. Business Glossary
| Term | Definition |
|---|---|
| Brand / Source | Commercial brand and authority for its data; a brand need not be the supplying factory or vendor |
| Product Family | Browsing group of related actual variants; not an independently stocked or dispatched item |
| Variant / SKU | Identifiable actual product version used for pricing, inventory, requests, and fulfillment |
| Catalog Reference | Stable link to a source product or variant; not permission to replicate the source database |
| Request / RFQ | Preliminary customer requirement awaiting commercial review |
| Quotation Revision | Fixed issued version of offered products, quantities, prices, validity, and terms |
| Commercial Order | Confirmed commercial commitment after the required conditions are satisfied |
| Customer PO | Purchase order received from a customer and checked against accepted terms |
| Supplier PO | Purchase order issued by Global Trading to a supplier |
| Product Requirement | Original project line with quantity, specifications, and source provenance |
| Project Product Schedule | Reviewed mapping from customer requirements to selected variants and quantities |
| Technical Submittal | Issued technical package with an identifiable revision and fixed document manifest |
| Approval | Attributable decision on a specific subject and revision by an authorized party |
| Supply Allocation | Assignment of customer quantity to stock or a supply source, separate from extra stock |
| Inbound Shipment | Incoming transport record with linked supply quantities; arrival does not imply accepted stock |
| Outbound Delivery | Customer fulfillment record containing specific order-line quantities |
| GRN / DN / POD | Goods Receipt Note / Delivery Note / Proof of Delivery, subject to approved evidence requirements |
| Inventory Ledger | Attributable quantity events with distinct physical, reservation, and restriction effects |
| Available Stock | Eligible physical stock less applicable active reservations; incoming supply is excluded |
| Flow Requirement | Performance requested by the customer, not verified product performance |
| Verified Performance | Source-backed observations for an applicable SKU with units, pressures, test conditions, and verification |

## 4. Sources of Truth
| Information | Authority | Change and retention policy |
|---|---|---|
| LUFLY technical definition and publication | Authorized LUFLY API | Read-only; any caching requires approved scope and lifetime |
| DEANTE and locally managed product data | Global Trading | Authorized maintenance, publication control, and audit |
| Global commercial prices | Approved commercial policy | Not inferred automatically from LUFLY's reference price field |
| Global warehouse balance | Global inventory events | Not replaced by a source catalog's stock-status label |
| Issued offer, order, or commercial document | Issued Global transaction revision | Preserve historical content; corrections require a traceable revision |
| Payment outcome | Verified provider event or approved evidence | Browser redirection is insufficient evidence |
| Original project requirement | Submitted source and revision | Preserve separately from proposed or selected products |
| Product performance | Verified technical evidence | Customer requirements are not measured observations |
| Supply milestone | Authorized staff update or approved integration | Ordinary email replies do not change operational state |
| Private customer/project document | Classified Global document record | Access restricted to the approved scope and document version |

## 5. Conceptual Relationships
- A brand supplies a catalog of families and variants. LUFLY mapping shall be agreed rather than inferred from source table names.
- A customer or organization may have several projects and transactions. Organization membership and delegated authority require explicit definition.
- A project has requirements, review decisions, product schedules, quotation revisions, document packages, customer POs, orders, and shipments.
- A customer decision references a specific quotation or document revision. An accepted order does not point dynamically to the latest quotation.
- An order line can have several allocations. Supply and transport may consolidate requirements from several orders.
- Receipts retain inspection outcomes and link accepted quantities to location and inventory effects.
- Outbound delivery lines identify the actual order quantities delivered. Delivery status does not establish payment status.
- Document packages reference fixed document versions. Approval does not transfer automatically to a successor version.

## 6. Integrity Rules
1. Customer allocation, issue, and delivery shall remain within the authorized quantity unless an approved amendment changes the commitment.
2. Extra supply shall retain its purpose and shall not change customer demand.
3. Available quantity shall equal eligible physical quantity less active reservations against that eligible quantity, using restriction categories that do not double-count deductions.
4. Inspection quantity dimensions shall reconcile: received quantity equals accepted, rejected, and pending-inspection quantities. Shortage and over-receipt shall be measured separately against the approved expectation.
5. Commercial, payment, supply, inspection, and delivery states shall remain independent.
6. Money shall use an explicit currency and fixed-precision representation with approved rounding; floating-point arithmetic shall not determine authoritative financial totals.
7. Corrections shall preserve original inventory, financial, and commercial history through authorized reversals, adjustments, or revisions, subject to legal retention policy.
8. Retried operations shall not duplicate settlement, confirmation, reservation, issue, or delivery effects.
