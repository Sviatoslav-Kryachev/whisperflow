# QA architecture

Five connected layers: object specifications own canonical cases; QA initiatives own execution plans/results; this directory owns reusable methods; executable tests (when approved) own automation; readiness projection summarizes verified evidence.

- [Strategy and gates](01-strategy-and-quality-gates/README.md): [case creation](01-strategy-and-quality-gates/OBJECT-TEST-CASE-CREATION-WORKFLOW.md), [independent review](01-strategy-and-quality-gates/INDEPENDENT-CASE-REVIEW-PROCEDURE.md).
- [Automation](02-automation-architecture/README.md): [blueprint](02-automation-architecture/ARCHITECTURE-BLUEPRINT.md), [runner decisions](02-automation-architecture/RUNNER-AND-INTEGRATION-DECISIONS.md).
- [Coverage](03-coverage-and-traceability/README.md): [traceability](03-coverage-and-traceability/TRACEABILITY-AND-READINESS-CONTRACT.md), [readiness projection](03-coverage-and-traceability/OBJECT-READINESS-SHEET-OPERATING-CONTRACT.md).
- [Test data and environments](04-test-data-and-environments/README.md).
- [Reporting and evidence](05-reporting-and-evidence/README.md).

No test execution, dependency installation or CI changes are authorized by this index. Do not confuse reviewed cases, automated checks, actual runs and PO acceptance.
