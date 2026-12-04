# V1 Extension — Formal Quotations and Guest Review

| Field | Value |
|---|---|
| Record | GT-PLAN-V1-EXT-01 |
| Authority | Project owner |
| Status | Capability extension confirmed; business/security details and complete SRS approval pending |

## Subsequent Full Reference-Scope Correction
[Current reference-scope reconciliation](v1-reference-scope-reconciliation.md) governs: all original workflow-package functions enter V1 except inventory (V2), with no existing available warehouse stock assumed. Online payment, source-defined line/source/quantity execution tracking and authenticated admin-page links from staff email are confirmed. Earlier narrow commercial/portal/execution limits and stage-granularity/payment-release questions below are historical and superseded. USD-only and PDF/account decisions remain effective.

## Subsequent Owner Decisions
The [current customer/progress agreement](v1-customer-progress-agreement.md) supersedes the earlier currency/account/PDF allocation below: V1 is USD-only without an FX service; minimal customer accounts/notifications and quotation PDF are included. Manual customer-visible progress is added with stage/email/readiness details pending. The historical boundary below does not override those later decisions.

## 1. Confirmed Extension
The owner explicitly selected **formal quotation generation within the platform**, not just an ordinary inquiry response or upload of an externally prepared offer. V1 therefore includes staff preparation of a line-based quotation, server-authoritative amounts under approved financial rules, fixed issued revisions, a platform quotation record (PDF output pending agreement), and a platform page presenting the permitted complete quotation details.

The customer receives an email containing a link to that page and can review it without registering or signing in. Guest access is restricted to the intended record/revision and permitted files. A normal clickable link is not an unauthenticated public catalog URL or permission to enumerate other customers' records. Opening a link is not quotation acceptance, order confirmation, or payment.

Customer accounts with in-platform notifications were expressed as a preferred addition for registered customers. Whether V1 includes account registration/login, request-to-account linking, and an authenticated notification area is a **pending release decision**, not an implicit requirement for guest access or approval of the entire later portal.

## 2. Currency Decision
- AED is the base pricing currency; USD display is converted from it.
- Rates are to come from an automatic exchange-rate service; no provider is selected or installed.
- Public product prices remain tax-exclusive. A formal quotation's tax lines, totals, shipping/discount treatment, and disclosures need an approved calculation policy; do not assume public tax-exclusive display means quotations must omit tax.
- Provider, permitted commercial use, costs, update interval, rounding, stale/unavailable-rate behavior, and staff override policy remain pending.
- Issued quotation revisions retain their approved amounts and relevant conversion context. A later rate refresh does not rewrite an issued offer; any change requires the approved revision process.

## 3. V1 Requirement Allocation
Existing ORD-03/04/05/06/10, CUS-03, and NOT-02 move to V1 **within the quotation/guest-access/mail boundary**. This does not include later order/payment/inventory operations mentioned in their platform-wide context. WEB-04 remains the inquiry entry point. Customer acceptance/rejection/change-decision workflow (ORD-07/CUS-02), account portal (CUS-01), order confirmation, payments, invoices, and fulfillment retain their later allocation unless separately approved.

Existing broad process diagrams describe the whole platform; their downstream acceptance/payment/order/fulfillment paths are not all part of this V1 extension. The phase distinction in the current requirements and this record governs.

## 4. Proposed Journey for Detail Agreement
Visitor submits inquiry and permitted attachments → authorized staff review product/quantity/commercial inputs → prepare quotation draft → perform required checks and any explicitly required approval → issue a fixed revision and PDF → email a restricted review link → customer views permitted quotation details on the platform.

The journey after viewing is pending: view/download only, contact staff/request changes, or formal accept/reject/change actions. Do not expose binding decision controls until scope, identity, authority, validity, and audit rules are agreed. Drafts, internal notes, supplier costs, margins, other customers' files, and credentials are never implied by “complete details.”

## 5. Pending Decisions
- Requested line/quantity capture, staff-added items, mandatory commercial fields, validity, numbering, approval authority, revision/supersession rules, and PDF content: Q-13/14/19/23/38.
- Guest link expiry/revocation, verification where needed, email delivery/retry, leakage controls, access to attachments, and response history: Q-27/29/30/37/38.
- Account/notification scope and secure matching of guest requests to verified accounts: Q-12/39. Email matching alone must not silently grant access to an unrelated request or private file.
- FX provider/update/failure behavior and issued revision snapshots: Q-13/40.
- Proposed quotation responsibilities in the permission matrix require owner review; no staff permissions or approval thresholds are granted by this extension.

## 6. Still Outside This Agreement
No automatic order confirmation, payment collection/refund, invoice issuance, stock reservation, warehouse operation, procurement, dispatch, or delivery execution. Inventory remains V2; unrelated operational modules retain separate release decisions. No full SRS or application implementation approval is implied.
