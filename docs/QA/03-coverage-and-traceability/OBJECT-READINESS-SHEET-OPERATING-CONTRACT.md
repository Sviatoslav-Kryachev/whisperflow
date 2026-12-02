# Object readiness projection operating contract

No external workbook configured. Maintain a repository-local projection when actual objects are registered; an external sheet requires separate authorization.

| Field group | Fields | Canonical owner |
|---|---|---|
| Identity | Object ID, name, module, type, parent | Object Registry |
| Development | Readiness status, evidence revision/link | Object lifecycle README |
| QA | Review status, requirement and automation coverage, denominators | Test spec and traceability contract |
| Execution | Last outcome, run ID/SHA, environment | Actual run evidence |
| Closure | Blockers, overall readiness, PO acceptance, last verified, owner/next action | Lifecycle and accepted RESULT |

Use one row per object. Identity is linked from the registry, not manually redefined. Coordinator verifies sources before updating; reviewer independently checks disputed evidence. Apply [traceability contract](TRACEABILITY-AND-READINESS-CONTRACT.md) for formulas and state transitions. Unknown and Not Assessed are not zero or failure. Stale evidence cannot support Verified. Record discrepancies, source revisions, owner and reconciliation action. If an external projection is unavailable, mark Sync Pending in RESULT; never claim successful synchronization. Do not write to external systems without authorization.
