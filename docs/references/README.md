# Reference Register

## 1. Source Baseline
The supplied reference package is stored under `DOCS/` on the repository's `main` branch, identified during requirements preparation at commit `4167622`. The current specification uses the owner's instructions as the authority for confirmed scope and data-ownership decisions. Supporting references do not independently authorize additional functionality. The owner subsequently explicitly includes the original workflow package in V1 except inventory under DEC-25; the current release reconciliation records this authorization without treating example values as policy.

| Source | Reference | Business purpose |
|---|---|---|
| OWN | Project owner's requirements and subsequent scope clarifications | Platform vision, constraints, V1 scope, and authorization |
| VIS | `DOCS/Global_Trading_Key_Systems_Visual_Reference.pdf` | Business workflow reference, 10 pages |
| IMG | `DOCS/SRS.pdf` | Illustrated workflow reference, 14 pages |
| PROF | `DOCS/Global Trading Profile & Pre Qualification  June2024.pdf` | Company profile and supporting corporate material, 31 pages |
| DB | `DOCS/lufly_db.sql` | Source-system structure reference only |
| LOGO | `DOCS/globalTrading.png` | Supplied corporate identity reference |

## 2. Reference Authority
- Current owner decisions govern scope where older materials differ.
- Illustrative codes, figures, dates, prices, percentages, shipping examples, and performance data are not approved operating values.
- The LUFLY database reference does not define the Global Trading physical schema, API contract, or publication eligibility rules.
- Corporate claims, contact details, certifications, portfolio material, and brand assets require publication approval.

[Reference reconciliation](review-findings.md) identifies differences requiring a business or technical decision. [The decision register](../srs/open-questions.md) controls their disposition.
