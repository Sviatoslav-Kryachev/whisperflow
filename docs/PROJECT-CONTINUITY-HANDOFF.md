# Project continuity handoff

Permanent entry point for new coordinators and agents. This document is a navigation contract, not a second live initiative registry.

## Takeover procedure
1. Establish requested role, mode and explicit permission scope. Default to read-only recovery.
2. Read [AGENTS](../AGENTS.md), [documentation index](README.md), [onboarding](SPECIFICATIONS/PROJECT-ONBOARDING.md), [governance manual](SPECIFICATIONS/PROJECT-WORKFLOW-AND-GOVERNANCE.md), [Handbook](SPECIFICATIONS/PROJECT-WORKFLOW-HANDBOOK.md) and [Git workflow](SPECIFICATIONS/MULTI-AGENT-GIT-WORKFLOW.md).
3. Verify remote main, relevant branch, PR head/base, state and review evidence. If local access exists, inspect status, worktrees, services and available disk space without changing them. Otherwise mark local state unknown.
4. Read [Development registry](INITIATIVES/DEVELOPMENT/README.md) and [QA registry](INITIATIVES/QA/README.md). Locate active initiative README, phase brief, approved TASK, latest RESULT and phase-local prompts. Read linked decisions and unresolved findings.
5. Read applicable object contracts via [Specifications](SPECIFICATIONS/README.md), [QA](QA/README.md) and [initiative workflow](INITIATIVES/INITIATIVE-WORKFLOW.md). Resolve conflicting or stale claims by checking canonical owners and exact revisions.
6. Establish last explicit PO decision, accepted result, open blockers and single next permitted action. A merged PR is not phase acceptance. Do not infer GO from a previous agent's plan.
7. Report recovery. Stop before any action outside the current explicit authorization. If a current user instruction already grants scoped execution, continue only within that scope.

## Takeover report template
- Checked date; role and mode:
- Remote main SHA; branch; PR HEAD/base/state:
- Local status/worktrees/services/disk (verified or unavailable):
- Canonical documents and registries read:
- Active initiative and phase:
- Current approved TASK, latest RESULT and prompt links:
- Last PO decision and accepted evidence:
- Open review IDs and blockers:
- Contradictions, historical claims and unknowns:
- Single next permitted action and permission boundary:

## Maintenance
Keep this path stable. Update links when owners move. Live phase status belongs in initiative README, execution evidence in RESULT, product decisions in their canonical specification. Do not copy changing state here or rely on chat memory. Do not include private recordings, transcripts, credentials or local personal paths.
