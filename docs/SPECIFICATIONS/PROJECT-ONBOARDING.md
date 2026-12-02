# Universal project onboarding

## Purpose
Recover a reproducible working context without relying on chat memory. Onboarding is read-only unless a separate current instruction authorizes execution.

## Required reading order
1. [AGENTS](../../AGENTS.md): authority and safety.
2. [Documentation index](../README.md): canonical owners.
3. [Continuity handoff](../PROJECT-CONTINUITY-HANDOFF.md) and [Governance manual](PROJECT-WORKFLOW-AND-GOVERNANCE.md): recovery and role boundaries.
4. [Documentation guide](AGENT-DOCUMENTATION-GUIDE.md), [Handbook](PROJECT-WORKFLOW-HANDBOOK.md), [Git workflow](MULTI-AGENT-GIT-WORKFLOW.md).
5. [Architecture governance](ARCHITECTURE-GOVERNANCE.md), [integration contract](CROSS-DOMAIN-INTEGRATION-CONTRACT.md), [Specifications](README.md), [QA](../QA/README.md).
6. [Initiative workflow](../INITIATIVES/INITIATIVE-WORKFLOW.md), [Development registry](../INITIATIVES/DEVELOPMENT/README.md), [QA registry](../INITIATIVES/QA/README.md).
7. Active initiative README, phase brief, approved TASK, RESULT, prompts, relevant object contracts and review findings.

## State recovery SOP
Identify role (PO, coordinator, executor, independent reviewer) and mode (read-only, documentation-only, scoped implementation). Verify remote main SHA, working branch, PR head/base, state and review status. If local access exists, inspect Git status, worktrees, services, ports and disk; otherwise report unavailable. Do not start or stop services during recovery.
Identify active initiative, phase, last accepted result, last explicit PO decision, outstanding findings and next gate. Compare reported state with actual Git and canonical documents. Classify evidence as verified, reported, historical, proposed or unknown. Resolve contradictions with the owner; do not infer acceptance from merge or permission from an old TASK. For independent review, pin the exact revision and read evidence independently.
If several initiatives are active, select only the one named by the current instruction; ask PO when scope is materially ambiguous. Do not invent missing decisions.

## Required takeover report
| Field | Evidence required |
|---|---|
| Role, mode, permission | Current instruction and applicable PO decision |
| Remote state | Main SHA, branch, PR head/base and state |
| Local state | Verified status or unavailable |
| Sources | Actual documents read and revisions |
| Initiative and phase | Canonical registry and phase table |
| Last accepted result | RESULT and acceptance evidence |
| Open findings | IDs, severity, evidence and unresolved gates |
| Contradictions and limitations | Explicit unknowns and stale claims |
| Next action | Single permitted action and stop boundary |

Complete recovery before execution. If current authorization is sufficient, proceed within it; otherwise stop at the missing gate. Do not ask the PO to repeat information already documented.

## Mandatory object-task diagnostic
Before investigating, redesigning, implementing or reviewing an object or non-object deliverable, apply the nine-stage Handbook lifecycle. Recover canonical identity, current stage and evidence, approved requirements, dependencies, bugs and applicable readiness projection. Compare actual relevant implementation with approved behavior; an existing UI does not establish backend readiness. Distinguish stage approval, initiative status, execution GO, QA result and Sync Pending. If no durable active target exists, present candidates and ask one disambiguating question. Do not backfill approval merely because onboarding exists.

## Coordinator and executor handoff
Coordinator manages dependencies, decision gates and progress; executor owns already-authorized work continuity; independent reviewer is not the author. Explicitly identify required independent review with PR, SHA and review questions, or required PO decision with recommended option. Report local branch/worktree/runtime as unverified when only GitHub is accessible; remote main is not proof of local checkout. Use the acceptance-driven stop rule in AGENTS and report current/accepted/upcoming stages automatically.
