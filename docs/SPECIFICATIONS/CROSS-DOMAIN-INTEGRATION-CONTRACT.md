# Cross-domain integration contract

## Impact assessment
Before changing a shared interface, enumerate producers, consumers and owners using actual source references. Record the following matrix in the affected TASK/design:
| Producer/owner | Consumer | Contract/revision | Proposed change | Compatibility and data impact | Required checks | Decision |
|---|---|---|---|---|---|---|

Define stable identifiers, payload/schema, authorization, ownership, state transitions, error and retry semantics, idempotency, history and retention. Derived views must not become competing sources of truth. No hidden cross-domain writes or cascading deletion without approved contract.

## Change gate
Classify compatible versus breaking changes; specify migration, rollback and consumer sequencing for breaking changes. PO approves consequential decisions. Update all affected specs, requirement mappings and regression cases. Unknown consumers block claims of complete compatibility. Verify actual integration evidence separately from static inspection; record limitations and next gate in RESULT.

## Before architecture or mockup approval
For each affected requirement identify canonical fact/owner, stable reference, inbound dependencies, consumer views, permitted reads/writes, lifecycle propagation, privacy and acceptance case. Inspect actual consumer code and specifications. Resolve missing relationships and competing owners before approving affected design; do not invent coupling. Purely local changes may record no contract impact with rationale.

## Before backend/API/database implementation
Define authoritative identity and ownership, authorization for direct and indirect access, payload and validation, state transitions, retry/idempotency, transaction boundaries, consistency of derived projections, retention/deletion and recovery. Missing or unauthorized references must not create shadow records. Specify compatibility, migration and rollback before breaking changes; obtain separate execution GO. Unknown implementation facts remain open.

## Target-specific investigation examples (not approved product contracts)
Audit whether uploaded audio, transcription jobs, transcript revisions and export artifacts have stable relationships and distinct ownership. Verify whether status is derived from actual processing or stored separately, whether retry duplicates artifacts, and whether deletion/access rules propagate to related outputs. These are investigation questions, not assertions about implemented behavior or authorization to change storage.

## Release and escalation
Requirements gate: ownership and relationships explicit. Design gate: impact and authorization reviewed. Implementation gate: approved contract and GO. Verification gate: relevant end-to-end cases and no unintended writes or disclosure. Acceptance gate: current evidence and PO decision. Cite exact conflicting source and propose owner-first correction when a gap is found; block only affected claims. This contract does not override approved object behavior or separate permissions; resolve conflicts through PO change control.

## Mandatory impact evidence
For each material dependency record source, owner, consumer, lifecycle trigger, ACL/privacy boundary, propagation, failure/retry behavior and requirement/test IDs or explicit pending references. Check indirect disclosure through search, export, cache, background jobs and errors where applicable. Require an end-to-end scenario per material dependency and applicable negative authorization checks before integration acceptance.
