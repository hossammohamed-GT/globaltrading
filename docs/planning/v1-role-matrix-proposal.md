# Version 1 — Staff Permission Matrix Proposal

| Field | Value |
|---|---|
| Status | Proposal requested by owner; not approved or assigned |
| Scope | V1 website, catalogs, public commercial display, inquiries, and integration oversight |
| Governing decisions | DEC-15; Q-19/27; [V1 agreement](v1-agreement.md) |

## Current Scope Supersession — DEC-25
This matrix remains unapproved and is not yet complete for the expanded V1. Earlier five-bundle/narrow-quotation exclusions do not limit current scope. The full reference-defined commercial/payment, project/technical, procurement/production/shipping/delivery, customer/notification/reporting and Central Vacuum capabilities require a detailed action/approval matrix. Inventory roles/actions remain V2. Proposed additional responsibility domains include Sales/Commercial, Finance/Payment, Technical/Project Review, Procurement/Production, Logistics/Delivery and Customer Access; names, combinations, thresholds and separation require owner approval. Staff email links open normal authenticated authorized admin actions, not privileged email commands.

## 1. Permission Bundles, Not Required Headcount
These are proposed responsibility bundles, not five required employees, created accounts, or approved job titles. An individual may hold more than one approved bundle. Whether editing and publication require different people remains an owner decision. Deny ungranted actions by default; hiding a button is not authorization.

| Proposed action | Access Administrator | Content & Catalog Editor | Publication Reviewer | Commercial Display Manager | Inquiry Handler |
|---|---|---|---|---|---|
| Manage staff accounts and approved role assignments | Proposed allow | No | No | No | No |
| Edit company/sector/portfolio/library drafts | No by default | Proposed allow | Review view | No | No |
| Create/edit local DEANTE product and variant drafts | No by default | Proposed allow | Review view | No | Relevant public context only |
| Validate DEANTE imports | No by default | Proposed allow | Review report | No | No |
| Apply validated DEANTE imports | No by default | Proposed allow within approved import policy | Review report | No | No |
| Publish/withdraw eligible local content and DEANTE entries | No by default | No | Proposed allow | No | No |
| View LUFLY eligible catalog, source health, and sanitized errors | No by default | Proposed allow | Proposed allow | Approved commercial fields only | Public context only |
| Refresh/retry permitted LUFLY reads | No by default | Proposed allow within limits | No | No | No |
| Edit LUFLY-owned master data | Never | Never | Never | Never | Never |
| Prepare and activate approved local prices/currency display rules | No by default | No | No | Proposed allow; pricing approval separation unresolved | Read approved prices only |
| Respond to stock-availability inquiries | No by default | No | No | Provide reviewed stock information to inquiry handler if authorized | Proposed staff response under Q-38; no automated stock publication |
| Read and follow up assigned/authorized inquiries and protected attachments | No by default | No | No | No | Proposed allow |
| Assign inquiry responsibility | No by default | No | No | No | Team scope/assignment authority unresolved |
| View attributable audit history | Access/role changes only | Own catalog/import activity | Publication/review activity | Commercial-display changes | Authorized inquiry activity |
| Access raw credentials, execute arbitrary commands, or bypass source ownership | Never through these bundles | Never | Never | Never | Never |

"No by default" means the responsibility is separate, not that a person cannot receive an additional explicitly approved bundle. Access administration does not automatically grant access to customer attachments or commercial editing. Integration setup and secret rotation need a separately approved restricted operator procedure; source credentials must not be readable in ordinary administration screens or audit records.

## 2. Boundaries Still Requiring Approval
- Actual team responsibilities, permission combinations, per-brand scope, inquiry assignment scope, and who may see which records.
- Whether self-publication is allowed or an independent reviewer is required; whether local price changes require a second approval.
- Import creation/update/delete/publication rules. Import application must not silently publish merely because import permission exists.
- There is no reliable stock system/source for V1. Public stock publication is not a current permission proposal; staff confirmation is inquiry-based. Inventory is V2 and requires a separate operational permission review.
- Audit visibility, retention, export rights, deactivation, MFA/session controls, and emergency access.
- Protection/retention of inquiry attachments; public catalog files and private inquiry files are different access classes.

This matrix does not grant commercial quotation approval, payment/refund, warehouse adjustment, procurement, shipment, or delivery execution permissions. Those later modules remain outside the current automatic V1 boundary.


## Subsequent V1 Quotation Extension — Additional Proposed Responsibilities
The owner has now explicitly included formal quotation preparation/issue (PDF output pending agreement) and emailed guest platform review in V1. The earlier exclusion of commercial quotation approval is superseded **only for quotation-scoped responsibility discussion**; no approval threshold or permission assignment has been adopted.

For review: a **Quotation Preparer** bundle may review inquiry lines, enter approved commercial inputs and generate drafts. A separate **Quotation Issuer/Reviewer** bundle may validate and issue/revise offers and authorize link resend/revocation under policy. Whether these are separate people or combined approved permissions remains pending. Inquiry handlers may coordinate correspondence but do not automatically obtain price/discount override or issue authority. Guest viewing confers no acceptance authority. Provider credentials and raw private-link secrets are not exposed through ordinary roles or audit logs.

Orders, payments/refunds, invoices, warehouse operations and fulfillment remain excluded. Account/notification permissions depend on Q-39's release decision. The FX-service/provider/override permissions need Q-13/40 agreement.


## Subsequent Account and Progress Scope — Still an Unapproved Matrix
Minimal customer registration/login/notifications and quotation PDF are confirmed V1. Propose a **Progress Editor** permission bundle restricted to authorized request/item stages, permitted customer-visible notes and update notifications, without warehouse balances, dispatch authority or price overrides. Stage corrections/approval separation and email interaction remain pending; mail possession alone is not authority. Customer accounts view only verified authorized records. Access administration/recovery does not automatically grant commercial approval or unrestricted customer-file access. USD-only replaces the previous FX plan; no FX-service role is required in V1. The owner has not approved these proposed assignments.
