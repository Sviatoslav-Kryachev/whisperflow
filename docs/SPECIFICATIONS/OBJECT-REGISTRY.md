# Object Registry

## Identity contract
Register evidence-backed objects only. Module prefixes are unique and approved before allocation. IDs use <MODULE>-P## (page), M## (modal), D## (drawer/detail), F## (flow). Allocate the next unused number within module/type; never recycle IDs. Display names may change without changing identity. Shared non-UI objects require an explicitly documented type convention.

## Registry fields
| Object ID | Name | Module/type | Parent ID | Canonical spec path | Lifecycle status | Evidence revision | Owner | Updated |
|---|---|---|---|---|---|---|---|---|

No objects registered yet; inventory and PO confirmation pending. Empty registry is not evidence that the application has no objects.

## Registration and maintenance
Audit existing routes, interactions and business boundaries; deduplicate candidates against this register. Establish parent/child relations and canonical ownership; approve scope and allocate ID before creating the canonical folder. Link the object README and its lifecycle summary. Record renamed, moved, archived or superseded objects without reusing IDs; update inbound references and retain history. Do not cascade deletion of related records.

The registry indexes identity, not detailed requirements or test execution. Object README owns lifecycle evidence; [QA readiness](../QA/03-coverage-and-traceability/OBJECT-READINESS-SHEET-OPERATING-CONTRACT.md) owns readiness projection; [Bugs](Bugs/README.md) owns defects. Synchronize identity and canonical paths after accepted changes; record discrepancies and Sync Pending when an external projection is unavailable. No external workbook is currently established by this document.
