# Initiative workflow

## Capture and identity
Development and QA have separate registries and independent immutable WF-INIT-### and WF-QA-INIT-### sequences. Search for duplicates before allocating the next unused ID. Capture original intent, source, area, scope and non-goals; insert one row in descending numeric order in the appropriate registry. Capture does not authorize implementation.

## Registry and state
Each direction README owns one table: ID, title, area, workflow status, PO approval, priority, next action/dependency, updated ISO date. Initiative README owns detailed phase state, not a competing global registry.
Workflow: 💡 Captured → 🔎 Discovery → 📝 Drafting → 🟢 Ready → 🟡 In Progress → 🔍 Verification → ✅ Completed. Alternatives: ⚫ Dropped, 🔁 Superseded, with rationale and successor link. PO approval separately: Not requested, Pending, Approved, Rejected, Superseded. Priority separately: Critical, High, Medium, Low, Someday. Only PO changes priority or material scope. Ready requires approved scope and resolved prerequisites; Completed requires closure gate.

## Phase planning
Create all agreed phase folders P##-SLUG with substantive PHASE-BRIEF.md snapshots. Initiative README contains a single phase table: ID, scope, status, approval, deliverable/evidence, next action. Phase states: ⏳ Planned, 🟡 In Progress, ⏸️ Blocked, 🔍 In Review, ✅ Completed, ⏭️ Skipped (approved rationale). Preserve original brief; document subsequent decisions separately. No empty TASK or RESULT placeholders.

## Execution
Before each phase revalidate upstream decisions, accepted results, current baseline, dependencies and safety. Prepare TASK with exact scope, exclusions, ordered actions, acceptance and evidence, rollback and permissions. Obtain explicit scoped GO before execution. Store agent prompts in phase-local AGENT-PROMPTS/PROMPT-###-PURPOSE.md; provide versioned links. Executor records actual RESULT, deviations, tests and limitations; no invented PASS. Coordinator verifies evidence and updates canonical owners.

## Closure gate
A phase completes only when approved TASK and execution GO are recorded, actual RESULT exists, acceptance criteria have evidence, required independent review has passed, blocking findings are resolved, deferrals explicitly approved, canonical specs/registers synchronized or pending synchronization explicitly accepted, and PO acceptance recorded. A completed execution is not necessarily accepted, merged, deployed or operational. Record each separately. Before starting next phase, revalidate its brief against accepted upstream changes and prepare current TASK; no automatic execution permission.

## Recovery and reporting
Use [handoff](../PROJECT-CONTINUITY-HANDOFF.md). Coordinator reports initiative/phase, exact branch and HEAD, last decision, completed and remaining work, findings, evidence, limitations and next permitted action. Update direction registry and initiative phase table consistently. Dropped/superseded initiatives retain history and disposition of open work. Use [templates](TEMPLATES/INITIATIVE.md) and [Handbook](../SPECIFICATIONS/PROJECT-WORKFLOW-HANDBOOK.md).

## Mandatory coordinator progress map
On takeover and material transitions report the current initiative, phase, exact revision, last accepted stage, upcoming stages, blockers and next permitted action without waiting for a reminder. Show completed/total counts with explicit denominator and distinguish executor work, verification, independent acceptance and publication. Do not count written corrections as closed findings. Reuse valid evidence and continue already-authorized work without repeated permission requests. Stop only at an actual gate, concrete blocker or completed acceptance; record optional follow-ups separately.
