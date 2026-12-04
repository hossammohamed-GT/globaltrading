# Version 1 — Staff Permission Matrix Proposal

| Field | Value |
|---|---|
| Status | Proposal requested by owner; not approved or assigned |
| Scope | V1 website, catalogs, public commercial display, inquiries, and integration oversight |
| Governing decisions | DEC-15; Q-19/27; [V1 agreement](v1-agreement.md) |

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
