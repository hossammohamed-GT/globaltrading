# Version 1 — Detail Agreement Worksheet

| Field | Value |
|---|---|
| Document | GT-PLAN-V1 |
| Status | Existing scope confirmed; detailed agreement in progress |
| Authority | Project owner |
| Requirements baseline | [SRS revision 0.5](../srs/README.md), still awaiting complete owner approval |
| Visual decision | [Direction 07 colors only approved](../design/approved-colors.md); no fixed page design approved |

## 1. Purpose
Agree the details needed to deliver the confirmed first release. This worksheet does not reopen the approved boundary or silently add future commercial/operational capabilities. Proposals remain pending until the owner answers; approving colors is not approval to implement application code.

## 2. Confirmed First-Release Boundary

| Area | Included capability | Boundary |
|---|---|---|
| Public website | English/LTR corporate content, sectors/solutions, LUFLY/DEANTE brand pages, approved public portfolio, technical library, and contact inquiries | Staff can administer approved public content. Portfolio publication is not internal project execution. |
| Product discovery | Authorized public catalog, categories/families, variant/SKU detail, source-provided or locally managed specifications, media, documents, and search | Publication is not stock availability; price/availability visibility remains pending. Technical comparison and saved product lists remain P2 under CAT-08/09. |
| LUFLY integration | Secured authorized API reads; source identity/mapping, publication eligibility, oversight, and agreed outage/freshness behavior | No direct database access, import of the reference dump, or writes to LUFLY master data. Cache permission and exact behavior require a contract. |
| Local DEANTE catalog | Complete local management of categories, families, variants/SKUs, specifications, dimensions, finishes/materials, media/documents, relationships, publication, quality/history, and validated bulk import | Required fields, duplicate/update policy, image matching, partial failure, and publication authority require detail agreement. |
| Unified administration | Staff access, website and brand/catalog management within ownership rules, public portfolio/library, inquiries, audit history, and integration oversight | No implied commercial back office, warehouse ledger, procurement execution, or delivery management. |
| Release quality | Responsive use, light/dark modes, applicable accessibility/security, SEO within static Angular hosting, operational visibility, and data-preserving deployment | Measurable objectives, hosting support, indexing/rendering strategy, recovery, and implementation acceptance evidence still require approval. |

## 3. Not Automatically Included
- Customer accounts/portal and customer transaction tracking: later customer capabilities, not a prerequisite for V1 public browsing or contact inquiries.
- Cart/checkout, transactional quote preparation/acceptance, orders, payment, refunds, invoices, and commercial approval workflows.
- Warehouse inventory, stock reservation/valuation, procurement, production, shipment, and delivery execution.
- Internal project specification matching, AI/OCR, submittal/approval workflows, or Vacuum configuration.
- Native mobile app, maintenance service, and integrations beyond the specifically approved launch contracts.

An inquiry about a product, if approved, must remain distinct from these transactional quotation features. A scope change must identify additional requirements and acceptance impact rather than being disguised as a button or form.

## 4. First Business Decisions to Agree

| Discussion ID | Question | Options for owner discussion | Existing references | Status |
|---|---|---|---|---|
| V1-D01 | What is the staff administration language? | English-only; English/Arabic; another explicitly defined scope. The public website is already English-only. | Q-34; NFR-LOC-01 | Pending owner answer |
| V1-D02 | What commercial information may public visitors see? | No prices/availability; prices only; prices plus an approved availability label; another explicit policy. Warehouse quantities are not implied. | Q-04/08; Q-13 if prices are displayed | Pending owner answer |
| V1-D03 | What inquiry journey is needed at launch? | General contact only; general contact plus a product/variant-linked inquiry; an explicitly scoped inquiry with attachments. Do not assume a cart, quote workflow, or account requirement. | WEB-04; Q-29/30; scope review if expanded | Pending owner answer |
| V1-D04 | Who may edit and publish? | A single authorized administrator initially; administrator plus editor with separate publishing authority; a named-role matrix to define. No staff access is granted by this worksheet. | Q-19/27; ADM requirements | Pending owner answer |

These are discussion options, not adopted defaults. Product-specific inquiry fields and attachments may require additional acceptance, security, privacy, and storage decisions before inclusion. The editor/publication question concerns V1 content governance, not later financial approval powers.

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
- An accepted inquiry is recorded with a reference; notification failure does not remove it. Any product linkage or upload follows the specifically approved inquiry scope.
- Staff permissions, audit records, English public journeys, both visual modes, responsive behavior, SEO, security, and operational/recovery controls have appropriate release evidence under approved conditions.
- Upgrades preserve the production database and persistent uploads; development data or resets are not an upgrade method.

## 7. Design and Implementation Gates
- Approved: direction 07 colors only. Prohibited: decorative square/tile/checker/blueprint-grid backgrounds in new designs. Page layout and full visual system remain unapproved.
- Current activity: detailed V1 agreement. Do not introduce a fixed page design or treat the explorer as a production template.
- Required before application implementation: completed and explicitly approved SRS baseline, resolved or explicitly dispositioned affected V1 decisions, and implementation authorization.
- Architecture, schema/API design, backlog, test planning, and deployment planning can be documented under `docs/` within the owner's authorized planning scope; no application schemas, migrations, infrastructure, or deployment scripts are generated merely by discussing the plan.
