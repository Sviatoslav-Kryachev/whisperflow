# Architecture governance

## Decision gate
Before proposing architecture, inventory actual code, existing contracts, reusable components and consumers at a pinned revision. Distinguish current behavior, target design and unknowns. Prefer reuse and compatible extensions over duplicate implementations. Compare alternatives by correctness, security, maintainability, cost, migration and rollback. Material changes to identity, data ownership, access, public interfaces, dependencies or infrastructure require PO approval.

## Ownership and review
Identify one canonical owner for each entity and shared capability. Separate stored source facts from derived projections. Define lifecycle, history, deletion, authorization, failure and retry semantics. Document affected consumers in the [cross-domain contract](CROSS-DOMAIN-INTEGRATION-CONTRACT.md). Use independent architecture review for consequential changes; advisory research does not authorize implementation. Record accepted decisions under ../13-decisions/ with rationale, alternatives and affected contracts.

## Execution boundaries
Preserve existing behavior outside approved scope. No migration, deployment, paid resources or external audio processing without separate authorization. Establish measurable acceptance, rollback and evidence before implementation GO. Revalidate affected contracts after design changes. Follow the [Handbook](PROJECT-WORKFLOW-HANDBOOK.md).

## Shared UI first
For every UI task inspect actual HTML/CSS/JS and reusable elements, canonical specs and approved visual references. List existing components, variants and consumers; prefer existing configuration/composition, then extension, then genuinely new shared responsibility with PO approval. Local CSS is for local layout or distinct behavior, not duplicate shared semantics. Record reuse and gaps in TASK/PR.

## Stable component identity and versions
A registered variant ID identifies structural responsibility, not DOM instance, selector, color or domain status. Allocate unique non-recycled IDs only after registry convention approval. Keep candidate versions separate from approved defaults; changing shared defaults requires consumer impact review and visual acceptance. Record implementation, version, approval, consumers and retirement history. Any future component preview uses real components with isolated synthetic fixtures; distinguish static imagery. Do not claim a component registry already exists.

## UI coverage before integration
Map requirement → scenario/UI state → component/variant → implementation → test case. Inspect actual code and approved references; cover applicable loading, empty, populated, failure, validation, permissions, responsive and interaction states. Classify Existing Shared, Existing Local, Required Missing, Approved Candidate or Verified/Migrated. Required missing states block affected integration acceptance. API supplies stable domain facts and codes, not presentation CSS or translated labels; unknown codes require safe accessible fallback.

## Visual semantics
Separate domain identity, severity, component structure and icon meaning. Never use color alone. Preserve approved appearance, keyboard/focus, accessible contrast, supported locales/themes and responsive behavior. Domain thresholds belong in domain rules, not generic presentation. Do not invent supported themes/locales or a palette before audit.

## Migration and cleanup
Inventory all consumers and baseline evidence; map old implementation to canonical replacement, pilot and migrate incrementally. Verify affected state combinations and consumers. Remove obsolete code only after last consumer migration, usage search and appropriate checks, within authorized scope. Preserve history and avoid mass replacement. Similar appearance does not imply shared responsibility.

## Reuse and coverage PR gate
Report existing reuse, new variants and approval, consumer impact, required state coverage, visual semantics, actual regression evidence and cleanup. Unjustified duplicates, missing required states or silent default changes require remediation. Proposed automated registry/duplicate checks require baseline, false-positive review and PO approval before becoming blocking. No enforcement scripts are claimed active. Done requires approved behavior, verified relevant states, accurate docs and consumer mapping, applicable checks and separate acceptance.
