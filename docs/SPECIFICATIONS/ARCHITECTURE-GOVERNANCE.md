# Architecture governance

## Decision gate
Before proposing architecture, inventory actual code, existing contracts, reusable components and consumers at a pinned revision. Distinguish current behavior, target design and unknowns. Prefer reuse and compatible extensions over duplicate implementations. Compare alternatives by correctness, security, maintainability, cost, migration and rollback. Material changes to identity, data ownership, access, public interfaces, dependencies or infrastructure require PO approval.

## Ownership and review
Identify one canonical owner for each entity and shared capability. Separate stored source facts from derived projections. Define lifecycle, history, deletion, authorization, failure and retry semantics. Document affected consumers in the [cross-domain contract](CROSS-DOMAIN-INTEGRATION-CONTRACT.md). Use independent architecture review for consequential changes; advisory research does not authorize implementation. Record accepted decisions under ../13-decisions/ with rationale, alternatives and affected contracts.

## Execution boundaries
Preserve existing behavior outside approved scope. No migration, deployment, paid resources or external audio processing without separate authorization. Establish measurable acceptance, rollback and evidence before implementation GO. Revalidate affected contracts after design changes. Follow the [Handbook](PROJECT-WORKFLOW-HANDBOOK.md).
