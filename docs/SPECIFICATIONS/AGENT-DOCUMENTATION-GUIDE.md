# Agent Documentation Guide — WF-DOC-001

## Canonical ownership
One fact has one normative owner. Product behavior belongs to object product specs; interaction to UI specs; technical contracts to technical design; test cases to test specs; cross-object methods to QA; work authorization and results to initiative phases. Indexes and registries link rather than duplicate requirements.

## Before editing
Read the documentation index, relevant object registry, existing specs, decisions, open defects and active initiative. Search by object ID, synonyms and affected consumers. Pin the source revision. Record existing facts separately from proposed changes and unresolved contradictions. Do not create competing specifications or assume a missing file means missing functionality.

## Change procedure
1. Identify canonical owner, affected requirements, dependencies and current approval.
2. Classify change as editorial, evidence correction or material requirement change. Material changes require explicit PO decision before replacing approved behavior.
3. Prepare scoped diff, preserve stable IDs and historical decisions; record supersession and rationale.
4. Update affected UI, technical and test contracts, approved mockup references, traceability, object and bug registers and initiative evidence as applicable. Record pending synchronization with owner and next action.
5. Check relative links, filenames, consistency, confidentiality and scope before publishing.
6. Submit documentation-only PR with baseline, changed owners, decisions, exclusions and verification evidence. Do not claim implementation from documentation.

## Object documentation
Follow [object structure](README.md) and [registry](OBJECT-REGISTRY.md). Create only evidence-backed objects. Each layer links stable requirement and test IDs; distinguish approved, proposed, implemented and verified. Approved mockups belong under technical-design references with approval date and provenance. Do not treat generated images as approved.

## Quality and maintenance
Use [QA](../QA/README.md) for case creation and evidence; [Bugs](Bugs/README.md) for confirmed defects; [initiative workflow](../INITIATIVES/INITIATIVE-WORKFLOW.md) for TASK and RESULT. A registry is an index, not a second specification. If an external register is unavailable, record Sync Pending rather than inventing a successful update. Never include personal audio, transcripts, credentials or donor private history in documentation. Retain historical operational notes until authorized reconciliation; mark them unverified.
