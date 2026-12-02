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

## Logical projection fields and ownership
This is a target-local logical contract, not an existing workbook or approved physical schema.
| Fields | Authority |
|---|---|
| Object ID, name, module, type, parent | Object registry; derived identity only |
| Development Readiness, Development Evidence | Development owner with approved evidence |
| QA Review Status | Independent case review owner |
| Requirement Coverage, Automation Coverage | QA with audited denominators |
| Last Test Outcome, Run SHA, Environment | Actual execution evidence owner |
| Blockers / Missing Evidence | Coordinated |
| Overall Readiness | Shared Development + QA + PO gates |
| PO Acceptance | Explicit PO event |
| Last Verified | Actual evidence verifier timestamp |
No QA process overwrites Development evidence or vice versa. Blank metrics mean Not Measured; blank run fields mean no verified run; missing assessment is not failure or PASS. Resolve by stable ID, never row position. Compare exact ID sets, detect duplicate/orphan rows and identity drift, validate evidence freshness, denominators and owner attestations. Store references rather than raw sensitive reports. Physical schema, automation and external synchronization require separate approval; no live sheet or computed verdict is claimed.
