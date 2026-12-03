---
name: tracker-task-hygiene
description: Draft or refine LocalSber task briefs, acceptance criteria, dependency records, and completion summaries.
---

# Maintain actionable Task Tracker records

Use the [Task Tracker skill](../task-tracker/SKILL.md) for API operations. Follow [task intake](../../../setup.md#task-intake) before creating a record or assigning implementation. Compare active and completed work and the existing business behavior. Ask the requester when overlap, conflict, or a material gap remains.

Write a brief that describes the expected outcome, current behavior and evidence, scope and exclusions, dependencies, and acceptance criteria. Each criterion specifies observable behavior and how to verify it. For a bug include the relevant environment, trigger, actual result, and expected result. Use tracker parent and dependency fields when applicable.

For delegation, include the task ID, exact repo/worktree and base revision, editable paths, operation limits, useful links, and the expected handoff. The brief itself does not grant new permissions.

Record changes in scope, blockers, decisions, and evidence as they arise. The current API keeps the initial description and supports append-only events. Record approved amendments as dated decisions with the current criteria and tell the Worker which decision supersedes the original scope. Keep credentials and private claim tokens out of events and attachments.

Check acceptance criteria against evidence before recording completion. Distinguish verified, merged, deployed, and accepted states. Keep unresolved work visible, and record acceptance only after the designated reviewer confirms it. A request for a draft stays a draft until the requester authorizes a tracker update.

Adapted from [AI Learning task hygiene](https://github.com/mbk-dev/ai-learning/blob/cae14d5/skills/tracker-task-hygiene/SKILL.md).
