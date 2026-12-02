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
Use synthetic audio unless real-data access is explicitly approved. Protect recordings, transcripts, credentials, deletion, retention, migrations and billing. No code, tests with effects, deployment or merge without applicable authorization. No destructive Git commands. Review handoff includes exact PR/base/HEAD, scope, acceptance, evidence, questions and restrictions. Findings are blocking or nonblocking with rationale; PO approves deferrals. PASS ends checking; merge/deploy remain separate gates.

## 5. Recovery
Read onboarding, resolve object/initiative and actual Git state, inspect lifecycle evidence and active TASK/RESULT. Report stage/status, evidence, last PO decision, blockers, PR, registry sync state and one next permitted action. If no durable pointer exists, ask one disambiguation question. Never reconstruct approval from chat memory alone.

## 6. Operational stage SOP

Every stage begins by reading its upstream approved evidence and checking revision, scope and authorization. The coordinator records inputs, actions, outputs, evidence, exit decision and next gate in the canonical lifecycle record. A stage may reuse existing evidence only if its applicability and revision are established.

### 01 — Current-state audit
Input: scoped object or deliverable and pinned baseline. Inventory existing specifications, code, consumers, tests, defects, dependencies and prior decisions. Compare intended behavior with implementation; distinguish static inspection from runtime observation. Record reusable assets, missing behavior, contradictions and risks in a gap matrix. Exit: evidence-backed baseline and unresolved gaps identified; no implementation authorization implied.

### 02 — Business analysis and discovery
Input: audit and PO intent. Define actors, outcomes, normal, alternate and negative scenarios, business rules, permissions, constraints, ownership and measurable acceptance. For architecture-heavy or uncertain decisions prepare one identical context-complete prompt for independent advisers (Gemini and DeepSeek where available); compare findings and alternatives, record limitations, synthesize a recommendation. External advice is not authority. Exit: PO decisions and explicit non-goals recorded, unresolved assumptions assigned.

### 03 — Requirements validation
Input: proposed requirements and discovery decisions. Assign stable requirement IDs. Check consistency, feasibility, testability, edge cases, privacy, authorization, error handling and consumer impacts. Review material/high-risk requirements independently. Record conflicts and their disposition. Exit: PO-approved testable requirements with no unresolved blocking contradiction.

### 04 — Solution and contract design
Input: validated requirements. Define identities, data ownership, states/transitions, API inputs and outputs, permission checks, consent, lifecycle, history, failure/retry/idempotency and transaction boundaries. Inventory affected consumers and compatibility in an impact matrix. Consider alternatives and migration/rollback needs; do not execute migrations. Exit: reviewed technical contracts, traceability and PO approval of consequential choices.

### 05 — UX/UI evaluation and design
Input: approved requirements and design. Inspect existing UI and shared components before redesign. Record gap disposition, interaction states including loading/empty/error/restricted, keyboard and accessibility, responsive behavior and localization. Link approved visual references; generated mockups are proposals until explicitly accepted. Non-UI work may mark this stage N/A with rationale. Exit: PO acceptance of applicable UI and remaining gaps.

### 06 — Implementation readiness
Input: accepted applicable design layers. Verify object README, product/UI/technical/test specifications and optional backend contract, stable requirement/test/selector IDs, RTM, role/state/negative coverage, mirrored Bugs workspace, registry synchronization or Sync Pending, dependencies, environment and safety. Prepare scoped TASK and agent prompt with acceptance criteria and rollback boundaries. Exit: readiness evidence and explicit execution GO; approval of requirements alone is insufficient.

### 07 — Implementation and integration
Input: authorized TASK and verified branch baseline. Isolate worktree/runtime, implement coherent slices, protect existing consumers, access boundaries and data. Use synthetic fixtures; do not add unapproved dependencies, external processing or infrastructure. Record actual changed files, commands, results, deviations and limitations in RESULT and PR. Exit: implementation evidence ready for verification, not automatic acceptance.

### 08 — Verification and PO acceptance
Input: actual RESULT, pinned diff and approved acceptance criteria. Verify requirement-to-test traceability, applicable integration, permission, negative, regression, accessibility and visual evidence. Distinguish PASS, FAIL, BLOCKED and NOT RUN. Independent review is required for material risk, architecture/security changes or when mandated by TASK/PO. Resolve blocking findings and obtain explicit PO acceptance. Exit: accepted evidence; merge and deployment still separate permissions.

### 09 — Closure and maintenance
Input: accepted result and any separately authorized publication evidence. Synchronize canonical specs, object/bug/readiness registers, RTM, decisions, initiative phase table and RESULT. Record exact accepted, merged, deployed and operational states separately. Assign deferred work to an owner with next action. Exit: durable evidence and next gate; no silent closure of unresolved blockers.

## 7. Transition and invalidation
Use the lifecycle statuses defined above. Move Not Started → In Progress → In Review → Approved only with applicable evidence and authority. Changes Required returns to the affected stage; Blocked identifies dependency and owner. N/A requires documented applicability rationale. A new material decision, changed contract, baseline drift or failed regression invalidates only dependent evidence; record why, affected stages, revalidation scope and preserved approvals. Do not reopen unrelated accepted work. A low-risk fix may reuse stages with explicit evidence or justified N/A, never silently skip them.

## 8. Independent review procedure
The coordinator prepares a read-only review order with exact repository, PR, base and HEAD, scope, approved requirements, prior findings, evidence and prohibited actions. Reviewer must be independent of execution and verify source material rather than trust executor summaries. Inspect changed files and necessary dependencies; record inaccessible evidence and untested behavior. Do not edit files, post comments, run effectful tests or merge in STRICT READ-ONLY.

Each finding has stable REVIEW-### ID, severity (CRITICAL security/integrity threat; HIGH acceptance blocker; MEDIUM material deficiency; LOW local issue), affected path/section, observed evidence, violated requirement, consequence, required remediation and verification criterion. CRITICAL/HIGH block acceptance; other deferrals require explicit PO disposition. Verdict: PASS, PASS WITH REMARKS (no unresolved blockers, limitations explicit), CHANGES REQUIRED, or BLOCKED when evidence prevents decision.

Executor records remediation by finding ID, changed paths and new HEAD. Targeted re-review pins previous and new revisions, checks actual remediation diff, affected dependencies and regressions, and classifies each finding Closed, Partial, Open or Not Verified. New findings receive new IDs. Reuse valid previous evidence; do not repeat unrelated checks. PASS ends the required review cycle unless new material evidence invalidates it. PO acceptance, merge and deployment remain separate gates.

## 9. Recovery and lifecycle evidence template
Use [handoff](../PROJECT-CONTINUITY-HANDOFF.md) after chat or agent changes. Record object/deliverable ID, stage, status, input revision, evidence links, reviewer, PO decision/date, blockers, deferrals/owner, affected downstream stages and single next permitted action. The object README owns the lifecycle summary; non-object initiatives use their phase table. Do not duplicate mutable state in this handbook.

## 10. Mandatory lifecycle execution checklist
Run RESOLVE → BASELINE → CHECK → EVIDENCE → REVIEW → DECISION → RECORD → NEXT. Resolve the actual registry entry and owner; never invent an ID or fallback lifecycle owner. Missing canonical entrypoint is an explicit blocker to recording approval. Compare current main, task branch and relevant evidence. Use the existing object root README or initiative phase table; architecture-owned work outside initiatives requires an explicitly identified owner. Sync Pending is a synchronization flag, not a lifecycle status.

| Stage | Required checklist before exit |
|---|---|
| 01 | Confirm owner, parent, scope, revision; inspect layers, code, tests, bugs, decisions, dependencies; classify gaps and unknowns. |
| 02 | Define actors, permissions, alternate/negative flows, non-goals, ownership, measurable acceptance; collect both independent advisory responses when required and available; record decisions. |
| 03 | Check contradictions, privacy, accessibility, applicable locales, history and denial; map requirements to scenarios and test IDs; disposition independent findings and deferrals. |
| 04 | Review identities, access, contracts, lifecycle, transaction/retry, migration and compatibility; map consumer impacts; record consequential design approval. |
| 05 | Audit existing UI against stages 02–04; verify every approved field/action/state has a source and renderer or explicit blocker; review reuse, responsive and accessibility; accept versioned visual reference. |
| 06 | Synchronize canonical layers, Bugs mirror, RTM, stable selectors, role/negative coverage, environment, dependencies and TASK; record readiness and separate GO. |
| 07 | Confirm isolated work and protected-operation permissions; implement scoped contract; capture actual checks, revision and deviations. |
| 08 | Verify fields, states, permissions, integration, regression and visual behavior; independent review when required; record verdict and PO acceptance. |
| 09 | Reconcile owners, registries, evidence and publication state; assign deferred work and durable next action. |

Each applicable item needs current evidence, justified N/A or explicitly accepted nonblocking deferral. No checklist is proof merely because it exists.

## 11. Dependency and domain gates
Schedule owner-first dependencies; Main and child Modal/Drawer/Flow may need joint contract design before either implementation. Do not require parent release before child analysis. Record changed requirement → contract/state → consumer IDs → stages to revalidate → owner → evidence. Design/backend-ready means participating scoped objects meet Stage 06 and shared contracts plus explicit GO; domain completion additionally requires applicable stages 07–09 and integration/negative evidence. A critical blocked child prevents whole-domain completion. Scoped acceptance must name exclusions. Overall readiness is not an average of stage statuses. Unmeasured metrics remain Not Measured; missing assessment is not PASS.

## 12. Research, mockups and visual verification
Research prompts include context, baseline, requirements, constraints, alternatives, questions and requested evidence; compare independent responses before recommending consequential choices. Record unavailable research rather than inventing responses. Stages 02–04 establish reviewable business/design decisions before mockup approval; Stage 06 checks final synchronized layers after design. Version candidate and approved visual references separately, preserve historical versions and require explicit PO visual approval. Inspect actual UI against approved fields, actions, states, layout and interaction, not screenshots alone. Use stable semantic automation selectors independent of translated text or transient styling; define selector conventions before adoption. Demo fixtures must be synthetic and isolated. Visual acceptance records actual environment, viewport, applicable states and differences; do not claim unrun browser checks. No target-specific design system or automation framework is implied.

## 13. Implementation handoff and rollout
A phase-local prompt links canonical requirements, approved references, exact baseline, scope/non-goals, reuse, safety, acceptance, checks and report format. Publish prompt in approved phase AGENT-PROMPTS; chat uses short permalink. Prompt publication is not GO. Existing UI diagnostic asks what business requires, canonical facts/access, missing contracts/states, remediation before integration and remaining decisions. Cold-start recovery uses actual repository evidence, not frozen handoff. Publishing governance does not assess existing objects, create registry rows, authorize a pilot or execute tests.
