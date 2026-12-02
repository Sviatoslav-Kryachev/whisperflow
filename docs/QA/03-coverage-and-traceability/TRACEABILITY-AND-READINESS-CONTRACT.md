# Traceability and readiness contract

## Canonical chain
Object registry ID → approved requirement ID/anchor → scenario and contract → reviewed TC ID → mapped automated check → immutable execution evidence (run ID, SHA, environment, artifact). A file or ledger status alone is not proof of execution. Resolve duplicate IDs with reviewed reconciliation and preserved aliases, not silent renumbering.

## Metrics
Requirement coverage = approved in-scope requirements with at least one valid reviewed case / all approved in-scope requirements. Automation coverage = approved eligible cases with maintained mapped automation / all approved eligible cases. Execution pass rate = passed executed checks / actually executed checks. Deduplicate IDs. Record explicit reviewed exclusions and denominators; absent or zero denominator is Unknown/N/A with rationale, never fabricated 100%. Draft and ambiguous cases are blockers, not approved coverage.

## Readiness
Track development and QA dimensions separately: Not Assessed, In Review, Blocked, Verified, Stale, N/A with approved rationale. Overall Verified requires both applicable dimensions verified, no unresolved blockers, current evidence and separate PO acceptance. A test PASS cannot override stale requirements. Contract, implementation, dependency or environment changes invalidate affected evidence; record reason, affected cases and revalidation owner.

## Projection and discrepancies
The object README owns lifecycle; test spec owns cases; RESULT/run artifacts own execution; readiness projection summarizes them. Record revision, verification date, blockers, owner and next action. Reconcile conflicting claims against canonical sources; unknown remains unknown. See [readiness operating contract](OBJECT-READINESS-SHEET-OPERATING-CONTRACT.md). No external sheet or automated calculation is authorized.
