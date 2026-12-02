# WhisperFlow documentation

## Start here
Read [AGENTS](../AGENTS.md), [Universal Onboarding](SPECIFICATIONS/PROJECT-ONBOARDING.md), then [Documentation Governance](SPECIFICATIONS/AGENT-DOCUMENTATION-GUIDE.md), [Workflow Handbook](SPECIFICATIONS/PROJECT-WORKFLOW-HANDBOOK.md), [Git Workflow](SPECIFICATIONS/MULTI-AGENT-GIT-WORKFLOW.md), and the applicable domain contracts. This index owns navigation, not product behavior.

## Domain ownership
| Domain | Owner and scope | Creation rule |
|---|---|---|
| [00-product](00-product/README.md) | Product vision, scope, MVP, principles, roadmap | Add substantive documents when scoped and supported by evidence. |
| [01-frontend](01-frontend/README.md) | Shell, component registry, design, localization, responsive and testability rules | Add substantive documents when scoped and supported by evidence. |
| [02-pages](02-pages/README.md) | Page navigation and module summaries | Add substantive documents when scoped and supported by evidence. |
| [03-shared-core](03-shared-core/README.md) | Reusable business and technical capabilities | Add substantive documents when scoped and supported by evidence. |
| [04-ux](04-ux/README.md) | Cross-page interaction and state conventions | Add substantive documents when scoped and supported by evidence. |
| [05-architecture](05-architecture/README.md) | System, API, authorization and architecture decisions | Add substantive documents when scoped and supported by evidence. |
| [06-data](06-data/README.md) | Data identity, persistence, lifecycle and recovery | Add substantive documents when scoped and supported by evidence. |
| [07-security](07-security/README.md) | Privacy, access, secrets and security policy | Add substantive documents when scoped and supported by evidence. |
| [08-quality](08-quality/README.md) | Product quality requirements and strategy | Add substantive documents when scoped and supported by evidence. |
| [09-operations](09-operations/README.md) | Environment, deployment, cost and operational runbooks | Add substantive documents when scoped and supported by evidence. |
| [10-integrations](10-integrations/README.md) | External interfaces and integration contracts | Add substantive documents when scoped and supported by evidence. |
| [11-analytics](11-analytics/README.md) | Metric definitions and measurement | Add substantive documents when scoped and supported by evidence. |
| [12-future](12-future/README.md) | Nonbinding future concepts | Add substantive documents when scoped and supported by evidence. |
| [13-decisions](13-decisions/README.md) | Approved decisions and rationale | Add substantive documents when scoped and supported by evidence. |

## Permanent governance
- [Continuity handoff](PROJECT-CONTINUITY-HANDOFF.md): recovery and next authorized action.
- [Governance manual](SPECIFICATIONS/PROJECT-WORKFLOW-AND-GOVERNANCE.md): authority and continuity.
- [Specifications](SPECIFICATIONS/README.md): object contracts, four layers and optional backend contract.
- [Object Registry](SPECIFICATIONS/OBJECT-REGISTRY.md): stable identity, not readiness.
- [Bugs](SPECIFICATIONS/Bugs/README.md): mirrored object defect records.
- [QA](QA/README.md): cross-object quality methods, not duplicate test cases.
- [Initiatives](INITIATIVES/README.md): development and QA execution tracking, not normative requirements.
- [Architecture Governance](SPECIFICATIONS/ARCHITECTURE-GOVERNANCE.md) and [Cross-domain contract](SPECIFICATIONS/CROSS-DOMAIN-INTEGRATION-CONTRACT.md): shared architecture and consumer impact.

## Existing documentation
Legacy root-level operational documents and backend notes predate this governance. Treat them as historical or unverified until individually reconciled against actual code and environment. Do not execute their commands blindly. Preserve them until an authorized migration identifies their canonical replacement. No cloud environment or runtime state is implied by their existence.

## Structure and change procedure
Before adding a file, search existing owners and registered objects. Put permanent rules in their domain, object-specific requirements in the canonical object hierarchy, work orders/results in initiative phases, defects in the mirrored Bugs tree. Use stable IDs and relative links. Do not create empty feature folders or fabricate approved specifications. Domain README files are navigation and scope boundaries; detailed product contracts require separate evidence and approval. When moving a document, update inbound links and preserve provenance. Resolve conflicts explicitly before approval.

## Reference adaptation
Life Control is the organizational reference only. Product modules, private records, historical initiatives, local infrastructure and external workbook identifiers are excluded. The foundation audit records mapping and outstanding checks in [P01 result](INITIATIVES/DEVELOPMENT/WF-INIT-001/P01-COMPARATIVE-AUDIT/RESULT.md).
