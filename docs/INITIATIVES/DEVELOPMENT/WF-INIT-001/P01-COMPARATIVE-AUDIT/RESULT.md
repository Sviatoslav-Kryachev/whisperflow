# P01 — Comparative audit evidence

Status: In review; not accepted. Reference revision b7fe9b77392f6f7df19472e70fbdf887d3e41e1f. Target baseline 0f1f0a0bf66c3b3bb324cfec23b584fc6a274b2e. Independent review baseline 2238836f4e9e55d7c346ade9bbea8a8277dc4842.

## Inventory evidence
Recursive Git trees returned 3017 reference entries and 151 target entries, both untruncated. Reference numbered domain map is partly prospective; do not manufacture product specifications. Target baseline contains FastAPI backend, frontend HTML/JS/CSS, local and external database configuration, legacy operational notes and storage artifacts. Runtime behavior remains unverified. Existing tracked storage and database artifacts require a separately authorized privacy review; their contents were not opened.

## Governance mapping
| Reference path (relative to docs unless root) | Target disposition | Required adaptation |
|---|---|---|
| ../AGENTS.md | same | roles, safety, reporting, authorization |
| README.md | same | navigation and ownership |
| PROJECT-CONTINUITY-HANDOFF.md | same | recovery without chat memory |
| ROADMAP-UI.md | deferred | product-specific roadmap, not transferable |
| SPECIFICATIONS/PROJECT-ONBOARDING.md | same | ordered evidence-based recovery |
| SPECIFICATIONS/AGENT-DOCUMENTATION-GUIDE.md | same | documentation ownership and synchronization |
| SPECIFICATIONS/PROJECT-WORKFLOW-HANDBOOK.md | same | nine-stage gates and evidence |
| SPECIFICATIONS/PROJECT-WORKFLOW-AND-GOVERNANCE.md | same | continuity policy without duplicate normative owners |
| SPECIFICATIONS/MULTI-AGENT-GIT-WORKFLOW.md | same | isolated branches, worktrees, ports and PR |
| SPECIFICATIONS/ARCHITECTURE-GOVERNANCE.md | same | reuse and architecture decisions, no React assumptions |
| SPECIFICATIONS/CROSS-DOMAIN-INTEGRATION-CONTRACT.md | same | consumer impact and ownership |
| SPECIFICATIONS/README.md | same | object hierarchy and layers |
| SPECIFICATIONS/Bugs/README.md | same | mirrored defect lifecycle |
| SPECIFICATIONS/pages/** | deferred until object audit | no donor product objects |
| QA/README.md | same | five-layer navigation |
| QA/01-strategy-and-quality-gates/README.md | same | quality gates |
| QA/01-strategy-and-quality-gates/OBJECT-TEST-CASE-CREATION-WORKFLOW.md | same | requirements to cases |
| QA/01-strategy-and-quality-gates/INDEPENDENT-CASE-REVIEW-PROCEDURE.md | same | independent case review |
| QA/02-automation-architecture/README.md | same | automation scope |
| QA/02-automation-architecture/ARCHITECTURE-BLUEPRINT.md | same | levels and interfaces |
| QA/02-automation-architecture/RUNNER-AND-INTEGRATION-DECISIONS.md | same | decision criteria, no runner selection |
| QA/02-automation-architecture/COURSE-ADOPTION-MATRIX.md | deferred | donor-specific learning material |
| QA/03-coverage-and-traceability/README.md | same | evidence chain |
| QA/03-coverage-and-traceability/TRACEABILITY-AND-READINESS-CONTRACT.md | same | readiness and stale evidence |
| QA/03-coverage-and-traceability/OBJECT-READINESS-SHEET-OPERATING-CONTRACT.md | same | field ownership, no external workbook |
| QA/04-test-data-and-environments/README.md | same | synthetic fixtures and isolation |
| QA/05-reporting-and-evidence/README.md | same | immutable execution evidence |
| INITIATIVES/README.md | same | direction navigation |
| INITIATIVES/INITIATIVE-WORKFLOW.md | same | lifecycle, approvals and closure |
| INITIATIVES/DEVELOPMENT/README.md | same | development registry |
| INITIATIVES/QA/README.md | same | QA registry |
| INITIATIVES/{DEVELOPMENT,QA}/historical initiatives | excluded | no donor history |
| 00-product through 13-decisions | domain navigation retained | donor product content excluded; create actual contracts from target evidence |

## Deviations and remaining checks
Repository-local Object Registry is a proposed substitute for an unconfigured external workbook. Template directory is a proposed reusable adaptation; exact donor template placement still requires comparison. Legacy target documentation remains untouched pending reconciliation. Substantive comparative remediation covered all eleven governance blocks; at ac9adb7f643e2d254fa8c4f88083d9ba6c94ee7a, 58 added Markdown files, 102 commits, all patches available, 112 relative file links with zero missing paths, zero pattern-scan hits. Anchor/external link and semantic confidentiality checks remain incomplete. Exhaustive clause-level equivalence is not independently established. No claim of closed REVIEW-001/002/007/021/022. No tests, deployments or migrations performed. Next: independent comparative re-review, including proposed registry/template deviations.
