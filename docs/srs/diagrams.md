# System and Process Models

The following models define system boundaries, information ownership, business transitions, and cross-domain controls. Release allocations are governed by the scope baseline. Illustrative quantities do not establish commercial or engineering policy.

## D-01 — Platform Context

![D-01: Platform Context](diagrams/01-platform-context.svg)

The platform provides a common interface for customers and authorized staff. LUFLY is an external read-only source. Business records and persistent files remain under the applicable Global Trading ownership and access controls. Online payment services are included in V1; provider/financial controls require approval.

[Model](diagrams/01-platform-context.svg) · [Model source](diagrams/01-platform-context.mmd)

## D-02 — Customer-to-Delivery Journey

![D-02: Customer-to-Delivery Journey](diagrams/02-customer-to-delivery.svg)

The complete business journey connects discovery, requirement review, commercial and technical approval, confirmation, supply, accepted receipt, dispatch, and delivery evidence. DEC-25 includes the complete reference journey in V1 except inventory ledger/reservation/stock effects. Existing warehouse availability is assumed absent; receipt/inspection and delivery records remain V1 execution evidence.

[Model](diagrams/02-customer-to-delivery.svg) · [Model source](diagrams/02-customer-to-delivery.mmd)

## D-03 — Product Data Ownership

![D-03: Product Data Ownership](diagrams/03-product-ownership.svg)

LUFLY master data remains externally owned and read-only. DEANTE is administered locally. Families support browsing; actual variants identify commercial and inventory units. Prices and warehouse quantities are separate information domains. The catalog and both brand-administration boundaries are included in V1.

[Model](diagrams/03-product-ownership.svg) · [Model source](diagrams/03-product-ownership.mmd)

## D-04 — Commercial Confirmation Gates

![D-04: Commercial Confirmation Gates](diagrams/04-commercial-state-gates.svg)

The commercial process requires review, a revision-specific customer decision, and satisfaction of approved payment or credit conditions before confirmation and execution handover. Alternative decisions retain their history. This capability is allocated to the commercial stage.

[Model](diagrams/04-commercial-state-gates.svg) · [Model source](diagrams/04-commercial-state-gates.mmd)

## D-05 — Project Review and Revision

![D-05: Project Review and Revision](diagrams/05-project-revision-workflow.svg)

Original requirements remain traceable through candidate review, the product schedule, commercial and technical documents, client decisions, and customer PO validation. Revision requests do not rewrite prior issues. Applicable steps may be optional or parallel under the approved project process.

[Model](diagrams/05-project-revision-workflow.svg) · [Model source](diagrams/05-project-revision-workflow.mmd)

## D-06 — Mixed-Source Allocation

![D-06: Mixed-Source Allocation](diagrams/06-mixed-supply-allocation.svg)

This inventory-inclusive example contains a V2-only branch: the four warehouse units/reservation are disabled in V1 because existing available stock is assumed absent. V1 can split customer demand across factory/supplier/source quantities and track extra supply separately, without posting it into stock. Example quantities are illustrative. Inventory availability requires the future V2 module, not just the V1 arrival event.

[Model](diagrams/06-mixed-supply-allocation.svg) · [Model source](diagrams/06-mixed-supply-allocation.mmd)

## D-07 — Inventory Eligibility

![D-07: Inventory Eligibility](diagrams/07-inventory-eligibility.svg)

Expected or arrived quantity is not automatically eligible stock. Inspection separates accepted, restricted, and rejected quantities. Reservation changes allocation eligibility without recording physical departure; dispatch records the applicable physical issue once.

[Model](diagrams/07-inventory-eligibility.svg) · [Model source](diagrams/07-inventory-eligibility.mmd)

## D-08 — Payment Verification

![D-08: Payment Verification](diagrams/08-payment-verification-flow.svg)

A provider result must be verified against the attempt reference, amount, and currency. Repeated events must not repeat settlement or execution handover. A browser return is a display event, not proof of payment.

[Model](diagrams/08-payment-verification-flow.svg) · [Model source](diagrams/08-payment-verification-flow.mmd)

## D-09 — Customer Access Boundaries

![D-09: Customer Access Boundaries](diagrams/09-customer-access-boundaries.svg)

Authentication or a valid limited token is followed by action-level and record-level authorization. Expiry, revocation, and scope apply to documents and decisions. A viewing link does not authorize unrelated transactions or state changes.

[Model](diagrams/09-customer-access-boundaries.svg) · [Model source](diagrams/09-customer-access-boundaries.mmd)

## D-10 — Conceptual Information Relationships

![D-10: Conceptual Information Relationships](diagrams/10-conceptual-relationships.svg)

Brands, families, variants, customer projects, quotation revisions, order lines, allocations, document versions, and quantity events retain explicit relationships. One line may have several allocations and deliveries. This model defines business associations rather than a physical storage schema.

[Model](diagrams/10-conceptual-relationships.svg) · [Model source](diagrams/10-conceptual-relationships.mmd)

## D-11 — Production Hosting Boundary

![D-11: Production Hosting Boundary](diagrams/11-production-without-node.svg)

Angular is built outside production and deployed as static output to the public host. Authorized browser requests use the Laravel API. MySQL and protected files are not directly accessible to visitors. Approved command, scheduling, and background-task mechanisms support operations.

[Model](diagrams/11-production-without-node.svg) · [Model source](diagrams/11-production-without-node.mmd)

## D-12 — Release and Data Preservation

![D-12: Release and Data Preservation](diagrams/12-safe-release-lifecycle.svg)

A release proceeds through build, staged upgrade verification, recovery preparation, activation, and health checks. Database records, uploads, and secrets persist independently of code releases. Code rollback requires schema compatibility; removal of obsolete schema is a later controlled change.

[Model](diagrams/12-safe-release-lifecycle.svg) · [Model source](diagrams/12-safe-release-lifecycle.mmd)

## D-13 — Central Vacuum Configuration

![D-13: Central Vacuum Configuration](diagrams/13-central-vacuum-review.svg)

Users explore components and prepare preliminary room, inlet, and routing choices. Verified rules and product compatibility determine estimated quantities. The shared result requires specialist review and is not an automatically certified installation design.

[Model](diagrams/13-central-vacuum-review.svg) · [Model source](diagrams/13-central-vacuum-review.mmd)
