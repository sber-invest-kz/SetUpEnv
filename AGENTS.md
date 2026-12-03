# LocalSber project rules

For first-run Orca and agent configuration, see [setup.md](setup.md).

- Work from the LocalSber workspace root and check for more specific instructions in the directories you edit.
- Before starting a task, check the shared Task Tracker for similar or conflicting work and inspect the affected project’s existing business logic. If either check finds an overlap or conflict, ask the requester how to proceed. Follow the task intake steps in `setup.md`.
- Work on only one task at a time across the LocalSber workspace. Reuse one working checkout per repository and switch task branches there. Before switching to another task, ask the requester to finish or explicitly pause the current task, then preserve its work and stop its Workers.
- When adding a feature, first inspect and reuse existing APIs, methods, and workflows. Add or extend functionality only when the existing options cannot meet a concrete requirement. Record the gap before implementing the addition.
- Keep changes scoped to the task and preserve existing user changes.
- Use the project's documented setup, build, and test commands once they are available. Run the checks relevant to the change and report any checks you could not run.
- Keep credentials and machine-specific settings out of shared project files.
- Before a commit, review the exact staged diff and run Gitleaks with redaction. Before an authorized push, scan Git history and verify the target and outgoing commits. Follow the Git hygiene procedure in `setup.md`.
- Use the primary LocalSber checkout as the fixed workspace root. Connect repositories under its `projects/` directory and keep Orca pointed at that root. Switch task branches inside the existing checkout of each affected repository. Do not create linked worktrees for tasks. Update LocalSber itself only as an explicit workspace maintenance task, preserving the local projects, configuration, and repository policies.
- When connecting a repository, always ask the requester to confirm its integration branch, pull request merge policy, and deployment policy. Record them per repository in the ignored `repository-policies.local.md`. Follow the repository onboarding steps in `setup.md` and consult the confirmed policy before merging a pull request or deploying.
- Keep exactly one permanent deployment directory per project on each server. Reuse it for every rollout and rollback. Do not keep versioned release directories.
- For every application deployment, build a fresh image without cache from the approved revision and verify it before stopping the running application. Remove the old application container and the superseded application image. Create a new container from the verified image using the existing deployment configuration, database, and persistent volumes. Verify the running revision and service health.
- Review the affected files before handoff and summarize what changed and how it was verified.
