# Independent case review procedure

## Inputs and restrictions
Pin object ID, spec and code revisions, candidate case IDs, requirement references, selectors, fixture and environment contract, existing ledger evidence if available. Reviewer is independent of case author and works read-only. Missing required inputs are explicit blockers; do not invent behavior or execute cases as part of review.

## Per-case checklist
Check unique identity and draft/approved status; exact approved requirement mapping; deterministic setup and roles; executable steps; independently observable expected outputs and no-side-effect assertions; boundary/negative/permission/failure coverage; accessibility and localization where applicable; selector feasibility, isolation and cleanup; evidence versus reported status. Check duplicates and uncovered requirements. Sampling must disclose unreviewed cases and cannot establish whole-object PASS.

## Findings and verdict
Use REVIEW-### with case ID, path/anchor, observed issue, consequence, severity, remediation and verification criterion. PASS means valid reviewed candidate, not execution success. CHANGES REQUIRED means ambiguity or coverage deficiency; BLOCKED means missing source or fundamental conflict. Return per-case verdict, automation eligibility and unreviewed inventory. Author remediates separately; targeted reviewer pins new revision and checks affected dependencies. PO approves registration separately. Follow [Handbook](../../SPECIFICATIONS/PROJECT-WORKFLOW-HANDBOOK.md) for general review gates.

## Case review evidence and scope
Review exact versioned layers, actual selector/code and registry evidence. Check unique identity, exact requirement and acceptance reference, deterministic setup/role/locale/environment, executable steps, observable expected results and negative/no-side-effect assertions, boundary/retry/accessibility coverage, automation eligibility and teardown. Reject vague expected results. Report case ID, exact evidence, issue, severity, consequence, recommendation, reviewer and resolution. Return per-case validity, blocker, decision and automation eligibility plus quantified unreviewed inventory. Never extrapolate sample PASS to the whole object. Case-quality PASS is not execution PASS; changes requested blocks automation readiness; missing fundamental sources or identity conflict is Blocked. PO approval and publication remain separate from read-only review.
