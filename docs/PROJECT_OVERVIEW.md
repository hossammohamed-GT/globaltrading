# Global Trading UAE — Platform Overview

## 1. Executive Summary
Global Trading UAE is developing an integrated digital platform that connects its public corporate presence with its product catalog and, through subsequent releases, its commercial and operational activities. The platform will support the customer journey from product discovery and project requirements through technical review, quotation, confirmation, sourcing, production, shipment, receipt, and delivery.

The business model combines stocked products, factory supply, and external procurement. A customer request is therefore not necessarily an immediate checkout transaction. Availability, price, technical suitability, and delivery commitments may require company review before an order is confirmed.

## 2. Business Objectives
- Present a consistent, professional corporate identity and an accessible product and technical-information resource.
- Provide a unified catalog while preserving the correct ownership of each brand's data.
- Reduce repeated data entry and fragmented communication across company departments.
- Maintain traceable requirements, offers, approvals, stock movements, supply milestones, and deliveries.
- Give customers appropriate visibility of their transactions without exposing confidential operational or commercial information.
- Support additional brands, warehouses, products, users, and integrations without rebuilding the platform.

## 3. First Release
Version 1 shall deliver the visitor-facing website, the LUFLY catalog integration, the complete locally managed DEANTE catalog, and a unified administration platform for these capabilities.

### 3.1 Public Website
The website shall include company information, brand pages, product categories and families, variant-level product details, sectors and solutions, published project portfolios, a technical library, and contact inquiries. The public website shall be English-only with left-to-right layout. The interface shall support light and dark modes and be responsive across supported desktop, tablet, and mobile devices. Staff administration is also English-only/LTR. V1 includes all source-defined workflow systems except inventory under DEC-25: catalog/import, website/staff commercial requests, staff review/final offers/customer decisions, online payment/confirmation, project matching and technical documentation/approvals, production/procurement/source-quantity supply, international shipping/customs, order-related receipt/inspection/preparation/dispatch, partial delivery/POD, customer account/guest tracking, notifications/reporting, unified administration and Central Vacuum. Current prices/amounts are USD-only; public prices remain tax-exclusive. INV-01–10 are V2 and existing available warehouse stock is assumed absent. V1 execution quantities do not create inventory balances/reservations. EXT-01 remains separately contracted future integrations. Staff emails open authenticated authorized admin update pages; no GET mutation. Source-defined configurable milestones and per-line/source/quantity progress apply, with company-specific finance/technical/security parameters pending. The full SRS and implementation gate remain in force. Glass and expressive motion are design preferences subject to accessibility and measured performance; the visual specification remains pending.

### 3.2 LUFLY Integration
LUFLY remains the authority for its product master data. Global Trading shall read products authorized for public display through a secured API. The administration platform shall provide catalog visibility, integration status, data-quality oversight, and permitted local presentation controls without allowing changes to LUFLY-owned master data.

### 3.3 DEANTE Administration
Global Trading shall maintain DEANTE product information locally. Authorized staff shall manage brand and category information, product families, variants and SKUs, technical specifications, dimensions, materials, finishes, images, technical documents, product relationships, publication status, and data completeness. Administration shall support individual entry and validated bulk import.

### 3.4 Unified Administration
A single administration platform shall manage public content, portfolio projects, both brands within their ownership boundaries, the technical library, inquiries, staff access, audit history, catalog quality, and LUFLY integration oversight. “Administration of both brands” does not transfer ownership of LUFLY product data to Global Trading.

Commercial checkout, online payment, live warehouse operations, operational project management, procurement, shipment execution, and the complete customer portal are not automatically included in Version 1. Their allocation is controlled by the implementation roadmap.

## 4. Platform Capabilities

### 4.1 Corporate Website
The corporate website is the public entry point for customers, consultants, contractors, suppliers, and business partners. It presents company capabilities, represented brands, products, solutions, sectors, approved project references, and technical resources. Public portfolio content remains separate from confidential operational project records.

### 4.2 Multi-Brand Product Management
The catalog combines externally managed and locally managed brands. LUFLY is externally owned and read-only through its approved API. DEANTE is maintained in Global Trading. Future brands shall declare their data source and ownership rules.

Products may include names, descriptions, categories, images, specifications, dimensions, materials, finishes, drawings, certificates, manuals, and related accessories, alternatives, or spare parts. Product definitions remain separate from commercial pricing and inventory balances.

A product family groups related variants for browsing. Each actual finish or version has its own SKU. Requests, quotations, inventory, allocations, and deliveries identify the actual variant rather than only the family.

Publication, lifecycle, and availability are distinct. A published product is not necessarily stocked. Quality checks identify missing information, and attributable history records material changes. Bulk import uses a standard spreadsheet and image archive with validation and authorized confirmation before changes are applied.

### 4.3 Inventory and Warehousing
The inventory capability shall support multiple warehouses and flexible storage locations. It shall distinguish physical stock, reservations, restrictions, current availability, and expected incoming supply.

Each receipt, issue, transfer, reservation, release, adjustment, and return shall be recorded. Balances shall not be changed without an attributable inventory event. Goods in production or transit shall not be available for allocation merely because they are expected. Arrived goods shall remain subject to receipt, inspection, and acceptance.

Current warehouse organization may be introduced progressively through controlled opening balances. Applicable units, conversions, batches, barcode or QR identification, low-stock alerts, and aging reports shall follow approved operating policies.

### 4.4 Requests, Quotations, Orders, and Payment
Requests may originate from the website or be created by staff for an offline customer. A customer account shall not be necessary for the company to register a commercial transaction.

Staff shall review line-level quantities, stock eligibility, sourcing, lead times, prices, discounts, tax, shipping, other charges, and payment terms. An issued quotation shall identify its revision and validity. The customer may accept, reject, or request changes to that revision. Order confirmation shall follow the agreed commercial and payment conditions.

Quotation, proforma invoice, and final invoice are separate document types. Issued transactions shall retain snapshots of relevant product and commercial information so that later catalog changes do not rewrite historical agreements.

Payment shall use an approved provider or authorized recorded method. A browser return page alone shall not establish settlement. Financial events and execution handover shall be protected against duplicate effects.

### 4.5 Projects and Technical Documentation
A customer may submit specifications, quantity schedules, drawings, reference images, and product requirements instead of requesting known SKUs. Spreadsheet rows shall become individually reviewable requirements while preserving their source.

The platform shall present exact, similar, alternative, unresolved, or insufficient-information outcomes. A qualified reviewer shall make the final selection and record technical differences. The resulting Project Product Schedule shall link customer requirements to selected products and quantities.

Projects may contain multiple quotations, submittals, drawings, approvals, customer purchase orders, commercial orders, and shipments. Customer POs shall be compared with accepted commercial terms before confirmation. Supplier POs are distinct documents.

Standard Datasheets shall omit flow-performance content. Performance Datasheets shall use verified observations with applicable SKU, units, pressures, test conditions, and provenance. Customer-required performance shall not be represented as measured product performance.

### 4.6 Sourcing, Production, and Delivery
Confirmed order quantities may be allocated across company stock, LUFLY factories, DEANTE factories, and external suppliers. A single line may use several sources.

Customer demand, additional stock quantity, and total procurement quantity shall remain separate. For example, a requirement for ten units may use four warehouse units and six factory units; a further two factory units ordered for future stock do not increase the customer's demand.

Source-specific workflows shall track production, quality checks, supplier preparation, export documents, transport, port arrival, customs, local transport, warehouse receipt, picking, packing, dispatch, and delivery as applicable. Each milestone shall retain responsibility, expected and actual dates, status, notes, evidence, and delay reasons.

Workflow-template changes shall not rewrite work already in progress. Partial delivery requires the applicable authorization and shall retain delivered and outstanding quantities. Dispatch is not equivalent to confirmed delivery.

### 4.7 Customer Portal
The customer portal shall consolidate authorized requests, quotations, orders, projects, payments, documents, decisions, and updates. Customers shall not obtain access to another customer's records.

Where approved, customers without accounts may use limited, expiring, revocable links. Access and decision authority shall be defined separately; possession of a viewing link shall not automatically confer authority to accept commercial terms.

### 4.8 Technical Library
The technical library shall contain product data sheets, catalogs, drawings, manuals, certificates, and specifications. Files shall be associated with applicable products, variants, brands, types, languages, and access classifications.

New versions shall be distinguishable from earlier versions. Updating the library shall not silently replace documents already included in an issued or approved project package.

### 4.9 Internal Administration
Administration shall provide role-based workspaces for each enabled business capability. Sensitive actions, including exceptional discounts, confirmed-order cancellation, inventory adjustment, and payment correction, shall require appropriate authority and, where applicable, separate approval.

Audit records shall identify material actions and their actors, targets, timestamps, and relevant reasons without storing secrets or sensitive card information.

### 4.10 Central Vacuum Experience
The interactive experience shall explain the central unit, piping, inlet points, hoses, fittings, and other approved components through a three-dimensional model and accessible supporting information.

Users may prepare preliminary rooms, inlet locations, and routes. Recommendations and estimated bills of materials shall be based on verified compatibility and approved rules. Outputs require technical review and shall not be presented as automatically certified installation designs.

### 4.11 Notifications, Reporting, and Integrations
Relevant business events shall notify authorized staff and customers. Operational reports shall cover the enabled areas, including requests, inventory, project approvals, delays, and delivered or outstanding quantities.

Future CRM, ERP, accounting, analytics, or other integrations require separately approved contracts. Their mention does not include all such systems in the initial release. Maintenance scheduling and a native mobile application are not included solely because they appear in historical company material.

## 5. End-to-End Business Journey
1. The customer discovers the company, brands, products, solutions, and technical resources.
2. The customer sends an inquiry, selected product requirements, or project documentation.
3. Company staff review requirements, source information, technical suitability, and availability.
4. Staff prepare the applicable commercial offer and technical documentation.
5. Authorized parties approve the relevant revisions and satisfy confirmation conditions.
6. Staff allocate stock and plan factory or supplier quantities.
7. Production, procurement, shipping, and customs milestones are tracked.
8. Goods are received, inspected, and accepted before eligible stock becomes available.
9. Products are prepared, issued, and delivered in approved quantities and stages.
10. Delivery evidence and outstanding obligations are reconciled before closure.

## 6. Technical and Operational Constraints
- Backend: Laravel. Frontend: Angular. Production database: MySQL.
- Public website: `https://globaltradinguae.com`.
- Backend API: `https://api.globaltradinguae.com`.
- Production does not provide a Node.js runtime. Frontend production output shall be built outside production and served without a Node runtime dependency.
- Development, staging, and production shall use separate configuration, credentials, and databases.
- Application releases shall be separated from persistent database records, uploaded files, and environment secrets.
- Upgrades shall apply reviewed database changes to the existing database rather than replace it with a newly imported database.
- Backups, restoration procedures, migration compatibility, deployment checks, monitoring, and failure recovery shall be defined for each release.
- Domain responsibilities and integration boundaries shall support SOLID principles without introducing unnecessary distributed services.

## 7. Delivery Roadmap
| Stage | Scope |
|---|---|
| V1 — Public Platform and Catalog Administration | Public website; LUFLY integration and oversight; complete DEANTE catalog administration; unified content, brand, document, inquiry, and staff administration |
| P2 — Commercial Platform | Advanced comparison and saved lists; pricing and availability workflows; requests, quotation revisions, orders, payment, and commercial documents |
| P3 — Customer Portal | Customer workspaces, transaction visibility, document review, decisions, and notifications |
| P4 — Central Vacuum | Interactive exploration, preliminary configuration, verified recommendations, and estimated BOM |
| P5 — Integrations and Automation | Separately approved external integrations and expanded automation |
| OPS — Operational Capabilities | Inventory, internal project operations, procurement, production, and delivery; release allocation to be confirmed based on dependencies and priorities |

## 8. Governance
The SRS defines behavior, boundaries, controls, and acceptance criteria. Outstanding business parameters shall be resolved through the decision register. Implementation shall begin only after the owner approves the applicable requirements baseline. Later changes shall identify their effect on scope, data, security, operations, and acceptance testing.
