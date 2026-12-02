# Object test case creation workflow

## Trigger and readiness
On PO-approved scope for a registered object, pin product, UI, technical, test and applicable backend contracts. Inventory actual implementation, selectors, dependencies, roles, known defects and synthetic fixtures. Distinguish planned, mock-only, implemented and verified behavior. Missing requirements block affected cases; do not generate mass placeholder cases.

## Source packet and independent proposals
Coordinator prepares identical source packets for independent case authors: object ID, exact source paths/revisions, approved behavior, scenarios, permissions, constraints, existing cases, gaps, test environment and prohibited actions. Use independent advisers when warranted; proposals are draft, not canonical or executed. Never include personal audio or transcripts. Compare proposals by requirement and scenario, resolve duplicates and contradictory assumptions, obtain PO decisions for missing behavior.

## Case contract
Allocate unique <OBJECT-ID>-TC-### only on registration; preserve existing IDs. Each case records title, intent, requirement references, priority, review status, test level, automation eligibility, role/environment, deterministic preconditions and fixtures, numbered actions, concrete observable expected outcomes, negative/no-side-effect assertions where relevant, cleanup and evidence links. Cover positive, alternate, boundary, validation, permissions, retry/failure, persistence, integration, accessibility and localization as applicable. Explicitly justify exclusions.

## Acceptance and change
Use [independent case review](INDEPENDENT-CASE-REVIEW-PROCEDURE.md). Resolve findings before approval; register approved cases in the object's 04-test-spec, link requirements and update readiness. A reviewed case is not an executed test. Changes to requirements invalidate affected cases and automation evidence; preserve historical IDs and results. Do not execute tests without applicable GO.
