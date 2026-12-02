# Project Workflow, Governance & Continuity Manual

## Authority and identity
WhisperFlow is a transcription application. The repository and its verified revision define the technical baseline; approved specifications define intended behavior. Neither historical deployment notes nor an executor's report proves current operation. Life Control is an organizational reference only.

## Operating responsibilities
The PO owns product scope, consequential architecture choices, priorities and acceptance. The coordinator maintains the canonical registers, resolves evidence conflicts and prepares scoped work orders. The executor implements only authorized TASK scope and records actual results. An independent reviewer examines pinned evidence without modifying the reviewed work. Roles may share tooling but independent review must not be self-approval.

## Continuity procedure
Use [handoff](../PROJECT-CONTINUITY-HANDOFF.md) and [onboarding](PROJECT-ONBOARDING.md) to recover state. Classify claims as verified, reported, historical, proposed or unknown. If documents disagree, identify their revisions, owners and approvals; do not silently select the convenient version. Ask the PO only about material unresolved decisions or permissions. Record approved changes in their canonical owner and link the decision from the initiative.

## Design and execution
The [Handbook](PROJECT-WORKFLOW-HANDBOOK.md) owns lifecycle stages. Audit existing behavior and reusable components before proposing changes. Stable identities are independent of labels. Separate canonical stored facts from derived views. Protect existing consumers, historical meaning, access boundaries and explicit user consent. Do not introduce hidden external processing, destructive deletion or paid services. Data retention and deletion behavior require explicit product and privacy decisions.

For uncertain consequential architecture, prepare identical context-complete research prompts for independent advisers, compare evidence and disagreements, and submit one justified proposal to PO. External advice is not approval. For UI work, inspect actual existing visual references; preserve shared conventions, accessibility, responsive behavior and localization. Approve architecture before mockups, and obtain visual approval before freezing implementation contracts. Record approved mockup provenance and link tests to it. Never send real recordings or transcripts to research tools.

## Delivery and recovery
The [Git workflow](MULTI-AGENT-GIT-WORKFLOW.md) owns branch isolation and publishing. The [initiative workflow](../INITIATIVES/INITIATIVE-WORKFLOW.md) owns TASK, RESULT, phase transitions and closure. An implementation order must pin revision, scope, non-goals, approved contracts, evidence requirements and permission boundaries. Preserve unrelated work and user-managed services. Report actual checks and failures; unavailable checks remain NOT RUN. Acceptance, merge, deployment and operational verification are distinct gates.

## Maintenance
This manual owns continuity principles, not duplicated stage tables or product requirements. Update its links when canonical owners change. Never copy donor infrastructure, historical initiatives, personal records or credentials. A new chat must recover current facts through the handoff rather than append a second competing status ledger.

## Design continuity and disagreements
Preserve approved architecture, visual references and decision provenance. Distinguish current authoritative requirements from historical snapshots. When sources disagree, identify exact owner, revision, competing statements and affected consumers; recommend a scoped resolution to PO, never silently rewrite an approved contract. Product, UI, technical and test layers remain separate authorities for their respective responsibilities. The Handbook owns lifecycle procedure; Architecture Governance owns reuse; Git Workflow owns isolation and publication.

## Research and visual acceptance
For consequential uncertainty use the Handbook research protocol; preserve independent findings, synthesis and PO decision. Design candidate mockups only after applicable business and architecture decisions; approved visuals require explicit acceptance and versioned reference. Preserve approved actions, semantics, field order and states. Verify implemented UI against reference and behavior with actual evidence; do not equate static image with implementation. Demo/start/filled states are considered where applicable using synthetic data, not a requirement to invent demo modules.

## Durable continuity
At takeover reconcile current published baseline, active task/PR, approved decisions, object/initiative evidence, dependencies and blockers. Historical current-state prose is not a live queue. Record next permitted action and separate GO; follow the continuity handoff. Use concise factual reports, concrete decision requests and proportionate checks. No donor domain model, design constants, environment or implementation tool is adopted by this manual.
