# Reference Reconciliation

## 1. Coverage and Authority
| Source | Relevant content | Qualification |
|---|---|---|
| OWN | Owner's platform description and subsequent instructions | Current scope decisions take precedence over historical examples |
| VIS | Product, inventory, order, project, delivery, and Vacuum concepts | Identifies the concepts as subject to business validation; examples are illustrative |
| IMG | Illustrated workflows across 14 pages | Process models support requirements interpretation but do not establish commercial or engineering policies |
| PROF | Company positioning, sectors, solutions, and project references | Historical corporate content requires currency and publication-rights approval |
| DB | LUFLY schema definitions, fields, indexes, and relationships | Structural evidence only; does not establish API behavior or publication filters |
| LOGO | Supplied Global Trading logo | Final brand specifications and usage rights require approval |

## 2. Illustrated Reference Index
| IMG page | Subject |
|---|---|
| 1 | Warehousing and inventory |
| 2 | Brands, families, and product variants |
| 3 | Order-management overview |
| 4 | Website request flow |
| 5 | Administrative order flow |
| 6 | Project workflow overview |
| 7 | Specifications and product matching |
| 8 | Quotation management |
| 9 | Technical Submittal and datasheets |
| 10 | Drawings, revisions, approval, and customer PO |
| 11 | Delivery lifecycle overview |
| 12 | Allocation, production, procurement, and international shipping |
| 13 | Receiving, preparation, delivery, and tracking |
| 14 | Central Vacuum experience |

## 3. Source-System Structural Findings
The LUFLY reference contains 50 table definitions and 46 foreign-key declarations. Relevant structures separate product definitions, variants, translations, media, documents, dimensions, specifications, relationships, and SEO information.

`product_variants` links to a source product and defines a unique `sku` within that source table. This does not establish the required cross-brand uniqueness rule for Global Trading. Source product-to-family semantics and stable external identities require an approved mapping.

Several technical structures allow optional variant-level applicability. The API contract must define product-level defaults and variant overrides. Source media paths must not be assumed to be publicly accessible URLs.

The source variant includes price and stock-status fields. These fields do not establish Global Trading's commercial price authority or warehouse quantity. Likewise, source status and deletion fields do not independently define the authorized published-product filter.

No requirement authorizes transfer of source user accounts, passwords, customer records, or unrelated operational logs to Global Trading.

## 4. Reconciliation Register
| ID | Reference difference | Specification disposition | Decision reference |
|---|---|---|---|
| C-01 | IMG p.2 refers to real-time synchronization without a measurable service definition | Use an explicitly approved freshness, caching, and outage contract rather than an implied real-time commitment | Q-06/07 |
| C-02 | IMG p.1 refers to updating quantities | Require attributable ledger events; prohibit unrecorded balance replacement | Q-18/19 |
| C-03 | IMG p.4 shows payment before confirmation; p.5 abbreviates acceptance/payment | Both channels shall satisfy approved confirmation conditions | Q-14 |
| C-04 | IMG p.9 allows performance input from a customer file | Distinguish requested performance from verified product observations | Q-24 |
| C-05 | IMG pp.6/10 use drawing and approval abbreviations not yet confirmed | Use company-approved engineering terminology | Q-23 |
| C-06 | IMG pp.7/8/11/13 contain illustrative matching percentages, financial figures, progress, and KPIs | Do not adopt these as thresholds, formulas, or performance commitments | Q-13/14/22/28 |
| C-07 | IMG p.5 includes possible direct delivery; the principal description uses warehouse receipt | Direct delivery requires an explicit workflow without fictitious warehouse receipt | Q-20 |
| C-08 | PROF p.11 describes CRM, maintenance, and an application | These do not expand the authorized platform scope automatically | Q-31 |
| C-09 | PROF p.31 contains historical contact and domain details | Use the owner-confirmed production hosts; obtain current publication details | Q-32 |
| C-10 | Logo and process illustrations use different visual treatments | Require a separate approved brand and interface standard | Q-32 |
| C-11 | Source SKU uniqueness is defined within LUFLY, while Global Trading is multi-brand | Define stable source identity and cross-brand code handling | Q-09 |
| C-12 | Earlier scope allocation left V1 boundaries open | Superseded by explicit DEC-25: all original workflow-package functions enter V1 except inventory (V2); online payment included; assume no existing available warehouse stock | DEC-25; Q-05 |

Unresolved items shall be approved by the appropriate business or technical authority and propagated to affected requirements and acceptance criteria.

## Current Release Reconciliation
The owner explicitly includes all original workflow-package functions in V1 except inventory. See [source-by-source stage/quantity and release reconciliation](../planning/v1-reference-scope-reconciliation.md). VIS pp.7–8 and IMG pp.11–13 establish configurable source workflows and per-line/source/quantity tracking; the zero-opening-stock exception disables stock allocation/posting, not production/shipping/delivery records. Authenticated admin-page update links are confirmed; online payment follows staff review/offer/customer decision under approved financial terms. The earlier long chat message is not available verbatim in the current retained context and is not newly quoted. No company-policy values are inferred from examples.
