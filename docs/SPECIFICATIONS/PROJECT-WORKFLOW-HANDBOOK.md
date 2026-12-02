# WhisperFlow — Project Workflow Handbook

## 0. Delivery and authority
The PO approves requirements, consequential architecture, acceptance and protected operations. The coordinator investigates, prepares scoped tasks and advances authorized work without redundant approval requests. The executor implements only within GO. Independent reviewers verify exact revisions read-only. Reuse valid evidence; stop checking when acceptance and mandatory safety gates pass. Additional checks require a concrete uncovered risk.

## 1. Universal nine-stage object lifecycle
| Stage | Required work | Exit gate |
|---|---|---|
| 01 Current-state audit | Identify object, owners, code, tests, bugs, decisions, dependencies and actual runtime; distinguish verified/reported/proposed/unknown. | Baseline and gaps documented. |
| 02 Business analysis and discovery | Establish actors, outcomes, normal/negative flows, permissions, ownership, constraints and acceptance; research uncertain options. | PO decisions recorded; assumptions marked. |
| 03 Requirements validation | Check consistency, testability, privacy, edge cases and cross-module effects; independent review for material risk. | Testable PO-approved requirements; no blocking contradictions. |
| 04 Solution and contract design | Define stable IDs, states, APIs, data lifecycle, access, failure, idempotency, history and integration contracts. | Reviewed design and traceability; consequential decisions approved. |
| 05 UX/UI evaluation and design | Compare existing UI to requirements; specify states, accessibility, responsive behavior, shared components and mockups. | PO accepts UI and gap disposition. |
| 06 Implementation readiness | Verify four spec layers, optional backend contract, requirement/test IDs, RTM, Bugs mirror, environment, dependencies and TASK. | Explicit scoped execution GO. |
| 07 Implementation and integration | Isolated branch; implement coherent slices; protect data, authorization and consumers; synthetic fixtures. | Actual implementation and checks recorded in RESULT/PR. |
| 08 Verification and PO acceptance | Trace requirements to tests and evidence; check negative paths, integration and regression; independent review when required. | Acceptance and mandatory gates pass; PO acceptance recorded. |
| 09 Closure and maintenance | Reconcile specs, registry, bugs, decisions, RESULT and PR evidence; preserve history and follow-up ownership. | Published state distinguishes accepted, merged, deployed and operational. |

## 2. Lifecycle record and transitions
One record per object in its root README; non-object work uses initiative phase table. Each stage records status, evidence revision, reviewer/PO decision/date, blockers, accepted deferrals and next gate. Statuses: Not Started, In Progress, In Review, Changes Required, Approved, Blocked, N/A (justified). Authorization is separate. A blocker stops dependent work. Reuse unaffected approved evidence; invalidate only impacted stages after changes. No approval by silence. No automatic backfill for existing objects.

## 3. Traceability and execution
Object ID → requirement → scenario/UI state → contract → implementation → test ID → execution evidence. Verify relevant consumers and access boundaries. At each stage read upstream evidence, perform authorized work, record findings, request only necessary decisions, update canonical owner and report next gate. For existing UI, classify prototype/approved/implemented/verified independently; never infer backend readiness from appearance. For low-risk fixes account for all stages using existing evidence or justified N/A.

## 4. Safety and acceptance
Use synthetic audio unless real-data access is explicitly approved. Protect recordings, transcripts, credentials, deletion, retention, migrations and billing. No code, tests with effects, deployment or merge without applicable authorization. No destructive Git commands or embedded VS Code browsers. Review handoff includes exact PR/base/HEAD, scope, acceptance, evidence, questions and restrictions. Findings are blocking or nonblocking with rationale; PO approves deferrals. PASS ends checking; merge/deploy remain separate gates.

## 5. Recovery
Read onboarding, resolve object/initiative and actual Git state, inspect lifecycle evidence and active TASK/RESULT. Report stage/status, evidence, last PO decision, blockers, PR, registry sync state and one next permitted action. If no durable pointer exists, ask one disambiguation question. Never reconstruct approval from chat memory alone.
