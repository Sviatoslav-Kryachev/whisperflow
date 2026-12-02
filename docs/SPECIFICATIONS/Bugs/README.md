# Bugs — mirrored defect workspace

## Identity and placement
Mirror the registered object hierarchy: <module>/<Main|Modals|Drawers|Flows>/<OBJECT-ID>-<Name>/<OBJECT-ID>-BUG-###/README.md. Allocate next unused number per object; preserve IDs and history. Cross-object defects have one canonical owner and links to affected consumers. Deduplicate by behavior, root cause evidence and affected revision.

## Lifecycle
Reported → Confirmed → Planned → In Progress → In Review → Verified → Closed. Alternative states: Rejected, Duplicate, Blocked, Reopened. Reported observations are not confirmed defects. Confirm against approved behavior and reproducible evidence; PO resolves ambiguous intended behavior. Severity: Critical (security/data integrity or unusable core), High (major broken requirement), Medium (material degradation), Low (minor defect). Priority is a separate PO decision.

## Fix and closure
Record reproduction and expected behavior before fixing. Obtain scoped authorization; use a FIX-PROMPT or linked initiative TASK for complex work. Do not silently expand a bug into a feature initiative. Record changed revision, fix evidence, retest of original reproduction and affected regression cases in FIX-REPORT or linked RESULT. Independent review applies according to risk. Close only with verified evidence and required acceptance; update object test spec, registry and readiness projection. Reopen on recurrence with new evidence while retaining prior history. Use synthetic/redacted evidence only.

## Copyable defect record
```markdown
# <OBJECT-ID>-BUG-### — <Title>
Status:
Severity / priority:
Owner / affected objects:
Reported date / baseline revision:
## Expected behavior and requirement IDs
## Actual behavior and reproduction steps
## Evidence and environment
## Confirmation / PO decision
## Authorized fix scope
## Fix revision and RESULT
## Retest and regression evidence
## Closure decision / date
## Reopen history
```
No defects are invented by the foundation. Existing observations require separate confirmation.

## Registration index and evidence
Maintain the newest-first linked triage table below; individual bug README owns detailed evidence. Insert new rows immediately under headers. Registration requires explicit PO instruction to register a defect, not merely discussion or screenshots; fixing needs separate GO. Check all existing IDs including legacy paths and closed/duplicate records; never reuse numbers. A recurrence reopens the original ID with dated evidence. Preserve legacy paths; do not migrate them solely for naming compliance. Missing test/spec linkage is Pending linkage/validation, not a fabricated ID. Synchronize any authorized external projection or mark Sync Pending with exact owner/action. Choose fix order by impact, priority, reproducibility, dependencies and readiness, not registration date. Exhaustive QA is not a prerequisite for registration.

| Bug ID / report | Object ID | Summary | Severity | Priority | Status | Test Case | Next step |
|---|---|---|---|---|---|---|---|
 
No registered bugs asserted by this foundation. See [bug report template](BUG-REPORT-TEMPLATE.md).

## Object mirror registration
In the same authorized task as object registration and canonical specification creation, create the matching Bugs/<module>/<Main|Modals|Drawers|Flows>/<OBJECT-ID>-<Name>/README.md even with zero defects. Include Object ID, canonical spec link and defect index; link back from the object README and verify both paths. Maintain links on rename or move, retain history and avoid duplicate mirrors.
