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

## Integrated main and runtime evidence
Remote main is integrated truth; local main may lag. No direct pushes to main. Check actual branch protection before claiming enforcement. Assign explicit verified-free ports to active environments, not agents or pages; reserve a main port only after target-specific approval. Never silently switch ports or stop another process. Visual evidence identifies full URL, port, worktree, branch, HEAD, viewport and locale. After authorized merge verify merged state and resulting remote SHA; synchronize clean dependent worktrees only when ancestry permits, protect dirty files and verify served revision before claiming local integration.

## Recovery and publication details
Inspect status, worktree list, divergence and shared-file dependencies before operations. Preserve tracked, untracked and deleted files; branch refs alone do not preserve uncommitted changes. Recovery copies and exact scoped authorization precede restoration or cleanup. Compare actual changes and ancestry after cherry-picks; do not blindly replay or pull. Review shared configuration and localization at hunk level. Stage explicit paths/hunks and inspect staged diff. PR records base/head, object/scope, shared consumers, state coverage, visual evidence, checks not run and legacy migration plan. Visual, architecture and QA acceptance are distinct. Commit, push, PR readiness, merge and cleanup are separately authorized unless explicitly delegated together.

## Consequential Git operation report
Before consequential operations explain in plain Russian what, why, affected files/refs, recovery and loss risks. Final handoff records branch/worktree, base/head, commits, changed files, actual checks, unresolved issues, status, push/PR/merge state, runtime URL if relevant and other-worktree impact. Do not copy donor port assignments or historical checkpoints.
