# Version 1 — Detail Agreement Worksheet

| Field | Value |
|---|---|
| Document | GT-PLAN-V1 |
| Status | Existing scope confirmed; detailed agreement in progress |
| Authority | Project owner |
| Requirements baseline | [SRS revision 0.10](../srs/README.md), still awaiting complete owner approval |
| Visual decision | [Direction 07 colors only approved](../design/approved-colors.md); no fixed page design approved |

## Current Owner Decision Precedence
[Customer accounts, manual progress and USD-only pricing](v1-customer-progress-agreement.md) is the latest agreement: USD-only replaces AED/FX, minimal accounts/notifications and PDF are V1, and staff-maintained visual progress is included with stage/email/pre-payment details pending. Earlier answer rows remain historical where superseded.

## 1. Purpose
Agree the details needed to deliver the confirmed first release. This worksheet does not reopen the approved boundary or silently add future commercial/operational capabilities. Proposals remain pending until the owner answers; approving colors is not approval to implement application code.

## 2. Confirmed First-Release Boundary

| Area | Included capability | Boundary |
|---|---|---|
| Public website | English/LTR corporate content, sectors/solutions, LUFLY/DEANTE brand pages, approved public portfolio, technical library, and general/product-linked inquiries with attachments under approved handling rules | Staff can administer approved public content. Portfolio publication is not internal project execution. |
| Product discovery | Authorized public catalog, categories/families, variant/SKU detail, source-provided or locally managed specifications, media, documents, and search | Publication is not stock availability; tax-exclusive AED/USD prices via base-price conversion are confirmed; base currency/rates remain pending. V1 uses inquiry and staff stock confirmation, not automated in-stock assertions, because no reliable Global stock source exists. Technical comparison and saved product lists remain P2 under CAT-08/09. |
| LUFLY integration | Secured authorized API reads; source identity/mapping, publication eligibility, oversight, and agreed outage/freshness behavior | No direct database access, import of the reference dump, or writes to LUFLY master data. Cache permission and exact behavior require a contract. |
| Local DEANTE catalog | Complete local management of categories, families, variants/SKUs, specifications, dimensions, finishes/materials, media/documents, relationships, publication, quality/history, and validated bulk import | Required fields, duplicate/update policy, image matching, partial failure, and publication authority require detail agreement. |
| Unified administration | Staff access, website and brand/catalog management within ownership rules, public portfolio/library, inquiries, audit history, and integration oversight | No implied commercial back office, warehouse ledger, procurement execution, or delivery management. |
| Release quality | Responsive use, light/dark modes, applicable accessibility/security, SEO within static Angular hosting, operational visibility, and data-preserving deployment | Measurable objectives, hosting support, indexing/rendering strategy, recovery, and implementation acceptance evidence still require approval. |

## 3. Not Automatically Included
- Full customer portal and transaction tracking remain later capabilities. Account registration/login and an in-platform quotation notification area are a preferred addition with V1 allocation still pending; guest quotation review is explicitly V1.
- Cart/checkout, binding quotation acceptance/decision workflows, orders, payment, refunds, proforma/final invoices, and unrelated commercial workflows. Formal quotation preparation/issue (PDF output pending agreement) is now explicitly V1; actual approval roles/thresholds remain pending.
- Warehouse inventory, stock reservation/valuation, procurement, production, shipment, and delivery execution.
- Internal project specification matching, AI/OCR, submittal/approval workflows, or Vacuum configuration.
- Native mobile app, maintenance service, and integrations beyond the specifically approved launch contracts.

An inquiry about a product, if approved, must remain distinct from these transactional quotation features. A scope change must identify additional requirements and acceptance impact rather than being disguised as a button or form.

## 4. First Business Decisions to Agree

| Discussion ID | Question | Options for owner discussion | Existing references | Status |
|---|---|---|---|---|
| V1-D01 | What is the staff administration language? | English-only/LTR, confirmed by the owner. | Q-34; NFR-LOC-01 | Resolved |
| V1-D02 | What commercial information may public visitors see? | Prices confirmed; earlier availability-label choice is qualified by the later inquiry-first decision: no confirmed/live stock assertions in V1. No warehouse quantities or inventory module in V1. Pricing/rate rules remain pending. | Q-04 resolved; Q-08/13/36 pending | Visibility resolved; rules pending |
| V1-D03 | What inquiry journey is needed at launch? | General and product/variant-linked inquiries with attachments selected. File and handling controls still require agreement. No cart, transactional quote, or account requirement implied. | DEC-14; WEB-04; Q-29/30/37 | Capability confirmed; rules pending |
| V1-D04 | Who may edit and publish? | Owner selected detailed role definition, not a preselected role set or a single-administrator arrangement. Actual responsibilities and action permissions must be agreed. | DEC-15; Q-19/27 | Approach chosen; matrix pending |

The recorded choices authorize these V1 requirement details, not application implementation. The role question concerns V1 content/inquiry/catalog governance, not later financial approval powers.

## 4.1 Subsequent Commercial Answers
| Discussion ID | Owner answer | Remaining detail |
|---|---|---|
| V1-D05 | AED and USD, with base-price conversion | Base currency, rate source/freshness, rounding, and stale/missing-rate rules: Q-13. |
| V1-D06 | Public prices exclude tax | Applicable tax disclosures/handling still require approval; no tax rate inferred: Q-13. |
| V1-D07 | Availability means physically in stock, implying near-term receipt | Global Trading warehouse stock, not factory manufacturing capability. No reliable current source: V1 uses inquiry/staff review. Inventory is V2; its detailed source/eligibility rules remain Q-36. |
| V1-D08 | Owner requested a permission-matrix proposal | [Proposed responsibility bundles](v1-role-matrix-proposal.md) are for review only; no role/permission set is approved: Q-19/27. |

Stock-display truth must be supportable at launch. Distinguish Global Trading physical stock from supplier/factory stock and distinguish dispatch readiness from delivery time. A separately maintained stock feed or authorized local status may be discussed without implicitly adding a full inventory module. Do not claim immediate/guaranteed delivery or mark data as in stock when its authority/freshness is unknown.

## 4.2 Inquiry-First V1 and Inventory in V2
The owner confirms that no current stock system/source is available and that the inventory system belongs in V2. In V1 the visitor sends a request and staff review/respond, referring to the reference-file process. This supersedes any interpretation that V1 should show unverified live availability. Factory ability to manufacture does not mean stock exists in Global Trading's warehouse.

The subsequent owner answers explicitly include formal quotation generation (PDF output pending agreement) and email links to permitted complete platform quotation details, with guest access without login. [Extension agreement](v1-quotation-extension.md) records the scope. Retained history, quotation rules and post-view customer actions remain Q-38; account notifications are preferred but their V1 release scope remains Q-39. AED base and automatic USD conversion are confirmed; provider and policies remain Q-40. Orders/payment are not implied. No guaranteed receipt time or automatic stock promise is approved.

## 5. Follow-Up Detail Sessions
After the first business answers, resolve the affected details in focused groups:
1. **Catalog:** mandatory attributes by category, variant/source identity, media/document classifications, initial volume, product relationships, and publication/withdrawal rules. Q-09/10/32/35.
2. **Import:** sample authorized input, template/versioning, create/update/duplicate handling, validation severity, archive/image matching, partial failure, confirmation, and retry. Q-11.
3. **LUFLY contract:** API owner, authorized fields, authentication mechanism, publication conditions, paging/limits, caching permission, freshness, withdrawal, and outage presentation. Q-06/07/08. Exchange secrets through an approved secure channel, not chat or repository files.
4. **Content and inquiries:** approved copy/assets/rights, current contact details, recipients, mail failure handling, privacy/retention, abuse controls, and any approved uploads. Q-29/30/32.
5. **Security and launch:** staff identity/MFA/session policy, hosting evidence, static rendering/indexing/update strategy, representative workloads, quality/recovery budgets, backups, release checks, and support ownership. Q-25/26/27/28.

Do not make all later-platform questions prerequisites for V1. Resolve a question when its affected V1 capability needs it; separately record deferred or excluded future decisions.

## 6. Proposed Acceptance Evidence
The following summarizes the existing V1 acceptance direction, not executed tests or new service commitments:
- A visitor can discover an eligible LUFLY/DEANTE variant and read its verified published information and permitted files without exposing private records.
- An authorized editor can maintain the full approved DEANTE record and perform a validated import with attributable results; invalid operations do not silently publish or duplicate records.
- Neither the interface nor the API can modify LUFLY-owned master data. Source withdrawal/failure follows the approved contract without invented technical values.
- Public content remains distinct from private operational projects, and draft changes are not automatically exposed.
- An accepted inquiry is recorded with a reference; notification failure does not remove it. General/product-linked inquiries and attachments are included; their exact fields, validation, access, retention, and failure behavior follow Q-29/37.
- Staff permissions, audit records, English public journeys, both visual modes, responsive behavior, SEO, security, and operational/recovery controls have appropriate release evidence under approved conditions.
- Upgrades preserve the production database and persistent uploads; development data or resets are not an upgrade method.

## 7. Design and Implementation Gates
- Approved: direction 07 colors only. Prohibited: decorative square/tile/checker/blueprint-grid backgrounds in new designs. Page layout and full visual system remain unapproved.
- Current activity: detailed V1 agreement. Do not introduce a fixed page design or treat the explorer as a production template.
- Required before application implementation: completed and explicitly approved SRS baseline, resolved or explicitly dispositioned affected V1 decisions, and implementation authorization.
- Architecture, schema/API design, backlog, test planning, and deployment planning can be documented under `docs/` within the owner's authorized planning scope; no application schemas, migrations, infrastructure, or deployment scripts are generated merely by discussing the plan.
