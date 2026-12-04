# V1 Detail Agreement

| Field | Value |
|---|---|
| Authority | Project owner |
| Current baseline | [SRS revision 0.11](../srs/README.md), for complete owner approval |
| Current scope | [Full reference-scope reconciliation](v1-reference-scope-reconciliation.md) — supersedes earlier narrower release limits |

## 1. Current Owner Decisions
| Decision | Current agreement | Remaining parameters |
|---|---|---|
| Reference workflow scope | All original workflow-package functional systems in V1 except inventory; DEC-25 | Detailed rules/acceptance, not repeated release inclusion |
| Inventory | V2; assume no existing available warehouse stock now | Future ledger/stock/reservation/warehouse details; no production reset |
| Website and staff language | English-only/LTR | Approved English publication content and file metadata |
| Currency and public tax display | USD-only; public prices tax-exclusive | Per-brand price authority, rounding, quote/order taxes/charges and missing/non-USD source prices; no FX service in V1 |
| Commercial and payment | Website SKU/quantity request → staff review → final offer → authorized customer decision/payment → condition-based confirmation/execution | Provider, deposits/credit, financial authority and exception policies |
| Accounts and guest access | Customer accounts/notifications and restricted guest review/tracking; quotation PDF included | Verified ownership/linking, guest expiry/revocation, authorized decisions, PDF/legal template |
| Projects and documents | Requirement import/matching, schedule, quotation/submittal/datasheets/drawings/revisions/approvals/PO | Approved technical evidence, terminology, templates and permissions |
| Supply and delivery | Per-line/source/quantity execution, production/procurement, configurable milestones, shipping/customs, receipt/inspection, preparation/dispatch, partial delivery/POD | Company route variations/owners/visibility, financial/technical approvals; inventory effects deferred |
| Staff email updates | Link opens relevant authenticated admin page; explicit authorized save | Trigger/recipient/reminder rules; no automatic email-reply or GET mutation |
| Central Vacuum | Interactive exploration/configuration/recommendation/preliminary BOM/export/share is V1 | Verified product compatibility, routing rules, supported building/model assets and accessible alternatives |
| Roles | Detailed permissions required; proposal only | Expanded commercial/finance/technical/procurement/logistics/customer action matrix remains unapproved |
| Illustration recommendation | Seven reusable main delivery scenes derived from IMG p.11; detailed stages remain configurable | Not final artwork approval or fixed page layout; former six-image proposal withdrawn |

## 2. Source Evidence and Remaining Detail Work
The [current source reconciliation](v1-reference-scope-reconciliation.md) records the seven main process groups, factory/supplier/shipping substeps, quantity/source splits and inventory exception. It replaces repeating questions already answered by the PDFs. Earlier [quotation extension](v1-quotation-extension.md) and [account/progress agreement](v1-customer-progress-agreement.md) are historical where their narrower scope differs.

Resolve the remaining real policies by domain: financial/provider/confirmation/refund rules; technical/matching/drawing/performance/Vacuum evidence; source API/import/publication rights; ownership/roles/guest/upload security; logistics/partial-delivery/POD rules; and measurable hosting/performance/recovery objectives. Examples in diagrams are not operational defaults. Approval of scope is not approval of every policy or complete SRS.

## 3. Acceptance Direction
All 75 V1 requirements need linked evidence; 10 inventory requirements remain V2, and unspecified external integration EXT-01 remains P5. Existing planned UAT scenarios are a summary, not executed tests or complete detailed coverage. Verify cross-domain confirmation/payment/approval/quantity integrity, customer isolation, notification retry, immutable issued records and data-preserving upgrades. Explicitly prove that V1 does not allocate existing stock, post inventory balances/reservations or expose source example numbers as operational values.

## 7. Design and Implementation Gates
- Approved: direction 07 colors only. Prohibited: decorative square/tile/checker/blueprint-grid backgrounds in new designs. Page layout and full visual system remain unapproved.
- Current activity: detailed V1 agreement. Do not introduce a fixed page design or treat the explorer as a production template.
- Required before application implementation: completed and explicitly approved SRS baseline, resolved or explicitly dispositioned affected V1 decisions, and implementation authorization.
- Architecture, schema/API design, backlog, test planning, and deployment planning can be documented under `docs/` within the owner's authorized planning scope; no application schemas, migrations, infrastructure, or deployment scripts are generated merely by discussing the plan.
