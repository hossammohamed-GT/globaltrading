# V1 Reference Scope Reconciliation

| Field | Value |
|---|---|
| Record | GT-PLAN-V1-EXT-03 |
| Authority | Latest explicit project-owner scope correction |
| Status | Release scope confirmed; detailed policies and complete SRS approval pending |
| Precedence | Supersedes earlier inquiry-only, quotation-only, minimal-portal-only and manual-communication-only V1 release limits |

## 1. Owner Correction
All functional systems described in the original workflow reference files are included in V1, **except the inventory/warehouse stock-management module**. The current release assumes **no existing available warehouse stock**. Online payment after staff review is explicitly included. Staff notification emails open the relevant administration update page, requiring authentication and server-side permission checks; opening the link does not change a stage.

This is an explicit release-scope expansion, not an inference from a diagram. It does not approve unselected payment providers, financial/engineering policies, illustrative quantities/dates/percentages, final interface layouts, artwork, or implementation. Existing USD-only pricing, tax-exclusive public display, English/LTR, light/dark, palette-only approval, read-only LUFLY integration, local DEANTE ownership, data-preserving deployment, and full-SRS-before-code constraints remain effective.

## 2. Sources Rechecked
- **VIS** — `Global_Trading_Key_Systems_Visual_Reference.pdf`, all 10 pages through its extracted text. Relevant detail: commercial flow p.5; project/document stages p.6; quantity/source allocation, configurable milestones and delivery pp.7–8; Central Vacuum p.9; system boundaries p.10.
- **IMG** — `SRS.pdf`, rendered original diagrams rechecked visually on pp.4 and 11–14. Earlier document reconciliation indexes the full 14-page pack. Page 4 shows request/review/offer/customer approval/online payment; p.11 gives seven delivery process groups; p.12 gives quantity splits and detailed production/procurement/shipping examples; p.13 shows per-product tracking, partial delivery, notifications and documents; p.14 covers Central Vacuum configuration.
- The original earlier long chat message is not available verbatim in the current retained conversation. No new detail is attributed to unseen wording. Existing reviewed requirements remain traceable to their recorded sources; no repeat explanation of source-defined stages or split quantities is requested.
- The source PDFs are available locally in the reference cache; no cloud access, database import or new source download was needed. Original files are not modified or duplicated into deliverables.

## 3. Corrected V1 Systems and Requirement Coverage
| System | V1 scope | Source / requirements |
|---|---|---|
| Public website and catalogs | Public/company/project-portfolio content, product families and exact SKU variants, relationships, search, comparison, saved requirement lists, validated DEANTE import, read-only authorized LUFLY catalog | VIS pp.2–3; WEB; CAT; IMP; INT |
| Commercial order management | Website and staff-entered requests, SKU/quantity selection, staff review before final offer/payment, pricing/discount/tax/shipping rules, quotation/PDF/proforma/final invoice distinctions, customer decisions, online payment, condition-based confirmation and controlled amendments | VIS p.5; IMG pp.3–5; ORD; PAY |
| Project and technical documentation | Client Excel/PDF inputs, requirement rows, human-reviewed matches/deviations and product schedule, quotations, Technical Submittals, standard/verified-performance datasheets, drawings/revisions, product/document decisions, customer PO validation and commercial handoff | VIS p.6; IMG pp.6–10; PRJ; DOC |
| Supply and delivery | Source/quantity planning, production/procurement records, versioned configurable milestones, international shipping/customs/transport, arrival/inspection records, preparation/packing/dispatch, authorized partial delivery and POD | VIS pp.7–8; IMG pp.11–13; FUL; stock-ledger effects deferred |
| Customer access | Authorized commercial/project/payment/document/progress visibility, decisions by permitted parties, customer accounts/notifications and scoped guest access under approved security | VIS pp.5–8; IMG pp.4/13; CUS; NOT |
| Administration and reporting | Role-based access/approval thresholds, audit history, dashboards, execution reminders, delivery/progress reporting and notification reliability | VIS pp.5–8; IMG pp.11–13; ADM; REP; NOT |
| Central Vacuum experience | Interactive 3D system/component exploration, room/inlet/route configuration, technically reviewed recommendations and preliminary estimated BOM/download/share | VIS p.9; IMG p.14; VAC |

Existing non-inventory functional requirements are allocated to V1 (75). INV-01–10 are explicitly V2 (10). EXT-01 remains P5 (1): no named CRM/ERP/accounting provider contract is supplied by these references. A corporate profile's mention of maintenance or a native app does not commission those separate products. Their prior exclusion is not reversed by this workflow-package correction.

## 4. Inventory Exception and Zero-Stock Assumption
- No V1 warehouse master hierarchy, bins/racks, stock ledger, opening balances, stocktake, adjustment, reservation/release, transfers, stock aging/valuation or barcode inventory operations. These remain V2 under INV-01–10.
- Current sourcing plans must not allocate existing warehouse stock: treat opening available stock as zero. Catalog publication and factory manufacturing capability do not imply warehouse availability. This is a release planning assumption, not a destructive database reset or fabricated posted inventory event.
- Manufacture, supplier procurement, source/quantity splits, shipping, customs, arrival/inspection, preparation, dispatch and delivery records remain V1. Recording arrival/inspection does **not** post an inventory receipt, create an available balance or activate reservations.
- Track customer-required versus any separately approved extra supply quantities without turning extra quantities into V1 saleable stock. The future inventory handoff/registration remains V2. No extra purchase occurs automatically.
- Track received/inspected/allocated-for-this-order/dispatched/delivered/remaining quantities as execution records; do not mislabel them as a reusable warehouse balance. An arrived item for an order can progress toward delivery without offering it as stock to unrelated customers.
- Source diagrams showing stock allocation, stock posting or balance figures are conditional future inventory branches, not V1 behavior. Factory/supplier/transport status is manually updated by authorized staff unless a separate integration is explicitly approved.

## 5. Granularity Already Defined in the References
VIS p.7 explicitly permits a product line's quantity to split across sources. IMG p.12 illustrates one SKU split across sources; p.13 illustrates product-level status and partial dispatch/delivery. Therefore V1 progress is **per product line and applicable source/quantity allocation**, not one mandatory stage for the entire order. Track shipments/delivered/remaining quantities without double-counting. Provide an overall order summary without hiding blocked or outstanding lines.

The current zero-stock assumption disables the illustrated existing-stock split. A line may still split across applicable factories/suppliers or supply/shipment quantities. Source example numbers and dates are not business defaults. No percentage formula is established by the reference screenshots.

## 6. Source-Defined Stages
### 6.1 Seven Delivery Process Groups — IMG p.11
1. Order intake and validation.
2. Supply planning and source/quantity allocation.
3. Production / procurement.
4. Shipping and international transit.
5. Receiving and inspection — execution record only; inventory posting deferred.
6. Order preparation and dispatch.
7. Delivery and confirmation, including permitted partial deliveries.

The commercial request/offer/acceptance/payment process precedes confirmed execution; do not confuse those states with production or delivery.

### 6.2 Configurable Detailed Templates — VIS p.7; IMG pp.12–13
- **Factory:** production requested/order sent → production started → in production → production completed → quality inspection → ready for shipping.
- **External supplier:** supplier PO created → supplier confirmation → preparation/packing → ready for shipping.
- **International shipping:** export documents → port departure → in transit by sea → port arrival → customs clearance → local transport/to warehouse → receipt. The page-12 visual groups the last journey as “To Warehouse”; the written reference distinguishes local transport and receipt.
- **Preparation/delivery:** record eligible order quantities for preparation → pick/pack for the specific order → delivery documents → shipment preparation → dispatch → partial/final delivery and recipient/POD confirmation. The stock check/reservation step shown for existing stock is disabled in V1, not silently simulated.

Templates vary by factory/supplier/route, preserve their applied version, and allow authorized per-order changes without rewriting unrelated orders. Milestones record owner, status, expected/actual dates, notes, attachments and delay reason. Customer-visible information is controlled separately from internal data.

## 7. Illustration Recommendation — Seven Reusable Main Scenes
Replace the earlier arbitrary six-stage proposal with **seven reusable main delivery scenes**, one per process group in section 6.1. Reuse across orders/products and show detailed milestones as text plus accessible icons. This is a design recommendation derived from the seven source groups, **not an owner-approved asset count or a claim that the PDFs mandate seven separate artworks**.

The six factory steps, four supplier steps and shipping substeps are configurable status detail, not a reason to flatten the workflow to seven states or commission a separate full illustration for every status. No artwork is generated yet; there is no fixed page design. Decorative background grids/squares remain prohibited.

## 8. Remaining Parameters, Not Repeated Scope Questions
- Payment provider/merchant configuration, deposit/credit/tax/refund/charge/rounding and confirmation policy; online payment inclusion is settled.
- Staff roles/approval thresholds and customer decision/ownership/guest verification rules; authenticated admin-page email update method is settled.
- Company validation of template names/owners/visibility/route variations, legal drawing terminology, verified performance data and Central Vacuum compatibility/routing rules. Reference stage structure and per-allocation progress need not be re-explained by the owner.
- Hosting/service/recovery budgets, LUFLY API contract, authorized content, upload security/retention and test evidence.

The complete SRS remains for explicit owner approval. No application implementation or pull-request merge is authorized.
