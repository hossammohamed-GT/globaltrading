# Nonfunctional and Operational Requirements

## 1. Security and Privacy
| ID | Requirement | Acceptance criterion |
|---|---|---|
| NFR-SEC-01 | The system shall enforce authentication, authorization, and record scope for every protected operation, file, and export, with denial by default. | Anonymous, insufficient-role, cross-customer, and revoked-access tests fail without disclosure or state change. |
| NFR-SEC-02 | The production system shall use HTTPS, protect secrets outside public artifacts, and suppress internal error details. | Production responses and frontend artifacts contain no credentials, provider secrets, or stack traces; both hosts present valid HTTPS. |
| NFR-SEC-03 | The system shall protect session and guest-link operations against unauthorized origins, CSRF, brute force, and unintended state-changing requests. | Unauthorized credentialed origins are rejected; GET does not accept an offer; agreed login throttling and session-expiry scenarios pass. |
| NFR-SEC-04 | The system shall validate uploaded content, file types, size, archive paths, and decompression limits, and prevent uploaded content from executing. | Spoofed or unsafe files are rejected or quarantined; private files require authorization; archive traversal cannot write outside the permitted scope. |
| NFR-SEC-05 | Audit and operational records shall retain required attribution without secrets or sensitive payment data. | Material actions can be traced; passwords, complete access tokens, PAN, and CVV are absent from records and exports; audit modification is restricted. |
| NFR-SEC-06 | The system shall apply approved personal-data retention, access-removal, and deletion policies while preserving mandatory business records. | Employee access withdrawal and customer-data requests follow the approved procedure without silently deleting legally retained transaction evidence. |

Security parameters requiring approval include staff MFA, session lifetime, guest-link lifetime and verification, retention periods, storage jurisdiction, vulnerability management, and incident responsibility. The authentication mechanism shall support the approved public/API host arrangement without weakening production controls for local development.

## 2. Performance, Availability, and Recovery
The following candidate numerical objectives require approval under Q-28. They shall not become contractual service commitments until the workload, environment, measurement conditions, and responsibility are agreed.

| ID | Requirement and candidate objective | Acceptance method |
|---|---|---|
| NFR-PERF-01 | Public pages shall meet approved user-experience performance budgets; candidate objectives are LCP ≤2.5 seconds, CLS ≤0.1, and INP ≤200 milliseconds at the 75th percentile. | Define representative pages, devices, networks, and visitor regions; use pre-release laboratory measurements and post-release field measurements as applicable. |
| NFR-PERF-02 | Catalog search and standard API reads shall meet an approved response-time objective; candidate p95 is ≤1 second under the agreed workload. | Define catalog size, concurrency, pagination, and external-service conditions; report local processing and source-service delay separately. |
| NFR-PERF-03 | Large imports and document processing shall not exhaust request resources or prevent normal site operation. | Process the approved maximum file and row counts with observable progress and recoverable failures; verify resource and execution limits. |
| NFR-AVL-01 | The production service shall have an approved availability objective; candidate initial objective is 99.5% monthly, excluding agreed planned maintenance. | Define monitoring locations, measurement boundary, exclusions, and incident ownership; validate infrastructure support before commitment. |
| NFR-DR-01 | The service shall have approved recovery point and recovery time objectives; initial candidates are RPO ≤24 hours and RTO ≤4 hours. | Restore database, persistent files, configuration access, and service in an isolated exercise; measure loss and recovery time. Higher-activity commerce may require materially tighter objectives. |

## 3. Usability, Maintainability, and Observability
| ID | Requirement | Acceptance criterion |
|---|---|---|
| NFR-UX-01 | The interface shall support light and dark visual modes, the approved devices, viewport range, and zoom behavior. | Both modes retain readable content and usable controls. Representative 360, 768, and 1440 pixel layouts and 200% zoom retain usable primary controls; wide tables have an operable alternative. Theme default, persistence, and detailed surface coverage require design approval. New designs exclude decorative square/tile/blueprint-grid backgrounds. Direction 07 color approval does not approve a fixed page composition. |
| NFR-UX-02 | Core journeys shall meet the approved accessibility standard; the target for approval is WCAG 2.2 AA. | Automated and manual checks cover keyboard operation, labels, focus, contrast, errors, and a non-3D alternative. |
| NFR-LOC-01 | The public website shall use English and left-to-right layout; units, currencies, dates, and time zones shall follow separately approved conventions. Staff administration shall also use English and left-to-right layout under resolved Q-34. | Public and staff administration journeys pass English/LTR checks without a language-switch requirement. Units, date/time formatting, and any permitted price display follow the applicable approved conventions; English-only does not determine currency or measurement units. Missing English source content follows publication policy. |
| NFR-SEO-01 | Public indexing shall work within the static production-hosting constraint. | Representative public routes expose approved metadata and canonical behavior; sitemap and genuine not-found responses are correct; private routes are excluded. |
| NFR-OBS-01 | Application, integration, and background-task failures shall be observable and attributable to a trace reference. | Simulated source, payment, mail, and worker failures produce sanitized records and routed alerts without leaking internal details. |
| NFR-MNT-01 | The design shall maintain clear domain responsibilities and apply SOLID principles at appropriate change boundaries. | Review and tests demonstrate that replacing an integration provider does not require unrelated business-domain changes; abstractions have documented responsibilities. |
| NFR-TEST-01 | Each allocated requirement shall have appropriate unit, integration, contract, security, end-to-end, or acceptance coverage. | Release evidence links requirements to tests and results, including failure, retry, and concurrency scenarios where relevant. |

## 4. Integration Contracts
Each approved contract shall define identity, version, authentication, authorization, field ownership, units, time conventions, pagination, errors, timeouts, limits, trace references, idempotency, retries, and reconciliation. Contract details shall be established before the affected integration is implemented.

| Integration | Authorized purpose | Required failure scenarios |
|---|---|---|
| LUFLY | Read eligible published product and technical information | Timeout, rate limit, withdrawn publication, duplicate page, changed identifier, missing field, and deleted source record; no direct-database fallback |
| Payment provider | Initiate and verify payment and approved refund flows | Forged, repeated, delayed, and out-of-order events; amount/currency mismatch; interrupted processing after settlement |
| Mail provider | Deliver approved notifications and limited links | Failure, bounce, and retry without duplicate business effects or lost transactions |
| File storage | Maintain public and protected file versions | Missing or expired resource, unauthorized retrieval, invalid content, and inaccessible historical version |
| Future enterprise systems | Separately authorized CRM, ERP, or accounting exchange | Ownership conflict, reconciliation, partial processing, and unavailable counterpart |

Retry limits, delay policy, escalation, and authorized manual recovery shall be defined. Events emitted after a committed transaction shall remain recoverable without duplicate downstream effects. The specific reliability mechanism is an architectural decision, not a prescribed requirement.

## 5. Environment and Hosting Requirements
- Development shall use synthetic or appropriately sanitized data, payment sandbox credentials, and non-production email delivery.
- Staging shall provide compatible PHP and MySQL behavior and shall not initiate real customer payments or uncontrolled production messages.
- Production shall use separate credentials, least-privilege access, HTTPS, persistent storage, backups, and restricted diagnostics.
- Development and staging shall not connect to the production database.
- Runtime and dependency versions shall be controlled and reproducible through supported tooling and dependency lockfiles.
- Angular production output shall be built outside the production host. No production Node.js process shall be required.
- The indexing strategy shall define CSR and/or prerender behavior, rebuild triggers, product withdrawal, redirects, and maximum publication staleness.
- The API document root shall expose Laravel's public entry point rather than environment files, source internals, logs, documentation, SQL references, or protected uploads.
- Direct navigation and refresh shall work for valid frontend routes. Unknown public routes shall not be reported as successful product pages.

## 6. Release and Data-Preservation Controls
| ID | Requirement | Acceptance criterion |
|---|---|---|
| NFR-REL-01 | Each deployment shall use an identifiable release artifact that excludes documentation, source-reference dumps, secrets, test data, and persistent customer uploads. | Artifact inspection matches an approved manifest; deploying the artifact cannot overwrite environment secrets or existing customer/product uploads. |
| NFR-REL-02 | Database upgrades shall apply reviewed changes to the existing MySQL database without destructive reinitialization. | A staged v1-to-v2 upgrade preserves transaction records, relationships, files, and authorized configuration; fresh, refresh, wipe, and resetting seed procedures are not used. |
| NFR-REL-03 | Code rollback shall be governed separately from database recovery and shall operate only within an approved compatibility window. | The permitted previous code version is rehearsed against the migrated schema; destructive changes have a separate plan; failure does not automatically erase newer records. |
| NFR-REL-04 | Scheduled and background processing shall be supportable, observable, and recoverable on the selected hosting environment. | Approved scheduler/worker mechanisms execute without harmful overlap; interruption is detected and recovery does not repeat business effects. |
| NFR-REL-05 | Deployment shall include controlled activation, health verification, and a defined failure response. | Website, API, direct links, documents, authentication, catalog access, and applicable background work pass release checks; partially uploaded releases are not exposed as ready. |

### 6.1 Initial Installation
The initial installation shall create the schema in an empty authorized database and initialize only required reference data. Initialization shall be repeatable without duplicate reference records or implicit demonstration data.

### 6.2 Subsequent Upgrade
An upgrade shall preserve the database, uploads, configuration, and historical records. Changes shall use reviewed migration and data-transition procedures. Existing databases shall not be replaced by importing a complete new development database.

A change to an actively used field should introduce the replacement, maintain a compatibility period, migrate existing values in controlled batches, validate the transition, and remove the old representation only after the permitted rollback period ends.

MySQL DDL may commit implicitly. Upgrade plans shall account for partial application and shall not assume complete transactional reversal of schema changes.

### 6.3 Recovery
Backup coverage shall include the database, persistent files, and the configuration and access required to restore service. Backups shall be protected, retained separately as required, and tested. Restoring an earlier backup may remove subsequent legitimate transactions; such recovery requires an authorized decision and reconciliation plan.

### 6.4 Deployment Access
File upload or archive extraction transfers release files but does not apply database changes. The hosting environment shall provide an approved means of executing required deployment commands. Publicly accessible command-execution endpoints shall not be used as a substitute.

## 7. Hosting Acceptance Checklist
The hosting review shall confirm compatible PHP and extensions, MySQL version and transactional behavior, secure document-root control, both HTTPS hosts, command execution, dependency delivery, scheduling, background processing, memory and time limits, upload and storage limits, email delivery, backups, restore access, staging, and release activation or maintenance capability.

Redis, external object storage, and process-management services are not assumed to exist. Any selected dependency shall have explicit operational support and an approved failure response.
