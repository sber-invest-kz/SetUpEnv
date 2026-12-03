---
name: commit
description: Prepare LocalSber Git commits, review staged changes, validate authorized pushes, or prepare pull requests.
---

# Deliver Git changes

1. Identify the repository, branch, task, integration target, and authorized delivery step. Use its assigned Orca worktree and project rules. A local commit, push, PR, merge, and rollout each have their own scope.
2. Read `git status --short --branch`, the working diff, and the staged diff. Keep existing work intact. Stage explicit task paths or hunks. If the index mixes work you cannot separate safely, leave it intact and use an isolated task worktree or ask for the ownership decision.
3. Run relevant checks. Review `git diff --cached`, run `git diff --cached --check`, and scan the staged changes with `gitleaks git --staged --redact .`. Repeat the staged review and scan when the index changes. Treat a scan failure or finding as a blocker and follow the [Git hygiene rules](../../../setup.md#git-delivery-and-secret-hygiene).
4. Make a coherent commit and verify its SHA and contents. For an authorized push, verify the exact remote, branch, outgoing commits, and any deployment trigger. Scan local history with `gitleaks git --redact .`, push without overwriting remote history, and verify the remote ref. If a push or PR request times out, read the remote state before retrying.
5. If preparing a PR, check for one with the same head and base. Update it within scope or use the target repository’s PR process. Report which checks passed and the actual commit, remote, and PR state.

Adapted from the [AI Learning commit workflow](https://github.com/mbk-dev/ai-learning/blob/cae14d5/skills/commit/SKILL.md).
