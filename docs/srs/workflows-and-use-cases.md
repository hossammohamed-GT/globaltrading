# Workflows and Use Cases

## Current V1 Reference Workflow Boundary
DEC-25 supersedes earlier quotation-only/manual-communication-only limits. All source-defined commercial request/offer/customer-decision/online-payment/confirmation, project/technical, production/procurement/shipping/delivery, customer-access/notification and Central Vacuum journeys are V1 except inventory stock-management actions. Current available warehouse stock is assumed absent. INV-01–10 are V2; no V1 stock reservations, ledger postings or warehouse balances. Receiving/inspection, allocation-for-this-order, dispatch and delivery quantities are execution records, not reusable warehouse stock. Reference example numbers/dates/percentages are not policy. Staff update stages manually; email opens an authenticated authorized admin page and never changes state by GET. USD-only and fixed issued records remain required. Company-specific finance, security, technical and workflow parameters remain pending.

## 1. State Models
States represent distinct business conditions. A state in one domain shall not implicitly satisfy a condition in another domain. Project activities may be optional, iterative, or parallel according to the approved process.

### 1.1 Quotation Revision
| Current state | Event | Result | Guard or effect |
|---|---|---|---|
| Draft | Issue | Issued | Mandatory commercial inputs and internal approvals are complete; revision content becomes fixed |
| Issued | Open | Under Review | Opening does not constitute acceptance |
| Issued / Under Review | Request change | Changes Requested | Record actor, comments, and revision; prepare a successor without rewriting the issued revision |
| Issued / Under Review | Accept | Accepted | Authorized party accepts an eligible, valid revision |
| Issued / Under Review | Reject | Rejected | Retain decision and required reason |
| Issued / Under Review | Validity expires | Expired | Acceptance requires the approved renewal or reissue process |
| Issued / Under Review | Replace | Superseded | Retain the preceding revision; apply the approved rule for concurrent acceptance and reissue |

Accepted does not imply Paid or Confirmed. Changes after acceptance require a controlled amendment or cancellation.

### 1.2 Commercial Transaction
Primary progression: **Pending Review → Preparing Offer → Awaiting Customer → Awaiting Confirmation Conditions → Confirmed → Closed**.

- A change request returns the relevant work for review and may produce a new quotation revision.
- Rejection, hold, amendment, and cancellation require permission and applicable financial and operational impact review.
- Confirmation does not imply production, dispatch, or delivery.
- Closure requires reconciliation of all applicable obligations; delivery completion alone may not establish financial closure.
- Delay is an exception against an expectation, not necessarily a new commercial state.

### 1.3 Payment
Applicable states may include Not Requested, Pending, Partially Paid, Paid, Failed, Refund Pending, Partially Refunded, Refunded, and Disputed. The approved provider and financial process shall define applicable transitions.

Each attempt retains its own outcome. A failed later attempt does not erase an earlier valid payment. Delayed events shall not reverse authoritative outcomes without the applicable reconciliation rules.

### 1.4 Supply and Delivery
- Execution plan: **Unplanned → Planned → In Progress → Partially Fulfilled → Fulfilled**, with controlled hold or cancellation.
- Milestone: **Not Started / In Progress / Completed / Blocked / Skipped with Approval**.
- Receipt quantities: **Expected → Arrived → Inspecting → Accepted / Rejected / Pending Review**. A receipt may have quantities in several outcomes.
- Outbound fulfillment: **Draft → Picking → Packed → Dispatched → Partially Delivered / Delivered**, with controlled failed or rejected delivery handling.
- Progress percentages require an approved calculation and shall not be inferred from illustrative reference values.

### 1.5 Project and Document Review
Document progression: **Draft → Internal Review → Issued → Approved / Revise / Rejected / More Information**. A successor revision retains its relationship to the preceding version without inheriting approval automatically.

Project-level completion depends on its applicable requirements and obligations, not approval of one document alone.

## 2. Use Cases

### UC-01 — Browse a Product and Select a Variant
**Actors:** Visitor or customer. **Precondition:** Product is eligible for public display.

**Main flow:** Browse or search → open a family → select a finish or variant → display applicable SKU information and authorized files → add to a requirement list if enabled in the release.

**Outcome:** The selection retains actual variant and source identity.

**Exceptions:** Source outage, withdrawn product, or missing English source content follows the approved availability and publication policies. The public journey remains English-only; no automatic translation is assumed. No substitute or missing technical value is invented.

**Traceability:** WEB-02; CAT-02/04/05; INT-01/02.

### UC-02 — Submit a Website Requirement
**Actor:** Customer; account requirements depend on the approved channel policy.

**Main flow:** Select actual SKUs and quantities → provide required contact and project details → review the preliminary-request notice → submit → receive a reference → notify the assigned staff.

**Outcome:** Pending Review, without automatic reservation, settlement, or final delivery commitment.

**Exceptions:** Invalid fields prevent submission. An interrupted response after saving shall not require an unrecognized duplicate request. Mail failure does not remove the saved transaction.

**Traceability:** ORD-01; NOT-01/02; Q-12/18. **Allocation:** V1 under DEC-25; a submitted request is not a confirmed paid order.

### UC-03 — Create a Staff-Entered Request
**Actor:** Authorized sales officer.

**Main flow:** Select or register the customer → record contact and delivery details and optional project → select variants and quantities → review sourcing → prepare the commercial offer.

**Outcome:** A transaction identifies its channel, employee, and creation time without creating a customer login implicitly.

**Exceptions:** Potential duplicate customer identities require review. External approval evidence shall identify the recording employee and the actual approving party.

**Traceability:** ORD-02/03; ADM-02; Q-12/14.

### UC-04 — Issue and Review a Quotation
**Actors:** Sales officer, business approver, authorized customer.

**Main flow:** Review line data and terms → calculate authoritative totals → obtain required exceptions approval → preview → issue a fixed revision → share → record acceptance, rejection, or requested changes against that revision.

**Outcome:** A traceable commercial decision followed by confirmation-condition review.

**Exceptions:** Expiration, replacement, concurrent acceptance, changed quantity, excessive discount, or expired access shall not produce silent confirmation. Apply the approved revision or exception process.

**Traceability:** ORD-03–08; CUS-02/03.

### UC-05 — Verify Payment and Confirm Once
**Actors:** Customer, provider, finance officer, confirmation service.

**Main flow:** Register attempt with amount, currency, and reference → use approved provider flow → receive and verify event → reconcile → apply payment effect once → verify remaining conditions → confirm and hand over execution once.

**Alternative:** Authorized manual payment or credit terms follow their approved evidence and authority rules.

**Exceptions:** Forged, delayed, repeated, or mismatched events enter the relevant rejection or reconciliation path. Failed execution handover remains recoverable without duplicate financial or allocation effects.

**Traceability:** PAY-01–03; ORD-08/09.

### UC-06 — Import Locally Managed Products
**Actor:** Authorized product manager. **Allocation:** V1 for DEANTE.

**Main flow:** Obtain the accepted template → upload spreadsheet and image archive → validate file security, columns, identifiers, duplicates, and images → review proposed changes and errors → confirm → apply the approved import policy → retain results.

**Exceptions:** Unsafe archive paths, decompression abuse, mismatched images, LUFLY-owned changes, and repeated submissions shall not cause unauthorized or duplicate modifications. Creation, update, failure isolation, and retry policy are subject to Q-11.

**Traceability:** IMP-01–03; CAT-01/03; NFR-SEC-04.

### UC-07 — Review Project Requirements
**Actors:** Project specialist and technical reviewer.

**Main flow:** Register the project → retain classified source revisions → validate spreadsheet extraction → create individual requirements → retrieve candidates or search manually → compare units and specifications → record deviations and decision → assemble the schedule → prepare a linked offer.

**Exceptions:** PDF upload does not imply automatic OCR. Insufficient information remains unresolved; suggested matches do not constitute technical approval.

**Traceability:** PRJ-01–06; Q-22.

### UC-08 — Issue a Technical Package and Validate a PO
**Actors:** Project specialist, technical reviewer, authorized customer or consultant, sales officer.

**Main flow:** Select approved variants and document revisions → generate permitted datasheets → assemble the package manifest → review and issue → collect revision-specific decisions → revise where necessary → receive customer PO → compare products, quantities, prices, and terms → resolve differences → hand over for commercial confirmation.

**Exceptions:** Partial approval, superseded files, unverified performance, late drawings, or PO discrepancies shall not approve unrelated or unresolved content.

**Traceability:** DOC-02–06; PRJ-07/08; ORD-08/10.

### UC-09 — Allocate Supply Sources
**Actors:** Procurement officer, warehouse officer, applicable approver.

**Main flow:** Read confirmed demand → split source/quantity allocations across applicable factory/supplier supply (zero existing warehouse availability in V1) → request production/procurement → identify any approved extra supply separately → apply a workflow-template version → assign owners and dates. Eligible stock checks/reservations are V2-only.

**Outcome:** Each quantity has an identified purpose and source within approved demand.

**Exceptions:** Supplier refusal, delay, or source changes (and conflicting reservations only in V2) require traceable replanning rather than silent replacement of prior allocations.

**Traceability:** INV-04/05; FUL-01–06.

### UC-10 — Receive and Inspect Goods
**Actors:** Warehouse officer, inspector, applicable approver.

**Main flow:** Link incoming documents → record arrival and count → classify accepted, rejected, and pending quantities → record discrepancies and evidence → approve eligible order receipt and retain accepted/rejected/pending execution quantities. Inventory/location postings and stock reservations are V2-only; V1 does not create a reusable warehouse balance.

**Outcome:** Rejected and pending quantities do not become available. Receipt does not constitute customer dispatch.

**Exceptions:** Duplicate receipt, incorrect SKU, shortage, overage, or unknown unit conversion requires controlled resolution.

**Traceability:** FUL-07; INV-02/03/08/09.

### UC-11 — Deliver Partially and Reconcile Outstanding Quantity
**Actors:** Warehouse, delivery, sales or approver, customer.

**Main flow:** Verify partial-delivery authority → confirm eligible allocation → pick and pack → prepare documents → record order-quantity dispatch once (no V1 stock-ledger issue) → dispatch → record accepted delivery quantities and required evidence → update delivered and outstanding quantities → notify authorized parties.

**Outcome:** Delivering four of ten units leaves six outstanding. Execution closes only when remaining obligations are resolved under policy.

**Exceptions:** Damage, loss, rejected delivery, or missing proof remains a recorded exception rather than full-delivery completion.

**Traceability:** FUL-08–10; CUS-04; NOT-02.

### UC-12 — Count, Transfer, or Correct Inventory
**Allocation:** V2 only, not V1.
**Actors:** Warehouse officer and applicable separate approver.

**Main flow:** Define count scope and cut-off → compare physical and recorded quantities → explain discrepancies → approve → post traceable adjustment. A transfer separately records issue, transit, and receipt.

**Exceptions:** Concurrent movements, incomplete transfer, and duplicate opening registration shall not cause double deduction or unrecorded stock creation.

**Traceability:** INV-06/07/10; ADM-04.

### UC-13 — Access a Transaction without an Account
**Actor:** Authorized guest recipient.

**Main flow:** Issue a scoped link → validate token, expiry, revocation, and resource scope → display permitted content → perform additional verification for sensitive actions → record the event without exposing the complete token.

**Exceptions:** Forwarded, expired, revoked, or altered links shall not expand access. Automated email scanners and GET visits shall not accept an offer or change operational state.

**Traceability:** CUS-03; NFR-SEC-01/03; Q-27.

### UC-14 — Prepare a Central Vacuum Configuration
**Actors:** Visitor or customer; specialist reviewer.

**Main flow:** Explore system and components → configure preliminary rooms and inlets → apply verified routing and compatibility rules → generate an estimated BOM with rule and product revisions → share for technical review.

**Exceptions:** Unsupported devices receive an alternative view. Missing technical data or incompatible components prevent unsupported recommendations.

**Traceability:** VAC-01–03; Q-24.

### UC-15 — Upgrade a Release without Replacing Business Data
**Actor:** Authorized deployment operator.

**Main flow:** Verify release tests and compatibility → verify backup and recovery plan → prepare the release excluding secrets and persistent data → apply reviewed compatible database changes → switch release and verify health → monitor and reconcile.

**Exceptions:** Missing CLI, long table locks, partial database failure, or incompatible prior code requires a controlled maintenance or recovery plan. A destructive reset or automatic database restore shall not erase newer business records as a routine remedy.

**Traceability:** NFR-REL-01–05; NFR-DR-01; Q-25/28.

## 3. Cross-Domain Exception Controls
| Exception | Prohibited outcome | Required disposition |
|---|---|---|
| LUFLY publication withdrawal | Deleting historical transactions or silently continuing to offer ineligible data | Preserve transaction evidence; apply the current source-display policy |
| Concurrent demand for final stock | Allocating the same eligible unit twice | Consistent reservation outcome and approved shortage response |
| Email failure | Lost or repeated business transaction | Retained transaction, observable failure, controlled retry |
| Decision on obsolete revision | Applying approval automatically to the latest content | Revision-specific eligibility check and recorded decision |
| Workflow-template change | Rewriting ongoing execution history | New template version and separately controlled instance amendments |
| Short or damaged receipt | Making all expected quantity available | Explicit received, accepted, restricted, and discrepancy quantities |
| Cancellation after production | Deleting production or payment evidence | Authorized impact review and applicable compensation or refund process |
| Partial import failure | Declaring complete success or duplicating successful rows on retry | Row-level outcome and approved recovery policy |
| Unresolved tax or invoice rule | Treating an illustrative figure as policy | Finance and applicable legal approval before release |

## 4. V1 Administration Use Case

### UC-16 — Administer the Public Website and Both Catalogs
**Actors:** Authorized content editor, product manager, and system administrator.

**Main flow:** Sign in → open the role-appropriate unified dashboard → maintain and publish approved public content → inspect LUFLY source status and eligible product presentation without editing source master data → create or update DEANTE categories, families, variants, technical information, images, relationships, and documents → validate completeness → publish → review the public result and attributable history.

**Outcome:** Visitors receive approved content and eligible product information from both brands; staff operate the included V1 capabilities through one administration platform.

**Exceptions:** Missing mandatory DEANTE data prevents publication; insufficient permission prevents direct and interface operations; source failure follows the approved LUFLY policy; a file replacement retains its preceding document revision; unauthorized LUFLY master-data editing is rejected.

**Traceability:** WEB-01–06; CAT-01–07; IMP-01–03; INT-01–04; DOC-01/02; ADM-01–03; NOT-01.


## Source-Defined Quantity Progress and Update Journey
V1 tracks the product line and applicable factory/supplier source/quantity allocations, shipments and delivered/remaining quantities. Source templates include factory steps (requested, started, in production, completed, QC, ready), supplier steps (PO, confirmation, packing, ready), and route steps (documents, departure, sea transit, arrival, customs, local transport, receipt). They are not one mandatory fixed linear order status. Global template changes do not rewrite existing execution records. Record-specific approved changes retain history.

Staff verify source/lead time and USD commercial terms before final offer and online payment. Customer decision/payment/confirmation guards are distinct; a browser payment return or opened quotation is not settlement. Authorized staff email links open the relevant admin page, requiring authentication and permission before an explicit save. Persist changes before notifying the permitted customer/team; retry delivery without duplicating the transition. Partial delivery follows authorization, tracks remaining quantities and retains POD evidence.

Inventory effects in UC-09/10/11/12 and diagrams remain V2 only. V1 may record order-related arrival/inspection/preparation/dispatch without ledger posting, stock reservation or fictitious stock issue. The current planning assumption is zero opening available stock, not a reset of any production data.
