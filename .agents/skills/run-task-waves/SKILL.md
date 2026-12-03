---
name: run-task-waves
description: Coordinate a LocalSber epic or multi-task rollout with dependencies, sequential execution, acceptance, and recovery.
---

# Run dependent work in waves

Use the tracker for the dependency graph and [setup.md](../../../setup.md) for task intake, branches, Workers, and permitted deployment targets. A dependency is ready when its result is verified and available to the downstream task. Resolve cycles and shared interface decisions before assigning changes.

Select one ready task across the workspace. Assign Workers to the existing repository checkouts for that task and keep one writer per checkout. Before starting another task, follow the completion or requester-approved pause and branch switch procedure in setup.md.

Brief each Worker with the task ID, checkout, base SHA, file scope, acceptance criteria, checks, and expected output. Keep the claim current and retain handles for active execution. Use completion notifications or bounded waits. On interrupted or unknown work, inspect the original task, worktree, and external state before reassigning or repeating any action.

Review actual diffs and check outcomes, integrate accepted results, and rerun the checks that cover their interaction. Unblock only the tasks whose required inputs are verified and available. Record blockers in the active task. Ask the requester whether to pause it before starting another task.

Record task results, remote refs, verification evidence, and remaining work in the tracker. Before closing sessions or switching task branches, verify handoff and preserve relevant artifacts. Escalate an unavailable approval or unknown effect to the Orchestrator.

Adapted from the [AI Learning task waves workflow](https://github.com/mbk-dev/ai-learning/blob/cae14d5/skills/course-run-epic-waves/SKILL.md).
