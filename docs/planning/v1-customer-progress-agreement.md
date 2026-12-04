# V1 Customer Accounts, Manual Progress, and USD Pricing

| Field | Value |
|---|---|
| Record | GT-PLAN-V1-EXT-02 |
| Authority | Project owner |
| Status | Capability decisions recorded; workflow parameters and complete SRS approval pending |
| Precedence | Supersedes earlier currency/account/PDF decisions where explicitly stated below |

## Subsequent Full Reference-Scope Correction
[Current reference-scope reconciliation](v1-reference-scope-reconciliation.md) governs: all original workflow-package functions enter V1 except inventory (V2), with no existing available warehouse stock assumed. Online payment, source-defined line/source/quantity execution tracking and authenticated admin-page links from staff email are confirmed. Earlier narrow commercial/portal/execution limits and stage-granularity/payment-release questions below are historical and superseded. USD-only and PDF/account decisions remain effective.

## 1. Confirmed Decisions
- All current platform prices and monetary amounts shall be in **USD only**. This replaces the previous AED-base/AED–USD display and automatic FX-service plan for the current release. No automatic FX provider or conversion workflow is required in V1. Public prices remain tax-exclusive; quotation tax/charge/discount calculation rules require separate agreement.
- V1 includes a minimal customer account: registration/login, authorized access to the customer's requests and quotations, and in-platform notifications. Guest quotation review through scoped email links remains available without registration. Broader organization workspaces, orders, payments, and projects do not enter V1 merely through this account addition.
- V1 includes a downloadable formal quotation PDF as well as the platform quotation detail page. Template, mandatory commercial/legal fields, issue/approval/validity/revision rules and permitted file access remain pending.
- Customers select/request products shown from the LUFLY and DEANTE catalogs. A catalog listing or factory manufacturing capability is not proof of physical stock in the Global Trading warehouse.
- Staff must check requested items' warehouse availability and sourcing situation before asking the customer to pay. Neither payment collection in V1 nor a particular checkout/cart/order-confirmation implementation is authorized by this statement. The exact pre-payment checkpoint, readiness authority, partial-item policy and customer response options need agreement.
- Staff manually maintain customer-visible progress, including manufacturing and transport stages as applicable. Customers receive relevant updates and can follow permitted progress from their account. This is manual request/item communication, not an inventory balance, stock reservation, procurement, shipping-provider integration, or warehouse execution system. Inventory remains V2.
- The owner requests an email-related way for administrators to change stages. Whether this means an email reminder linking to an authenticated admin action or an email-originated verified command is unresolved. No state-changing email link, anonymous edit, reply parser, or GET-side effect is approved.

## 2. Proposed Visual Stage Set — Not Approved
Six reusable stage illustrations are proposed for discussion, not six per product or per request:
1. Checking availability.
2. In manufacture.
3. Ready for dispatch from factory.
4. In transit / shipping.
5. Received at Global Trading warehouse / ready for handover.
6. Delivered.

Names, exact number, stage meanings, transition rules, skipped stages, and whether warehouse receipt and readiness must be separate are not yet approved. In-stock items must not appear to undergo manufacture merely to fill a linear timeline. Mixed requests may need per-line/quantity progress; its granularity remains pending. Artwork is not yet commissioned or generated. The proposed six illustrations do not fix page composition, component shapes, or an animation system. Decorative background square/grid prohibitions and palette-only approval remain in force.

Manufacturing/shipping images communicate an authorized recorded status, not live telemetry, independently verified stock, a guaranteed delivery date, or proof of delivery. The later execution/evidence workflows remain separately allocated. Icons or color alone cannot communicate a state; provide English text and accessible labels. Reduced-motion and light/dark requirements apply if illustration animation is later approved.

## 3. Access and Integrity Boundaries
- Customer accounts expose only verified authorized requests, quotations, permitted files, progress, and notifications; email coincidence alone does not establish ownership of a historical guest request.
- Progress changes must be server-authorized, attributable and auditable, with previous/new stage and notification outcome. Notification failure must not discard the saved change; retries must not repeat the business transition.
- Opening an email or a GET link must never mutate a progress stage, approve a quote, confirm payment, or establish delivery. Email scanners and forwarded links must not cause changes. The email workflow must be agreed before implementation.
- A customer quotation-view link must not become staff update authority or disclose internal notes, costs, credentials or another customer's records.
- A saved manual stage does not trigger factory work, inventory movement, dispatch or payment automatically. Corrections, exceptions, partially completed items, customer-visible notes and estimated-date wording require agreement.

## 4. Pending Agreement
- Q-38: requested lines/quantities, quotation issue/PDF rules and customer decisions; the latest reply does not approve binding accept/reject controls.
- Q-39: account verification, recovery, secure guest-record linking, permissions and notification/read-state behavior; inclusion itself is confirmed.
- Q-40: automatic AED/USD conversion is superseded for V1. Q-13 covers the USD price authority for each brand, missing/non-USD source prices, precision/rounding and financial calculations. No silent LUFLY-source conversion or master-data modification is permitted.
- Q-41: exact stages, granularity, skips, corrections, staff roles, visibility, and proposed six-image set.
- Q-42: administrator email interaction and any reminders/triggers; no schedule or command format inferred.
- Q-43: pre-payment readiness checkpoint, partial requests, quote versus cart/order boundary, and whether any payment functionality is requested for V1.

No application implementation, final illustration set, fixed layout, staff permission matrix, or complete SRS approval is granted by this record.
