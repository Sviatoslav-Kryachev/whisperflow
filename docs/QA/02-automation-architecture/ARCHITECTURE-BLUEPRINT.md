# QA automation architecture blueprint

Status: proposed design; no runner or infrastructure approved.

## Layers and ownership
Object specs own requirements and canonical cases. QA initiatives own execution plans and results. This directory owns cross-object automation conventions. Executable tests own assertions and fixtures; readiness is a derived evidence projection. Avoid duplicate tests merely to inflate coverage.

Candidate layers: unit tests for pure processing and validation; API/contract tests for authentication, upload, task state and exports; integration tests for persistence and transcription boundaries with synthetic audio; browser tests for user-visible workflows; limited performance checks with controlled audio duration and resource budget. Actual coverage and package layout require baseline audit.

## Test design
Map each automated check to reviewed canonical TC IDs with object ID, level, owner and eligibility. Use semantic accessible locators before stable test IDs; isolate page/component interaction helpers from assertions. Use deterministic factories, disposable fixtures, explicit clients and environment guards. No personal data, live external APIs or paid compute by default. Separate model-quality benchmarks from deterministic functional assertions.

## Evidence and CI
Capture run ID, revision, dependency versions, environment, case mapping, actual outcomes and redacted artifacts. Keep CI opt-in until runner, resource limits, fixture isolation and retention are approved. Preserve existing checks; no migration or installation authorized. See [runner decisions](RUNNER-AND-INTEGRATION-DECISIONS.md).

## Candidate structure and mapping
Subject to stack audit, separate executable unit, API and browser tests from page/component interaction adapters, fixtures, deterministic factories, clients, environment guards and setup. Do not relocate existing tests before compatibility review. Machine-readable mapping includes objectId, testCaseIds, testLevel, status and owner; validate missing, ambiguous and draft-only IDs. Prefer accessible roles/labels and scoped stable selectors; avoid positional CSS. Interaction adapters encapsulate actions, assertions remain in tests except scoped invariants. Isolate temporary authentication by environment, role and identity; never commit credentials. Record run ID, SHA, environment, case IDs, timestamp, outcome and artifacts. Open decisions: package boundary, runner, versions, CI, retention, pilot and legacy mapping. Course-specific adoption matrix is not applicable until a target training reference is approved.
