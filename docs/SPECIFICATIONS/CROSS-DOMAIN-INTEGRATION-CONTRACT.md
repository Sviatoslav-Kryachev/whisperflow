# Cross-domain integration contract

## Impact assessment
Before changing a shared interface, enumerate producers, consumers and owners using actual source references. Record the following matrix in the affected TASK/design:
| Producer/owner | Consumer | Contract/revision | Proposed change | Compatibility and data impact | Required checks | Decision |
|---|---|---|---|---|---|---|

Define stable identifiers, payload/schema, authorization, ownership, state transitions, error and retry semantics, idempotency, history and retention. Derived views must not become competing sources of truth. No hidden cross-domain writes or cascading deletion without approved contract.

## Change gate
Classify compatible versus breaking changes; specify migration, rollback and consumer sequencing for breaking changes. PO approves consequential decisions. Update all affected specs, requirement mappings and regression cases. Unknown consumers block claims of complete compatibility. Verify actual integration evidence separately from static inspection; record limitations and next gate in RESULT.
