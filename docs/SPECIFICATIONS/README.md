# Object specifications

## Canonical hierarchy
Use pages/<module>/<Main|Modals|Drawers|Flows>/<OBJECT-ID>-<Name>/README.md. Allocate identity through [Object Registry](OBJECT-REGISTRY.md) first. Use stable IDs and descriptive names; avoid localized path names. Each object owns exactly one lifecycle summary. Child objects link their parent, not duplicate its requirements.

## Required layers
| Path within object folder | Required contents |
|---|---|
| README.md | ID, scope, parent/children, owners, links, nine-stage lifecycle record, decisions, open gaps |
| 01-product-spec/README.md | Actors, outcomes, numbered requirements, rules, scenarios, permissions, acceptance, non-goals |
| 02-ui-interaction-spec/README.md | Interaction flows, UI states, validation, accessibility, responsive and localization behavior |
| 03-technical-design/README.md | Ownership, data/state contracts, API, authorization, dependencies, failure/idempotency, implementation mapping |
| 04-test-spec/README.md | Stable test IDs, requirement mapping, prerequisites, steps, expected outcomes, negative/regression coverage |
| 03-technical-design/references/ | Approved mockup and provenance README when applicable |

A separate backend contract layer is optional when justified by scope; agree its path and ownership before creation. Mark genuinely inapplicable layers with rationale rather than inventing UI or tests. No empty feature trees before registration.

## Copyable object README template
```markdown
# <OBJECT-ID> — <Name>
Module/type:
Parent and children:
Owner:
Scope / non-goals:
Baseline revision:
## Canonical layers
- Product: 01-product-spec/README.md
- UI: 02-ui-interaction-spec/README.md
- Technical: 03-technical-design/README.md
- Test: 04-test-spec/README.md
## Lifecycle
| Stage 01–09 | Status | Evidence/revision | PO decision/date | Blockers/next gate |
|---|---|---|---|---|
## Decisions and dependencies
## Open gaps and deferred work
## Next permitted action
```

## Completeness gate
Use [Handbook](PROJECT-WORKFLOW-HANDBOOK.md) for stage exits. Each requirement has stable <OBJECT-ID>-REQ-### and maps to scenarios, contract and <OBJECT-ID>-TC-### cases. Evidence records exact revision. Record approved versus implemented versus verified separately. Check consumer impacts, mirrored Bugs workspace, registry synchronization and applicable QA coverage before execution GO. Update approved contracts only through [documentation governance](AGENT-DOCUMENTATION-GUIDE.md).

## Automation selector contract
Object ID, Test Case ID and automation selector are distinct. Define selectors before implementation in the object's 04-test-spec and reference them from 02-ui-interaction-spec. Use semantic roles/names when stable; use data-testid with namespace <OBJECT-ID>.<semantic-name> for roots, critical actions, fields, dynamic states and ambiguous controls. Never derive selectors from translated text, CSS, DOM position, database/mock IDs or random names. Do not instrument every element. Test Case IDs survive implementation changes; renaming published selectors requires controlled specification and affected test updates. This is a proposed documentation convention, not a claim that current code implements it.
