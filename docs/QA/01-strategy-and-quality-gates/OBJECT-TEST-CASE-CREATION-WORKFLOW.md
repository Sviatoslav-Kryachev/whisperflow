# Object test case creation workflow

## Trigger and readiness
On PO-approved scope for a registered object, pin product, UI, technical, test and applicable backend contracts. Inventory actual implementation, selectors, dependencies, roles, known defects and synthetic fixtures. Distinguish planned, mock-only, implemented and verified behavior. Missing requirements block affected cases; do not generate mass placeholder cases.

## Source packet and independent proposals
Coordinator prepares identical source packets for independent case authors: object ID, exact source paths/revisions, approved behavior, scenarios, permissions, constraints, existing cases, gaps, test environment and prohibited actions. Use independent advisers when warranted; proposals are draft, not canonical or executed. Never include personal audio or transcripts. Compare proposals by requirement and scenario, resolve duplicates and contradictory assumptions, obtain PO decisions for missing behavior.

## Case contract
Allocate unique <OBJECT-ID>-TC-### only on registration; preserve existing IDs. Each case records title, intent, requirement references, priority, review status, test level, automation eligibility, role/environment, deterministic preconditions and fixtures, numbered actions, concrete observable expected outcomes, negative/no-side-effect assertions where relevant, cleanup and evidence links. Cover positive, alternate, boundary, validation, permissions, retry/failure, persistence, integration, accessibility and localization as applicable. Explicitly justify exclusions.

## Acceptance and change
Use [independent case review](INDEPENDENT-CASE-REVIEW-PROCEDURE.md). Resolve findings before approval; register approved cases in the object's 04-test-spec, link requirements and update readiness. A reviewed case is not an executed test. Changes to requirements invalidate affected cases and automation evidence; preserve historical IDs and results. Do not execute tests without applicable GO.

## Independent proposal and publication sequence
A specific object-ready PO request triggers the exercise. Verify all applicable spec layers and actual frontend/backend state, dependencies, known bugs, roles, selectors, fixtures and isolation. Missing backend blocks integration claims, not explicitly scoped mock-only cases. No bulk case generation for metrics.
A. Freeze a source packet with full relevant requirements, exact anchors, SHA, source manifest, observed implementation status, existing cases and deficits, gaps/questions and neutral assignment. Outbound sharing requires approved sanitized content. Packet is temporary review input, not a normative owner.
B. Independent agents receive identical frozen inputs without each other's answers; preserve separate proposals, coverage, assumptions and provenance.
C. Integrator compares requirement → agent scenarios → duplicate/conflict/gap → decision; adds missing cases, rejects invented capabilities, marks unresolved requirements Blocked. Merge overlapping assertions without losing distinct outcomes. A separate reviewer checks synthesized cases; integrator cannot self-certify independence. Allocate canonical IDs only after approval; PO accepts final case set.
D. Publish approved cases in 04-test-spec, synchronize registry, establish requirement-to-case-to-check mapping and case-quality verdict. Only then authorize object automation and actual execution. Framework self-tests may precede case approval only under separate GO with synthetic isolation; they prove no object coverage.

## Infrastructure versus object automation
With separate PO GO and isolation gates, framework infrastructure and synthetic framework self-tests may precede object case readiness. They do not establish product coverage or readiness. Object behavior automation requires approved canonical cases and independent case review before implementation and execution authorization.
