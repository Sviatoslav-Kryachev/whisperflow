# Multi-Agent Git Workflow

## Isolation and ownership
A branch is a Git history line; a worktree is a checkout; runtime environment is configuration/data/process isolation; port is a network endpoint. None substitutes for another. Assign one owner per worktree and coordinate shared files. Use docs/<initiative>-<slug>, feat/<initiative>-<slug>, fix/<bug>-<slug> or qa/<initiative>-<slug>. Record branch, baseline, worktree and runtime assignment in TASK. Remote-only agents report local state unavailable.

## Start gate
Verify main and target branch SHA, open PRs, current TASK and authorization. Locally inspect git status, worktrees, disk and running services. Preserve unrelated dirty files; do not stash, overwrite or clean another agent's work without permission. Use isolated temporary ports and synthetic data; never stop user-managed services.

## Work and publication
Keep changes scoped, inspect diff and stage explicit paths. Do not commit credentials, real recordings, databases or generated runtime artifacts. Commit/push only within authorization. Before PR, verify base/head, changed paths, dependencies and actual checks. Describe scope, non-goals, evidence, limitations and required review. Use draft until ready. No agent attribution in commits.

## Conflicts and concurrency
If HEAD changes unexpectedly, stop writes and inspect the new revision. Never force push or discard unrelated changes. Reconcile conflicts with the owning agent and PO if scope changes. Revalidate affected contracts and tests after rebase or merge; previous review applies only to its pinned revision. Preserve unresolved local work and report its location without destructive cleanup.

## Review and completion
Follow [Handbook](PROJECT-WORKFLOW-HANDBOOK.md) for independent review and [initiative workflow](../INITIATIVES/INITIATIVE-WORKFLOW.md) for closure. Verify exact reviewed HEAD and current base immediately before authorized merge. A PASS is not merge authorization. Deployment and migration require separate GO. After authorized completion verify remote state, record resulting SHA and preserve worktrees until cleanup is separately permitted. Stop only temporary processes you own.
