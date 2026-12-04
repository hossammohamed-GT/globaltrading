# Decision Register

## 1. Purpose and Status
This register controls unresolved business parameters and service conditions. A decision shall record its authority, outcome, and affected requirements. A pending value shall not be replaced by an implementation assumption.

## 2. Resolved Scope Decisions
| ID | Subject | Disposition |
|---|---|---|
| Q-01 | Reference location | Reference documents are available in `DOCS/` on the repository's `main` branch. |
| Q-02 | First-release scope | Confirmed: public visitor website, secured LUFLY integration, complete DEANTE catalog administration, and unified administration of these capabilities. Transactional quotation, payment, inventory, project operations, procurement, and delivery are not included automatically. |
| Q-03 | Public website language | Confirmed by the owner: English-only, left-to-right. No public language switcher or translation journey is required. Missing English source content requires an approved publication disposition, not assumed automatic translation. WEB-05; NFR-LOC-01. Staff administration is also confirmed English-only under Q-34. |
| DEC-12 | Visual modes and expression | Confirmed by the owner: study and support light and dark modes. Glass and expressive animation are preferred with performance protected. Direction 07 light/dark colors are approved under DEC-13. Theme behavior, detailed visual rules, and technical budgets remain subject to approval. |
| DEC-13 | Palette-only approval and visual boundaries | Owner-approved: direction 07 Atelier Signature colors in light/dark only. Typography, component form, motion implementation, and page composition are not approved. Decorative square/tiled/blueprint-grid backgrounds are prohibited. No fixed page design is approved; V1 details are the current discussion priority. |
| Q-04 | Public commercial visibility | Owner confirms public prices. Earlier availability-label preference is qualified by DEC-18: V1 uses inquiry and staff confirmation because no reliable Global stock source exists; no live/confirmed in-stock badge is authorized. Price authority and detailed currency/tax rules remain pending under Q-08/13. No warehouse quantities or inventory module are included in V1. |
| Q-34 | Staff administration language | Confirmed by the owner: English-only and left-to-right, matching the public website language. |
| DEC-14 | V1 inquiry journey | Owner selected inquiries with attachments, including general and product/variant-linked inquiry entry. File types, size/count limits, privacy, access, retention, and security rules require Q-29/37 resolution. This is not a cart or customer-account requirement. Formal quotation generation is subsequently included explicitly by DEC-19. |
| DEC-15 | V1 staff permissions approach | Owner selected detailed role definition. Actual role names, action permissions, publication authority, and assignments remain pending under Q-19/27; no predefined role set or single administrator assumption is approved. The owner requested a proposed permission matrix for review; the proposal does not grant permissions. |
| DEC-16 | V1 currency and tax display | Owner confirms AED and USD, converted from a base price, with public prices excluding tax. AED base currency and automatic rate-service conversion to USD are confirmed under DEC-20; provider/update/rounding, missing or stale rates, and applicable tax disclosures remain pending under Q-13/40. No tax rate or checkout is approved. |
| DEC-17 | Meaning of public availability | Owner means physically in stock and therefore expected to be received soon, not simply available for factory sourcing. Stock means Global Trading warehouse stock, not factory manufacturing capability. No reliable stock source exists for V1; DEC-18 governs inquiry-based confirmation. Exact locations, authoritative updates, reservations/eligibility, and dispatch-versus-delivery wording require Q-36 resolution for later stock publication. No numeric delivery promise, warehouse quantities, or inventory-execution module is approved by this clarification. |
| DEC-18 | V1 stock confirmation and V2 inventory | Owner confirms no reliable stock source currently exists. V1 shall use visitor inquiry and staff review/response rather than automated stock assertions. Inventory is allocated to V2; this does not allocate all other operational capabilities to V2. Formal quotation generation is subsequently selected under DEC-19; its detailed rules remain Q-38. |
| DEC-19 | V1 formal quotations and guest review | Owner explicitly includes in-platform formal quotation generation and email delivery of a link to permitted complete quotation details on the platform, accessible without login. No order/payment or binding customer-decision workflow is implied. Account notifications are a preferred addition awaiting explicit scope under Q-39. |
| DEC-20 | Base currency and rate approach | AED is the base pricing currency; USD is converted using an automatic exchange-rate service. Provider, fees, update/fallback/rounding policy and rate snapshots require Q-13/40 agreement. |
| DEC-11 | Formal documentation language | Confirmed: English throughout the SRS, Markdown publication, HTML publication, and diagram annotations. |

## 3. Pending Decisions
| ID | Decision required | Affected scope |
|---|---|---|
| Q-05 | Inventory is allocated to V2 by DEC-18. Define its detailed delivery boundary and prerequisites; allocate internal operational projects, production/procurement, and delivery separately without assuming they are all V2. | OPS roadmap; V1 boundary remains confirmed |
| Q-06 | Approve the LUFLY API owner, availability, contract, authentication, authorized fields, publication rules, pagination, and service limits. | V1; INT-01/04 |
| Q-07 | Approve caching permission, freshness interval, withdrawal handling, outage behavior, and historical reference retention for LUFLY. | V1; INT-02/03 |
| Q-08 | Confirm ownership of local LUFLY-related commercial prices and permitted Global presentation fields. | V1 source boundary and later commercial operation |
| Q-09 | Define SKU uniqueness across brands, stable source identity, code changes/reuse, and family-to-variant mapping. | V1 catalog and all downstream references |
| Q-10 | Confirm initial and expected catalog volumes, images, file sizes, import row counts, and import frequency. | V1 performance, storage, and bulk import |
| Q-11 | Approve import creation/update policy, duplicate handling, validation severity, partial failure, retry behavior, and image replacement. | V1 DEANTE administration; IMP-01–03 |
| Q-12 | Define individual versus organization customers, company members and branches, delegated authority, guest lists, and claiming pre-account transactions. | Subsequent customer/commercial capabilities |
| Q-13 | V1 AED/USD, conversion from a base price, and tax-exclusive display are confirmed under DEC-16. AED base and automatic USD conversion are confirmed. Specify rate-service/update/rounding and stale/missing-rate rules, applicable public/quotation tax treatment, quote charges/discount rules, and markets. Later discount order and customer price agreements remain separate commercial questions. | Commercial release and any V1 public price display |
| Q-14 | Approve quotation validity, revision eligibility, acceptance evidence, confirmation conditions, deposit schedules, and credit arrangements. | P2 commercial operations |
| Q-15 | Select payment provider and define refund, dispute, event verification, and reconciliation responsibilities. | P2 payment |
| Q-16 | Define amendment, cancellation, return, and replacement rights after acceptance, procurement, production, or dispatch. | Commercial and operational capabilities |
| Q-17 | Confirm invoice authority, numbering, tax requirements, credit notes, and the relationship to any existing accounting system. | Commercial documents |
| Q-18 | Define reservation start/expiry/release, shortage rules, units, conversions, batches, restrictions, count cut-offs, and opening balances. | Inventory and sourcing |
| Q-19 | Approve staff roles, publication authority, approval thresholds, separation of duties, exceptional discounts, extra supply, adjustments, and partial-delivery authority. | V1 staff/publication controls; later business approvals |
| Q-20 | Approve real factory/supplier/transport workflows, direct-to-customer delivery policy, rejection handling, and required proof of delivery. | Supply and delivery |
| Q-21 | Define customer-visible source, milestone, shipping, date, pricing, and document information versus confidential internal information. | Customer tracking and portal |
| Q-22 | Confirm matching scope, use of rules or AI, supported input formats, OCR requirements, evidence, and technical-review responsibilities. | Operational projects |
| Q-23 | Approve quotation, datasheet, submittal, drawing, and PO examples and the company's drawing and approval terminology. | Technical and commercial documents |
| Q-24 | Approve performance evidence, verification responsibilities, compatible Vacuum products, recommendation rules, routing limits, and BOM precision. | Performance documentation and P4 |
| Q-25 | Verify PHP/MySQL versions, extensions, document roots, CLI, dependency delivery, scheduling, background processing, storage, resource limits, and deployment access. | V1 hosting and release readiness |
| Q-26 | Approve public indexing, static rendering, URL conventions, rebuild triggers, content freshness, removal, and redirect behavior without production Node.js. | V1 SEO and catalog publication |
| Q-27 | Approve staff authentication, MFA, session controls, guest-link lifetime/revocation, and additional verification for sensitive actions. | V1 staff security; later guest access |
| Q-28 | Approve representative workload, performance and availability objectives, recovery objectives, monitoring, and incident ownership. | V1 quality and operations |
| Q-29 | Approve personal-data collection, retention, deletion, storage jurisdiction, document protection, and relevant legal obligations. | All releases |
| Q-30 | Select email service and define recipients, message volumes, delivery monitoring, and any mandatory launch integrations beyond LUFLY. | V1 inquiries and notifications |
| Q-31 | Determine whether maintenance or a native mobile application has any separately authorized future scope. | Excluded unless approved; no V1 dependency |
| Q-32 | Approve current contact details, company identity and logo usage, typography, portfolio references, certificates, and publication rights. Direction 07 interface colors are resolved under DEC-13; a complete visual standard is not approved. | V1 content and design |
| Q-33 | Define inventory aging and valuation methods and whether financial valuation reports are required. | Inventory reporting; no method inferred from references |
| Q-35 | Approve display conventions for units, date formats, and time zones; resolve currency and commercial formatting under Q-13 where applicable. | V1 technical/public/admin displays; NFR-LOC-01 |
| Q-36 | Availability means Global Trading physical warehouse stock. V1 inquiry/staff confirmation and V2 inventory placement are resolved under DEC-18. Before stock publication, define locations, per-brand authoritative source, eligible quantities/reservations, freshness, stale/zero handling, overrides, and delivery wording. V1 must not infer stock from LUFLY source stock, manufacture-to-order capability, or product publication. Per-brand price authority remains Q-08/13. | V1 public prices/availability; CAT-04; INT-01–04 |
| Q-37 | Approve inquiry fields and product/variant linkage, permitted file types, per-file/total size and count limits, upload validation/scanning, private access/delivery, retention, and handling of rejected attachments. | V1 inquiries with attachments; WEB-04; Q-29/30 |
| Q-38 | Formal quotation generation and email links to guest-accessible platform details are confirmed by DEC-19. Define request item/quantity fields, quotation mandatory fields/PDF, issue/review/approval/revision/validity rules, retained history, and whether the customer can only view or also request changes/accept/reject. | V1 quotation extension; WEB-04; ORD-03/04/05/06/10; CUS-03; NOT-01/02 |
| Q-39 | Decide whether V1 includes customer registration/login and in-platform notifications (owner preference), or defers them; define account ownership, verification, secure guest-request linking, and authorized notification scope. | Proposed account addition; no full portal allocation implied |
| Q-40 | Select and approve the automatic AED-to-USD FX provider, commercial usage/cost, refresh interval, rounding, stale/unavailable fallback, overrides if any, and issued-quotation rate snapshots. | V1 public prices and formal quotations; Q-13 |

## 4. Approval Dependencies
| Release or function | Principal decision dependencies |
|---|---|
| V1 website, catalogs, and unified administration | Q-06/07/08/09/10/11/13/19/25/26/27/28/29/30/32/35/37/38/39/40; Q-36 before any confirmed stock publication |
| Commercial operations | Q-12/13/14/15/16/17/19/27 |
| Inventory and fulfillment | Q-05/18/19/20/21/25/28/33 |
| Project and technical operations | Q-12/19/22/23/24 |

A dependent capability shall have an approved decision, an explicitly accepted constraint, or an approved exclusion before implementation acceptance. Release placement is not reopened by an unresolved detail within an already confirmed V1 area.
