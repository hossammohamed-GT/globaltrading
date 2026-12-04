# Functional Requirements

## Requirement Classification
Each requirement has a stable identifier, release allocation, source reference, and acceptance criterion. Requirements use “shall” to define the expected system behavior within their allocated scope. Source abbreviations are defined in the reference register.

**V1** includes all functional systems described in the original workflow package except inventory: public website/catalogs/import, commercial requests/offers/customer decisions/online payments, project matching and technical documentation, supply/production/procurement/shipping/delivery, customer access/notifications, administration/reporting, and Central Vacuum. This explicitly supersedes earlier narrower release allocations (DEC-25). All current monetary amounts use USD. **V2** is inventory/warehouse stock management (INV-01–10). **P5** retains separately approved future external integrations (EXT-01); no unspecified CRM/ERP integration is commissioned.

**Inventory exception:** Assume no existing available warehouse stock in V1. Production/procurement, source/quantity allocation, shipment, arrival/inspection, preparation/dispatch and delivery records remain V1, but do not post stock ledger events, opening balances, reservations, transfers or inventory adjustments. Track order execution quantities without exposing a reusable warehouse stock balance. Diagrams containing these inventory effects describe the future V2 branch only.
The public website is English-only with left-to-right layout. The staff administration is also English-only/LTR. Mandatory field sets, source-service conditions, and other unresolved parameters are controlled by the decision register. Acceptance of an affected requirement requires approval of its applicable parameters.


## Corporate Website

### WEB-01
**Release:** V1 · **Source:** OWN; PROF pp.2–10

The system shall provide administrable company, vision, expertise, sector, and solution pages.

**AC-WEB-01:** An authorized editor can save a revision without publishing it; only the published revision is visible to visitors.

### WEB-02
**Release:** V1 · **Source:** OWN; DEC-10

The system shall provide LUFLY and DEANTE brand pages linked to their public catalogs.

**AC-WEB-02:** Selecting either brand displays only its eligible catalog entries; adding a future brand does not require a separately implemented catalog.

### WEB-03
**Release:** V1 · **Source:** OWN; PROF pp.24–28

The system shall publish approved project portfolios with descriptions, images, and product associations.

**AC-WEB-03:** A private operational project is not exposed through portfolio pages; published fields match the approved public record.

### WEB-04
**Release:** V1 · **Source:** OWN

The system shall record general and product/variant-linked inquiries, support attachments within the approved upload policy, and provide a submission reference. Staff shall review the inquiry and provide a response under the agreed channel/history policy. No customer account is required; staff shall prepare and issue formal quotations under ORD-03/04/05/06/10 and share platform review links by email under CUS-03 and NOT-01/02. The product-selection journey continues under ORD-01–12 and PAY-01–03: staff review and issue the final offer before customer decision/payment; confirmation and execution follow approved conditions. A general inquiry alone does not create a paid/confirmed order.

**AC-WEB-04:** A valid submission creates a retrievable inquiry and preserves any selected product/variant reference; notification failure does not remove it. Invalid fields and disallowed files receive explicit errors. Accepted attachments are accessible only to authorized inquiry handlers under the approved access and retention policy; rejected uploads follow the approved failure policy without silent loss. File types, size/count limits, and security/processing rules require Q-29/37 approval before implementation acceptance. Staff review/response remains attributable; formal quotation review is reached through an emailed restricted platform link without mandatory login; exact retained history and post-view actions require Q-38 approval. Physical availability is confirmed through this review in V1 rather than inferred from an unavailable stock feed.

### WEB-05
**Release:** V1 · **Source:** OWN; Q-03

The public website shall provide English-only navigation, interface text, forms, and published page content using left-to-right layout.

**AC-WEB-05:** Public navigation, forms, validation messages, and published page content are English and left-to-right. No public language selector or translation journey is required. Missing source content follows the approved publication policy without invented content or automatic translation. Staff administration is also English-only/LTR under resolved Q-34; technical-file language remains metadata.

### WEB-06
**Release:** V1 · **Source:** OWN; Q-26

The system shall provide search-engine metadata, canonical URLs, and a sitemap for eligible public pages.

**AC-WEB-06:** Representative brand, product, and portfolio pages meet the approved indexing strategy; private records are excluded from indexing outputs.

## Product Catalog

### CAT-01
**Release:** V1 · **Source:** OWN; VIS p.2

The system shall enforce each brand's product-data ownership and source policy.

**AC-CAT-01:** Authorized staff can edit DEANTE master data; neither the interface nor the API permits modification of LUFLY-owned master data.

### CAT-02
**Release:** V1 · **Source:** OWN; VIS p.2

The system shall group related variants for browsing and identify each selectable variant by its SKU.

**AC-CAT-02:** Selecting a finish displays the applicable SKU and variant information; a commercial request cannot identify only a family without its actual variant.

### CAT-03
**Release:** V1 · **Source:** OWN; DEC-10

The system shall provide complete local administration of DEANTE product definitions, categories, families, variants, specifications, dimensions, materials, finishes, images, and document associations.

**AC-CAT-03:** Authorized staff can create and maintain a DEANTE family and its variants, populate the approved mandatory fields, and publish the resulting catalog entry; validation prevents incomplete mandatory data from being published.

### CAT-04
**Release:** V1 · **Source:** OWN; VIS p.2

The system shall distinguish publication, lifecycle, and commercial availability statuses and display approved tax-exclusive prices in USD only. In V1, stock availability shall be handled through inquiry and staff confirmation rather than an automated in-stock assertion.

**AC-CAT-04:** An eligible published product may be displayed as unavailable without being represented as warehouse stock; withdrawing publication removes its public listing. Public USD prices use the approved per-brand price authority, precision/rounding, tax disclosures, and missing/non-USD source-price policy under Q-08/13. V1 requires no AED display or automatic FX service. Source catalog data is not silently relabeled or converted. V1 assumes no existing warehouse availability and does not display automated in-stock assertions or warehouse balances; factory production capability remains distinct from stock. Availability is subject to staff review; no fixed delivery deadline is implied. V2 inventory allocation does not authorize V1 warehouse ledgers or adjustment workflows. LUFLY master fields remain read-only.

### CAT-05
**Release:** V1 · **Source:** OWN

The system shall support catalog search by name, SKU, brand, category, and family.

**AC-CAT-05:** A known SKU returns the correct variant; public results exclude records that the source or publication policy does not permit visitors to access.

### CAT-06
**Release:** V1 · **Source:** OWN; DEC-10

The system shall provide product change history and data-completeness checks in administration.

**AC-CAT-06:** A changed specification or publication status records the actor and time; missing mandatory images or documents are reported for the relevant product.

### CAT-07
**Release:** V1 · **Source:** OWN; DEC-10

The system shall administer accessories, spare parts, alternatives, and complementary product relationships for locally managed products.

**AC-CAT-07:** Authorized staff can assign a relationship type; public presentation excludes ineligible targets and does not present an alternative as an approved technical equivalent.

### CAT-08
**Release:** V1 · **Source:** OWN

The system shall compare selected variants using comparable technical attributes.

**AC-CAT-08:** Values retain their units; unavailable data is identified explicitly; unlike units are not presented as equivalent values.

### CAT-09
**Release:** V1 · **Source:** OWN; Q-12

The system shall maintain saved product lists with selected variants and quantities.

**AC-CAT-09:** Reopening a list preserves the chosen identities; a withdrawn variant is flagged rather than silently replaced; list ownership follows the approved guest/account policy.

## Product Import

### IMP-01
**Release:** V1 · **Source:** OWN; DEC-10

The system shall provide a versioned Excel template for importing locally managed product data.

**AC-IMP-01:** The accepted template identifies required columns and image-matching identifiers; unsupported versions and missing columns generate validation errors.

### IMP-02
**Release:** V1 · **Source:** OWN; VIS p.3

The system shall validate spreadsheet data and image archives before an authorized import confirmation.

**AC-IMP-02:** Duplicate codes, invalid fields, missing images, and unsafe archive entries are reported; validation alone does not publish products or alter LUFLY master data.

### IMP-03
**Release:** V1 · **Source:** OWN; Q-11

The system shall associate images deterministically with spreadsheet identifiers and retain an import result report.

**AC-IMP-03:** The confirmed import applies the approved create/update policy, reports successful and failed rows, and handles retries without unintended duplicate products.

## LUFLY Integration

### INT-01
**Release:** V1 · **Source:** OWN; VIS p.2

The system shall retrieve authorized published LUFLY products through a secured API rather than direct database access.

**AC-INT-01:** Contract tests exclude unpublished products; source credentials and unrelated source records are not exposed to the browser.

### INT-02
**Release:** V1 · **Source:** OWN; Q-07

The system shall apply an approved freshness, caching, and outage policy to LUFLY data.

**AC-INT-02:** Timeouts and rate limiting invoke the documented fallback; source failure is not represented as an empty catalog; retained data stays within the authorized retention interval.

### INT-03
**Release:** V1 · **Source:** OWN; DB; Q-09

The system shall preserve stable source identities for LUFLY product and variant references.

**AC-INT-03:** Refreshing the same external identity does not create a duplicate variant; source withdrawal does not delete existing transaction references or historical snapshots.

### INT-04
**Release:** V1 · **Source:** OWN; DB; Q-06

The system shall map approved source fields, available English content, media, specifications, and variant-level overrides without inventing missing values or introducing an automatic-translation requirement.

**AC-INT-04:** Contract fixtures cover pagination, publication eligibility, missing optional fields, and variant inheritance; unmapped fields are not inferred as authoritative values.

## Inventory and Warehousing

### INV-01
**Release:** V2 · **Source:** OWN; VIS p.4

The system shall manage multiple warehouses and hierarchically organized storage locations.

**AC-INV-01:** The same SKU can be reported separately by warehouse and location without merging balances or losing movement provenance.

### INV-02
**Release:** V2 · **Source:** OWN

The system shall record receipts, issues, transfers, reservations, and adjustments as attributable inventory events.

**AC-INV-02:** A posted balance change has an event type, reference, actor, timestamp, and applicable reason; balances can be reconciled to the event record.

### INV-03
**Release:** V2 · **Source:** OWN

The system shall report physical, reserved, restricted, available, and incoming quantities separately.

**AC-INV-03:** For 10 physical units containing two restricted units and three reservations against eligible stock, availability is five; seven incoming units do not increase current availability.

### INV-04
**Release:** V2 · **Source:** OWN; integrity control

The system shall prevent conflicting reservations from allocating the same eligible quantity twice.

**AC-INV-04:** Two concurrent requests for the final available unit cannot both create a successful reservation; shortage handling follows the approved policy.

### INV-05
**Release:** V2 · **Source:** OWN

The system shall distinguish reservation, release, and physical issue effects.

**AC-INV-05:** Reserving three units does not reduce physical quantity; dispatch consumes the applicable reservation and records one physical issue; release affects only the unconsumed reservation.

### INV-06
**Release:** V2 · **Source:** OWN; IMG p.1

The system shall track warehouse transfers through dispatch, transit, and receipt.

**AC-INV-06:** Transferred quantity ceases to be available at the source after dispatch and is not available at the destination before acceptance; shortages remain attributable to the transfer.

### INV-07
**Release:** V2 · **Source:** OWN

The system shall support approved stock counts, adjustments, and phased opening-balance registration.

**AC-INV-07:** Duplicate opening-balance submissions are detected; a count variance is not posted without the required approval and reason; corrections preserve the original event reference.

### INV-08
**Release:** V2 · **Source:** OWN

The system shall segregate returned, damaged, quarantined, sample, and other restricted stock according to approved classifications.

**AC-INV-08:** A returned item does not become available automatically; a change of classification records its quantity impact and authorization.

### INV-09
**Release:** V2 · **Source:** OWN; Q-18

The system shall support approved units, conversions, batch or lot identification, and barcode or QR identification where applicable.

**AC-INV-09:** A carton-to-unit transaction uses an approved conversion; applicable batch identity is retained; missing conversion factors are not invented.

### INV-10
**Release:** V2 · **Source:** OWN; Q-33

The system shall provide stock-level, movement, aging, and low-stock reports or alerts.

**AC-INV-10:** Period totals reconcile to posted events; thresholds use the approved availability definition; aging and valuation calculations use explicitly approved methods.

## Commercial Operations
V1 includes the complete source-defined commercial flow: request → staff line/source/price/lead-time review → final offer → authorized customer decision → online payment under approved terms → condition-based confirmation → execution handoff. Current available warehouse stock is assumed absent; inventory reservations and ledger effects remain V2. Provider/financial/approval parameters remain pending; release inclusion itself is settled.

### ORD-01
**Release:** V1 · **Source:** OWN; VIS p.5

The system shall record website product requests with selected SKUs and quantities for administrative review.

**AC-ORD-01:** Submission creates a reference and a Pending Review record without automatically confirming stock, final price, delivery date, or payment.

### ORD-02
**Release:** V1 · **Source:** OWN; IMG p.5

The system shall allow authorized staff to create a request for an existing or new customer without requiring a customer login.

**AC-ORD-02:** The record includes contact and delivery details, an optional project, and the creating employee; no customer access account is created implicitly.

### ORD-03
**Release:** V1 · **Source:** OWN

The system shall require commercial review of availability, source, price, and lead time at line level before offer issue.

**AC-ORD-03:** Missing mandatory commercial inputs prevent issue and identify the affected lines; anticipated supply is not represented as confirmed warehouse stock.

### ORD-04
**Release:** V1 · **Source:** OWN; Q-13

The system shall calculate prices, discounts, tax, shipping, and other charges on the server using approved monetary rules.

**AC-ORD-04:** Tampering with browser totals does not alter authoritative amounts; approved financial examples verify rounding and discount/tax order.

### ORD-05
**Release:** V1 · **Source:** OWN

The system shall enforce permissions and approval thresholds for price changes and discounts.

**AC-ORD-05:** An unauthorized API request cannot apply a restricted discount; an above-limit discount remains pending until an authorized decision is recorded.

### ORD-06
**Release:** V1 · **Source:** OWN; IMG p.8

The system shall generate a platform detail page for each uniquely identifiable issued quotation revision with fixed content and validity terms. Downloadable PDF output is included; its template and mandatory fields require Q-38 agreement.

**AC-ORD-06:** Issuing revision two does not alter revision one's data or issued document; an emailed guest review link identifies the intended revision and permits only its authorized details/files without requiring a customer login. Internal costs/notes and other customer records are excluded.

### ORD-07
**Release:** V1 · **Source:** OWN

The system shall record offer acceptance, rejection, or change requests against a specific revision.

**AC-ORD-07:** Each decision identifies the authorized party, revision, and time; obsolete or expired offers follow the approved acceptance policy.

### ORD-08
**Release:** V1 · **Source:** OWN; Q-14

The system shall confirm a commercial order only when its approved confirmation conditions are met.

**AC-ORD-08:** An accepted offer lacking a mandatory deposit remains unconfirmed; an approved credit arrangement follows its authorized terms rather than an undocumented bypass.

### ORD-09
**Release:** V1 · **Source:** OWN; integrity control

The system shall create or hand over execution once for a confirmed order.

**AC-ORD-09:** Repeating a confirmation request does not create duplicate execution plans or allocations; interrupted handover is recoverable without a false success state.

### ORD-10
**Release:** V1 · **Source:** OWN

The system shall preserve transaction snapshots of product identity, description, specifications, and agreed price.

**AC-ORD-10:** Subsequent catalog changes, LUFLY withdrawal, do not rewrite issued quotations or confirmed orders; relevant issued USD amounts remain fixed; authorized corrections produce a traceable revision.

### ORD-11
**Release:** V1 · **Source:** OWN

The system shall distinguish quotations, proforma invoices, and final invoices as separate commercial document types.

**AC-ORD-11:** Each issued document retains its type, identity, revision, and lifecycle; changing a title does not convert an archived proforma into a final invoice.

### ORD-12
**Release:** V1 · **Source:** OWN

The system shall retain attributable amendments and cancellations with reasons and impact review.

**AC-ORD-12:** A confirmed-order amendment evaluates affected payment and supply obligations (stock-ledger impacts apply only when V2 inventory is enabled) before approval and preserves the preceding transaction history.

## Payments

### PAY-01
**Release:** V1 · **Source:** OWN; Q-15

The system shall initiate payments through an approved provider and record each attempt and outcome.

**AC-PAY-01:** Provider secrets remain server-side; PAN and CVV are not stored; a browser success redirect does not establish payment settlement.

### PAY-02
**Release:** V1 · **Source:** OWN; integrity control

The system shall authenticate payment events, verify reference, amount, and currency, and apply each financial effect once.

**AC-PAY-02:** Forged events are rejected; repeated valid events do not duplicate settlement or order confirmation; amount discrepancies enter review.

### PAY-03
**Release:** V1 · **Source:** OWN; Q-14/15

The system shall associate authorized manual or provider payments with the relevant commercial obligation.

**AC-PAY-03:** A payment does not silently change the agreed order value; correction and refund actions follow approved permissions and audit rules.

## Project Operations

### PRJ-01
**Release:** V1 · **Source:** OWN; VIS p.6

The system shall register project parties, location, ownership, and private source documents.

**AC-PRJ-01:** Each attachment has a project, revision, and uploader; another customer's user cannot retrieve it by changing a record identifier.

### PRJ-02
**Release:** V1 · **Source:** OWN

The system shall convert approved Excel rows into individual requirements while retaining source provenance.

**AC-PRJ-02:** Invalid quantities and units are reported before confirmation; each requirement references its source file and row; a replacement file does not erase the preceding revision.

### PRJ-03
**Release:** V1 · **Source:** OWN; IMG p.7

The system shall present candidate matches with exact, similar, alternative, no-match, or insufficient-information classifications for human review.

**AC-PRJ-03:** An authorized reviewer can select a candidate, search manually, or leave the requirement unresolved; no candidate is treated as final technical approval automatically.

### PRJ-04
**Release:** V1 · **Source:** OWN

The system shall retain technical deviations, original requirements, and attributable selection decisions.

**AC-PRJ-04:** An approved alternative records its SKU, differences, reviewer, and date; unsupported match percentages and hidden specification differences are not presented as facts.

### PRJ-05
**Release:** V1 · **Source:** OWN

The system shall assemble a Project Product Schedule from reviewed requirements and selections.

**AC-PRJ-05:** Each schedule entry links the original requirement, selected variant, quantity, and notes; unresolved requirements remain visibly unresolved.

### PRJ-06
**Release:** V1 · **Source:** OWN

The system shall associate multiple quotations, document revisions, drawings, customer POs, orders, and shipments with a project.

**AC-PRJ-06:** An order remains traceable to its applicable schedule and accepted quotation revision rather than a dynamically selected latest record.

### PRJ-07
**Release:** V1 · **Source:** OWN; IMG p.10

The system shall record approval, rejection, revision requests, and information requests at product or document-revision level.

**AC-PRJ-07:** Approval of one revision does not approve its successor; the decision retains the authorized reviewer, comments, and timestamp.

### PRJ-08
**Release:** V1 · **Source:** OWN

The system shall compare a customer PO with the accepted quotation before execution acceptance.

**AC-PRJ-08:** Differences in SKU, quantity, price, or terms are identified and resolved by an authorized party before confirmation.

## Technical Documents

### DOC-01
**Release:** V1 · **Source:** OWN; DEC-10

The system shall administer and publish technical-library files by brand, product or variant, type, and language.

**AC-DOC-01:** Search by product code and document type returns eligible files; private files are absent from public results and cannot be downloaded without authorization.

### DOC-02
**Release:** V1 · **Source:** OWN; DEC-10

The system shall maintain document revisions and preserve references to historically issued versions.

**AC-DOC-02:** Publishing a successor identifies the current version without replacing a file already included in an issued project package.

### DOC-03
**Release:** V1 · **Source:** OWN; VIS p.6

The system shall generate Standard Datasheets from approved variant data without a flow-performance section.

**AC-DOC-03:** The output identifies the correct SKU and units; missing information is not filled with authoritative-looking invented values.

### DOC-04
**Release:** V1 · **Source:** OWN; C-04

The system shall generate Performance Datasheets only from verified performance data.

**AC-DOC-04:** Each plotted observation has units, pressure, test conditions, source, applicable variant, and verification; customer-required flow is not published as measured performance.

### DOC-05
**Release:** V1 · **Source:** OWN

The system shall assemble reviewed Technical Submittals with a fixed manifest of document revisions.

**AC-DOC-05:** Staff select the included files; the issued package retains the selected versions after subsequent library updates.

### DOC-06
**Release:** V1 · **Source:** OWN; IMG p.10

The system shall maintain drawing revisions, review comments, and resubmission history.

**AC-DOC-06:** A revised drawing does not erase its predecessor; drawing types use the company's approved terminology.

## Supply and Delivery

### FUL-01
**Release:** V1 · **Source:** OWN; VIS p.7

The system shall allocate confirmed order-line quantities across warehouse, factory, and supplier sources.

**AC-FUL-01:** A line may split across permitted factory/supplier source quantities or shipments without exceeding approved customer demand. V1 allocates zero existing warehouse stock. Future V2 may also allocate verified eligible stock; no stock reservation or ledger action occurs in V1.

### FUL-02
**Release:** V1 · **Source:** OWN

The system shall distinguish customer-required quantity, additional stock quantity, and total supply quantity.

**AC-FUL-02:** A supply quantity of eight comprising six customer units and two extra units does not change demand to eight; the extra units are unavailable before accepted receipt.

### FUL-03
**Release:** V1 · **Source:** OWN; VIS p.7

The system shall create source-appropriate production or procurement workflows.

**AC-FUL-03:** A factory request and a supplier purchase follow their applicable milestones; a supplier PO remains distinct from the customer's PO.

### FUL-04
**Release:** V1 · **Source:** OWN

The system shall preserve the workflow-template version applied to an execution record.

**AC-FUL-04:** Changing a global template does not change existing execution milestones; authorized record-specific changes retain their reason and history.

### FUL-05
**Release:** V1 · **Source:** OWN

The system shall record milestone owner, status, expected and actual dates, delay reason, notes, and attachments.

**AC-FUL-05:** Overdue milestones are identified using the agreed time convention; rescheduling retains the preceding expectation in audit history.

### FUL-06
**Release:** V1 · **Source:** OWN; IMG p.12

The system shall track inbound shipment references, linked quantities, documents, and transport/customs milestones.

**AC-FUL-06:** A shipment can reference multiple supply allocations; port arrival does not make its quantities available stock.

### FUL-07
**Release:** V1 · **Source:** OWN

The system shall record arrival and inspection against supplier/factory documents before accepting stock.

**AC-FUL-07:** Receiving eight of ten expected units with one damaged unit records the shortage and damage; accepted/rejected/pending quantities remain attributable execution records without duplicate acceptance. Stock posting is V2 only; arrival/inspection creates no V1 saleable warehouse balance.

### FUL-08
**Release:** V1 · **Source:** OWN

The system shall record picking, packing, dispatch, and their line-level quantity effects.

**AC-FUL-08:** Repeated dispatch confirmation does not dispatch the same order quantity twice; stock-ledger issue/reservation consumption remains V2; packed quantity is not automatically classified as delivered.

### FUL-09
**Release:** V1 · **Source:** OWN

The system shall permit partial delivery only under the approved customer or management authorization policy.

**AC-FUL-09:** Delivering four of ten units leaves six outstanding; a split requiring approval cannot proceed without recorded authorization.

### FUL-10
**Release:** V1 · **Source:** OWN; VIS pp.7–8

The system shall record delivery confirmation with recipient, date, quantities, and required evidence.

**AC-FUL-10:** Dispatch does not establish delivery; insufficient evidence or rejected quantities remain exceptions rather than a full-delivery success.

## Customer Portal

### CUS-01
**Release:** V1 · **Source:** OWN

The system shall provide V1 customer registration/login and authorized access to their requests, issued quotations/PDFs, permitted progress and in-platform notifications. Guest review/tracking remains available through approved scoped links without registration. V1 visibility includes authorized orders, projects, payments and documents under the source-defined commercial/project/delivery scope. Organization membership/delegation must follow approved ownership rules; no cross-customer access is implied.

**AC-CUS-01:** Customer A cannot read, export, or act on Customer B's records through either the interface or direct API requests. Verification/recovery and explicit guest-record linking follow Q-39; matching an email alone does not silently authorize historical private records. A guest review link alone grants no staff or binding customer-decision authority; any customer decision requires its separately approved identity/authority checks.

### CUS-02
**Release:** V1 · **Source:** OWN

The system shall allow authorized customer review, comments, and decisions on applicable offers and document revisions.

**AC-CUS-02:** Read permission does not imply acceptance authority; each decision identifies its subject, revision, and actor.

### CUS-03
**Release:** V1 · **Source:** OWN; Q-27

The system shall provide revocable, time-limited, scope-restricted V1 quotation review and order-tracking links, delivered by email, usable without an account. Expiry, verification, and revocation policies require approval; a readable route is not public authorization.

**AC-CUS-03:** Expired or revoked links fail; identifier substitution does not expand access; sensitive changes require the approved verification and are not triggered by GET.

### CUS-04
**Release:** V1 · **Source:** OWN; Q-21

The system shall present permitted per-product and source/quantity-allocation progress, estimated dates, shipments, documents and history for website and staff-created orders. Authorized staff maintain source-appropriate production/procurement/shipping/delivery milestones manually with email/account notifications. Provide an overall order summary without hiding incomplete quantities. VIS pp.7–8 and IMG pp.11–13 define the configurable workflow structure; company-specific parameters remain Q-21/41.

**AC-CUS-04:** Different allocations of the same SKU may progress separately; delivered and outstanding quantities remain distinct. Each change records actor/time and previous/new state. A staff email link opens the relevant admin update page and requires authentication, permission checks and an explicit authorized mutation; opening email/GET never changes state. Notification failure preserves the saved change and retry does not repeat it. Customer visibility excludes private internal fields and other customers' records. No live stock, invented progress percentage or guaranteed date is implied.

## Administration

### ADM-01
**Release:** V1 · **Source:** OWN; DEC-10

The system shall provide unified staff administration with server-enforced users, roles, and permissions.

**AC-ADM-01:** Authorized users manage every included V1 website/catalog, commercial/payment, project/technical, supply/delivery, customer/notification/reporting and Central Vacuum administration area within their permissions; unauthorized operations remain blocked through direct API calls.

### ADM-02
**Release:** V1 · **Source:** OWN; DEC-10

The system shall retain attributable audit records for material administrative actions.

**AC-ADM-02:** Product, publication, commercial/payment, project/document, supply/delivery, configuration and permission changes identify actor, time and target without recording passwords or sensitive payment data; ordinary business users cannot rewrite the audit record.

### ADM-03
**Release:** V1 · **Source:** OWN; DEC-10

The system shall provide role-appropriate dashboards for public content, catalogs/integration quality, commercial/payment review, project/document tasks, supply/delivery exceptions, customer notifications and reporting.

**AC-ADM-03:** A permitted administrator can navigate and operate every included V1 management area; LUFLY source freshness and failures are visible without suggesting editable LUFLY master data or live warehouse balances (inventory remains V2).

### ADM-04
**Release:** V1 · **Source:** OWN

The system shall enforce authorization thresholds and approval separation for sensitive commercial, technical and execution operations (inventory permissions/effects remain V2).

**AC-ADM-04:** A user exceeding an assigned commercial, technical or execution threshold (inventory thresholds apply only in V2) must obtain authorized approval; self-approval is permitted only if explicitly allowed by policy.

## Notifications

### NOT-01
**Release:** V1 · **Source:** OWN

The system shall notify authorized recipients of relevant events within the enabled release scope.

**AC-NOT-01:** A new inquiry reaches the assigned operational recipient and an issued quotation triggers customer email with the restricted platform review link. Relevant authorized progress changes trigger email and in-platform notifications under the approved visibility/event policy; notification content does not reveal unauthorized prices, personal records, or document access.

### NOT-02
**Release:** V1 · **Source:** OWN; reliability control

The system shall retain notification outcomes and retry failures without repeating business effects.

**AC-NOT-02:** Mail failure does not remove a saved request or confirm payment; retransmission does not repeat approval, allocation, or dispatch.

## Reporting

### REP-01
**Release:** V1 · **Source:** OWN

The system shall provide authorized operational reporting for requests/orders, projects, supply/delivery delays, delivered quantities and outstanding quantities; inventory reporting remains V2.

**AC-REP-01:** Period results reconcile to source transactions and state their time convention; exports apply the same access scope as on-screen reports.

## Central Vacuum

### VAC-01
**Release:** V1 · **Source:** OWN; VIS p.9

The system shall provide interactive three-dimensional exploration of approved system components.

**AC-VAC-01:** Selecting a component displays its function; unsupported devices receive an accessible alternative rather than an unusable blank view.

### VAC-02
**Release:** V1 · **Source:** OWN

The system shall support preliminary room, inlet, and route configuration using approved technical rules.

**AC-VAC-02:** Out-of-bounds configurations are identified; the output is not presented as an automatically certified installation drawing.

### VAC-03
**Release:** V1 · **Source:** OWN

The system shall produce reviewable estimated recommendations and a BOM from compatible approved products.

**AC-VAC-03:** Each BOM line is traceable to product and rule versions; unverified compatibility does not produce a final recommendation; exports identify their preliminary status.

## Future Integrations

### EXT-01
**Release:** P5 · **Source:** OWN

The platform shall accommodate separately approved integration contracts for future CRM, ERP, or accounting systems.

**AC-EXT-01:** Before implementation, each contract defines field ownership, direction, reconciliation, and failures; no unspecified external-system integration is included in V1.
