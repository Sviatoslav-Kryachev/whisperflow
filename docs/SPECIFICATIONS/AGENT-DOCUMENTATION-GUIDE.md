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

## Documentation investigation and change control
Read actual normative contents on main and relevant pending PR, not only filenames. Identify owner, approved status, implementation evidence, dependencies and unresolved questions. Record conflicts before proposing changes. Use distinct Proposed, Approved, Implemented, Verified, Deferred, Open and Superseded/Deprecated states. Preserve historical reports and decisions; do not rewrite past outcomes.

## Visual and integration documentation
Distinguish concept, candidate mockup, approved mockup, implementation and historical reference. A generated image is neither approval nor functioning software. Preserve approved actions, field order, semantics and states; changes require explicit decision. Inventory actual shared UI and consumers before new requirements. For material cross-domain work record owner, stable identity, dependencies, access, lifecycle propagation and tests; verify multiple routes to the same fact where relevant.

## Registries, evidence and durable data
Synchronize affected object, defect, case and readiness records with canonical specs; do not renumber or overwrite historical evidence. Mark inaccessible projections Sync Pending. Distinguish unit/API/integration/browser/security/recovery evidence and exact revision/environment. Personal data remains excluded absent explicit gate; actual storage and isolation require observed evidence. No new environment topology is assumed.

## Maintenance
Promote approved initiative requirements into existing normative owners, linking rather than duplicating. Amend permanent policies through reviewed changes with PO approval. Match investigation depth to scope; a complete audit requires comprehensive inspection. Report commands actually run, failures and limitations; close only after applicable gates.

## Precedence and PO communication
Approved object behavior governs its scope; approved security and architecture constraints remain mandatory. Git procedure belongs to Git Workflow. If approved sources conflict, stop affected work and obtain PO resolution; do not silently override either. Communicate decisions, risks, alternatives and next GO in Russian unless PO requests otherwise; preserve canonical document language and exact technical identifiers.
