# LocalSber first-run setup

Run these steps on each host where Orca will launch an agent. Start with Codex and follow the Claude Code steps if you use that agent. Project rules live in [AGENTS.md](AGENTS.md).

## Workspace layout

Keep Orca and the Orchestrator open in the primary LocalSber checkout. Use `git worktree list` to locate it if the current session opened in a linked worktree. The primary checkout on this host is the existing LocalSber workspace root.

Create `projects/` there if needed. Connect each project in its own subdirectory under that root. Git ignores `projects/`, so a linked LocalSber worktree has a separate directory tree and will not contain these checkouts. If projects appear missing after a switch, return to the primary LocalSber checkout before connecting or cloning anything. Adding a project does not require switching the LocalSber branch or creating another LocalSber worktree.

### Updating the LocalSber workspace

Update LocalSber itself only when workspace maintenance is explicitly requested. Finish or pause active project work first. Check the LocalSber branch, upstream, and working tree, then review incoming changes to instructions, launchers, and ignore rules before applying them in the primary checkout. Preserve local changes, `projects/`, `.env`, and `repository-policies.local.md`. After the update, verify the projects are still accessible, the local files are still ignored, and the affected launchers work from the same root.

## 1. Install Orca and sign in to your agent

On Ubuntu x86-64, download `orca-linux.AppImage`, make it executable, and launch it. In Orca, open the existing `LocalSber` project or add the folder if setting up a new host. [Orca installation guide](https://github.com/stablyai/orca/blob/main/docs/site/content/docs/install.mdx)

If `codex --version` fails, install Codex. Run `codex` from the workspace and sign in. If you use Claude Code, install it with its official Linux installer, launch `claude`, and sign in. [Codex CLI](https://learn.chatgpt.com/docs/codex/cli) · [Claude Code setup](https://code.claude.com/docs/en/setup)

```bash
# Codex
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# Claude Code, if needed
curl -fsSL https://claude.ai/install.sh | bash
```

### Verify GitHub CLI access

From the terminal Orca will use, run `gh --version`. If the command is missing, [install GitHub CLI](https://github.com/cli/cli/blob/trunk/docs/install_linux.md). Sign in with your own GitHub account on each machine using `gh auth login --hostname github.com --web` if needed. [GitHub CLI login](https://cli.github.com/manual/gh_auth_login)

```bash
gh auth status --hostname github.com --active
gh api --hostname github.com user --jq .login
gh api --hostname github.com repos/OWNER/REPO --jq .permissions
```

Confirm that the login matches your GitHub account. Replace `OWNER/REPO` and repeat the repository check for LocalSber and each project with a GitHub remote. The CLI credential must cover the access your account already has for this workflow, including private repository access, branch pushes, and pull request actions where your account permits them. GitHub still enforces organization SSO, repository roles, and branch rules. If access is missing, check whether `GH_TOKEN` or `GITHUB_TOKEN` is overriding your login, authorize organization SSO where required, and use `gh auth refresh --hostname github.com --scopes SCOPE` for any missing OAuth scope. If Git uses HTTPS, run `gh auth setup-git --hostname github.com` to use the same account for Git operations. [Authentication status](https://cli.github.com/manual/gh_auth_status) · [Refresh scopes](https://cli.github.com/manual/gh_auth_refresh) · [Git credential setup](https://cli.github.com/manual/gh_auth_setup-git)

### Git delivery and secret hygiene

Install [Gitleaks CLI](https://github.com/gitleaks/gitleaks#installing) on hosts that commit or push. Run these commands from the root of the repository being delivered. Each project under `projects/` has its own Git history and needs its own scan.

```bash
git diff --cached --check
gitleaks git --staged --redact .
```

Stage only task-owned files or hunks, review the staged diff, and repeat the checks whenever it changes. Before an authorized push, inspect the destination and outgoing commits, then run `gitleaks git --redact .`. Verify the remote ref after pushing. On a timeout, read the remote state before repeating a write.

Keep credentials out of Git, shell command arguments, agent messages, tracker history, and attachments. Put only empty values or placeholders in examples. If Gitleaks reports a finding or fails to run, resolve it before the commit or push. Share only redacted findings. If a real secret already reached a remote, notify its owner to revoke or rotate it. History cleanup requires a separate coordinated decision. [Gitleaks usage](https://github.com/gitleaks/gitleaks#usage)

## 2. Turn off agent memory and set the status line

Put **context remaining (%)** first in every agent terminal’s status line. Show the assigned role when the agent exposes it or the session has been named for that role.

For Codex, merge this into the active `~/.codex/config.toml` (or `$CODEX_HOME/config.toml` if set). Add keys to existing tables when they already exist. Codex’s built-in footer has no dedicated role field. Use `/rename Reviewer` (or the assigned role) to display it through `thread-title`. The footer may show a thread ID before you name the session. Use `/statusline` to change the selection. [Codex status-line fields](https://github.com/openai/codex/blob/main/codex-rs/tui/src/bottom_pane/status_line_setup.rs)

```toml
[features]
memories = false

[tui]
status_line = ["context-remaining", "thread-title", "model-with-reasoning", "current-dir"]
```

For Claude Code, merge `"autoMemoryEnabled": false` into `~/.claude/settings.json` and verify it with `/memory`. Run `/statusline show Context N% left first using context_window.remaining_percentage, then Role using agent.name when present, then the model and working directory`. Review the generated script before approving it. Claude supplies `agent.name` when launched with `--agent` or when an agent is selected in settings. [Claude Code memory](https://code.claude.com/docs/en/memory) · [Claude Code status line](https://code.claude.com/docs/en/statusline)

Keep durable project instructions in [AGENTS.md](AGENTS.md) and task handoffs in the workspace. When Claude Code is in use, confirm it loads `AGENTS.md` with `/memory`. On older versions, import it with `@AGENTS.md` from a root `CLAUDE.md`. [Claude Code project instructions](https://code.claude.com/docs/en/memory#agentsmd)

## 3. Install skills and connect MCP servers

### Required skills and MCP connections

| Capability | Required for | Verify |
| --- | --- | --- |
| Orca `orca-cli` skill | Agents that operate Orca terminals and workspaces | `orca skills installed` |
| Orca `orchestration` skill | The Orchestrator when dispatching work across Orca Workers | `orca skills installed` |
| Figma MCP or connected Figma app | Tasks that use Figma designs, screenshots, or assets | Read an assigned frame from the agent session and confirm it can access the needed assets |

GitHub operations use [GitHub CLI](#verify-github-cli-access). Orchestrators use the bundled [Task Tracker skill](.agents/skills/task-tracker/SKILL.md) to work with the shared API. A general coding task can start with the required Orca skills alone.

| LocalSber skill | When to use it |
| --- | --- |
| [`commit`](.agents/skills/commit/SKILL.md) | Review staged changes and deliver authorized Git commits or PRs |
| [`tracker-task-hygiene`](.agents/skills/tracker-task-hygiene/SKILL.md) | Write task briefs, acceptance criteria, and evidence-based status updates |
| [`agent-behavior-graph`](.agents/skills/agent-behavior-graph/SKILL.md) | Model agent decisions, retries, handoffs, and recovery |
| [`run-task-waves`](.agents/skills/run-task-waves/SKILL.md) | Coordinate dependent tasks in sequence |
| [`update-instructions`](.agents/skills/update-instructions/SKILL.md) | Capture reusable knowledge or a task checkpoint |

These skills use the existing CLI and API integrations. The source repository supplies workflow instructions and Codex roles without an MCP server configuration. Check tool availability in the agent session where it will be used. The documentation role can use an available documentation MCP or read upstream documentation directly. [AI Learning source](https://github.com/mbk-dev/ai-learning/tree/cae14d5)

### Orchestrator role

Use **Orchestrator** for a session that coordinates work across frontend and backend projects or across multiple agents. The Orchestrator breaks work into tasks, identifies dependencies, tracks blockers and handoffs, and verifies the combined result. When using Orca workers, install the bundled `orchestration` skill with `orca skills install --skill orchestration --local`. In a Codex Orchestrator session, run `/rename Orchestrator` so the role appears in the footer.

At the end of first-run setup, with LocalSber open in Orca, run `bash scripts/start-orchestrator.sh` from the workspace root. The launcher starts a Codex Orchestrator terminal in the shared checkout. Run the same command after closing that terminal to start it again. If the Orchestrator is already open, the launcher reuses it. The new session confirms readiness and waits for instructions.

The Orchestrator uses the [Task Tracker](https://github.com/sber-invest-kz/task_tracker) as the source of truth for tasks and subtasks, issuers, claims, issues, resolutions, history, status, and acceptance. On the tracker host, clone `sber-invest-kz/task_tracker` into `projects/task-queue` and start one shared service with Docker Compose. Configure each Orchestrator with `TASK_TRACKER_URL`, `TASK_TRACKER_TOKEN`, and a distinct `TASK_TRACKER_OWNER` using the workspace [client example.env](example.env). Confirm the service is reachable and your credentials can read tasks before taking work. If access fails, record the blocker and restore access before creating or claiming tasks.

For Orca launches, copy `example.env` to `.env` at the LocalSber root on first setup and fill in the tracker URL and a distinct owner name. The launcher loads these settings before starting Codex. Supply `TASK_TRACKER_TOKEN` through the launcher environment from your credential store or an interactive prompt. Keep the tracker and lease token values out of workspace files and logs. Restart the Orchestrator session after changing client settings.

For Test environment checks, fill in the Sber-Invest Test account variables in the same `.env` from Bitwarden. The account list and rules are in [qa/test-accounts.md](qa/test-accounts.md). The launcher exports them to the agent session, so health-check and the Playwright suites read them from the environment.

Register every task and subtask in the tracker. Use the four-digit ID it returns and include the issuer, project, scope, acceptance criteria, and dependencies. Use the parent ID for subtasks.

Record assignments, branch and checkout details, file scopes, decisions, blockers, issues and their resolutions, verification, handoffs, results, and acceptance in the tracker. Upload task files such as PNGs, screenshots, and design exports as tracker attachments. Record external references such as Figma frames and pull requests as links in the tracker.

### Task intake

1. Before creating a new tracker record or assigning implementation, search the shared Task Tracker for similar requests and potentially conflicting work. Check active and completed tasks, including relevant subtasks and history. Search by project, feature, and affected behavior. For an already registered task, record related task IDs in its tracker history.
2. Inspect the affected project’s current business logic on its integration branch. Check relevant workflows, rules, and tests to see whether a similar feature already exists or the request would change existing behavior. If the tracker or the relevant code is unavailable, report the blocker before proceeding.
3. If either check finds similar work, an existing feature, or a conflict, pause implementation and ask the requester how to proceed. Point to the relevant task IDs or code and explain the overlap or conflict. Record the decision in the tracker before proceeding.

### Reusing Services for paid services

Before implementing a paid service, trace the existing Services application, invoice, and payment confirmation flow, including invoices issued from the operator journal. Record which existing operations the feature will reuse. If a shared operation cannot support the feature, agree on a change to Services with its owner before implementing it.

Use the standard Services application creation operation. Add or extend an operation only when the existing APIs and methods cannot satisfy a concrete requirement. Document the gap before implementing the change.

Services owns invoice issuance, the invoice-to-application link, and provider settlement. The feature uses the original Services application ID to receive verified payment status and perform its own fulfilment, such as sending the result email. Verify that customer checkout and operator-issued invoices for the same application both reach that fulfilment path, and that repeated confirmation does not send duplicate mail.

TaxAudit is the regression example. Task Tracker task `0004` and backend commits `7d930dc6` and `08fb188f` document the move from the original TaxAudit payment path to standard Services payments.

### Queue, branches, and deployment handoff

LocalSber works on one active task at a time across the workspace. Each task has its own Git branch in each affected repository. Use the existing checkout of each affected repository under `projects/`. Switch branches in place and use the same checkout for Workers and subagents. Do not create a new clone or worktree for each task.

1. Claim one eligible task and renew its active lease. Other tasks stay queued. If the requester wants to switch tasks, ask them to confirm whether to finish the current task or pause it. To pause, preserve the working changes on the task branch or in a named stash, record the branch, checkpoint, and blockers in the tracker, stop its Workers, and release its claim. Only then claim the next task. Resume paused work from its recorded checkpoint.
2. In each affected repository, check the working tree for pending changes before switching branches. For a new task, fetch the upstream of the integration branch confirmed in `repository-policies.local.md` and create the task branch from that updated ref in the existing checkout. Use the task ID in the branch name, such as `task/0000`. Record the branch and checkout path in the tracker. If the fetch fails or local changes prevent a safe switch, resolve the blocker before proceeding.
3. Coordinate implementation through successful compilation on the task branch. Record the build command, result, and commit in the task’s tracker history. If compilation fails, record the issue and its resolution before handing off.
4. Once Workers have finished editing the assigned checkouts and compilation succeeds, push the task branch in each affected project and record the pushed branch and commit in the task’s tracker history.
   Follow the repository's pull request merge policy. If the target branch advances before a task merges, update the task branch, coordinate any conflicts with the relevant Workers, and rerun the affected checks.
5. If the task requires deployment, follow the repository's confirmed deployment policy and record the handoff.
6. Complete the tracker task after the required merges and verification are recorded, all subtasks are complete, and all issues are resolved. Include the result and evidence. Once the reviewer confirms acceptance, record their name and acceptance notes in the tracker.

### Repository onboarding and delivery policy

Each repository has its own integration branch, pull request merge policy, and deployment policy. Whenever you connect a repository, ask the requester to confirm all three, even if the repository already has a default branch or a deployment workflow:

- Which branch should task branches start from, and which branch should pull requests target?
- Who may merge pull requests, what approvals and checks are required, and which merge methods are allowed?
- Is deployment enabled? For each approved environment, confirm its source branch, tag, or artifact, who may approve and perform the rollout, and which runbook governs rollout, verification, and rollback.

Record the confirmed answers under the repository's remote identity, such as `OWNER/REPO`, in `repository-policies.local.md` at the LocalSber root. Keep one local copy in the primary LocalSber checkout on each host. Git ignores this file. Keep credentials out of it. If a policy is missing or unclear, ask the requester before taking the affected action. Update the entry when the requester confirms a policy change.

Before merging a pull request or deploying, consult the corresponding entry. When deployment is part of the task, record the target environment, exact revision or artifact, verification results, and any rollback in the Task Tracker. If the repository policy calls for a test handoff, include the test URL and deployed revision.

### Application replacement on every deployment

Follow the repository policy for the source revision, target environment, and approval. On each deployment server, use one permanent directory per project. Reuse that directory for every rollout and rollback. Do not create separate directories for releases or revisions.

Every application rollout uses the following sequence:

1. Build a fresh application image from the approved revision without build cache, using the project's base image. Verify the image before stopping the application. Retain a way to restore the previous version through the repository's rollback procedure.
2. Stop and remove the old application container, then remove its superseded application image. Preserve the database, persistent volumes, and deployment configuration.
3. Create and start a new container from the verified image with the existing deployment configuration and persistent data. Verify the running revision and service health.

### Worker Agent role

The Orchestrator launches a Worker Agent when a task needs implementation. Workers are assigned by task ID and checkout. Their assignment ends after handoff, review, and any requested fixes.

Launch the Worker in the repository’s existing Orca checkout using `bash <LocalSber-root>/scripts/start-codex-worker.sh`. Give it the task ID, project, assigned paths, acceptance criteria, and any relevant tracker history or service documentation. For a task spanning several repositories, the Orchestrator assigns a Worker to each checkout that needs implementation and coordinates the combined result.

For every assigned task, the Worker starts at least one task-specific native Codex subagent. The Worker reviews the result, integrates the work, and reports the task ID, branch, verification results, and blockers to the Orchestrator. Name the Worker session for its role and task ID, for example `/rename Worker Agent - 0000`. Close the Worker session after the Orchestrator accepts the handoff. Keep task history in the tracker and reusable technical knowledge in the project’s version-controlled docs.

#### Subagent handoff and retained knowledge

Workers use Codex’s native subagents for bounded work within an assigned task. Each parent Codex session has up to three open subagents. Role definitions live in [`.codex/agents/`](.codex/agents/) and inherit the parent model and tool permissions. Read-only roles follow an instruction to leave files untouched. For an enforced read-only boundary, use the appropriate parent session permissions.

| Native role | Use |
| --- | --- |
| `localsber_explorer` | Trace existing business logic, entry points, and tests before choosing an implementation |
| `localsber_worker` | Implement and verify one assigned slice |
| `localsber_reviewer` | Independently review the completed diff against acceptance criteria |
| `localsber_docs_researcher` | Verify a version-specific API or dependency decision against primary sources |

Give each subagent the task goal, exact checkout, permitted paths, constraints, acceptance criteria, relevant sources, and expected output. Run independent reads in parallel where useful. Assign one writer per repository checkout at a time and hand off writing access between subagents as needed. Have the reviewer inspect the completed diff after implementation, then independently verify the handoff against the diff and the relevant checks.

Before closing a subagent, the Worker verifies its changes are in the assigned checkout and records the handoff in the tracker or gives the Orchestrator the details to record. Record what changed, decisions and their reasons, how issues were resolved, what was verified, and links to relevant files or artifacts. Close the task-specific subagent sessions after the Worker accepts the handoff.

Save reusable knowledge in the owning service’s version-controlled documentation before handoff. Update existing docs for lasting information such as interface contracts, architectural decisions, recurring failure modes, and build or verification commands. Link to those docs from the task record. For the next task, the Worker gives fresh subagents the current service docs and relevant past task records so agent memory can stay off.

To verify role discovery after a launcher or Codex change, use a fresh Worker session and explicitly ask `localsber_explorer` to read a project README and return one file and line reference. Check the returned reference and close the subagent. This smoke check covers the Explorer path. Verify the other roles on an appropriate task. [Source guide](https://github.com/mbk-dev/ai-learning/blob/main/docs/codex-native-subagents.md) · [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

#### Implementer role

Use the Codex [Implementer agent](.codex/agents/implementer.toml) for assigned IT tooling, maintenance changes, and bug fixes. A Worker or the Orchestrator can delegate a scoped fix to the `implementer` agent with the task ID, checkout, and owned paths. The Implementer makes and verifies the fix in the assigned checkout and reports back to the assigning agent.

#### File ownership and interfaces

- The Orchestrator records the files and directories assigned to each Worker for the task. Each path has one owner during the task, including shared files. Before parallel work starts, confirm that the assigned paths do not overlap and record the boundaries in the tracker.
- Each Worker edits its assigned paths. When delegating to subagents, the Worker gives each subagent a distinct file scope within the task. If a change is needed in another Worker’s files, request it from that owner through the Orchestrator. The owner makes the edit or agrees to a handoff before work begins.
- Backend services integrate through their documented interfaces, such as an API, event schema, or service contract. When an interface must change, its owner and the affected Workers agree on the contract and update order before implementation.
- Frontend Workers coordinate through component props, shared types, or the API client as appropriate. The owner of a shared component or file handles coordinated changes to it.

From the project root, preview and install Orca’s bundled project skill. Use `orca skills list` to see other available skills. If your Linux terminal exposes the CLI as `orca-ide`, use that name in these commands. [Orca CLI skills](https://github.com/stablyai/orca/blob/main/docs/site/content/docs/cli/skills.mdx)

```bash
orca skills install --skill orca-cli --skill orchestration --local --dry-run
orca skills install --skill orca-cli --skill orchestration --local
```

Use `codex mcp list` or `claude mcp list` to check MCP servers configured in the terminal agent. For a connected app, verify access from the session that will do the work. Add other integrations when a task calls for them. Store tokens in the provider’s credential store or environment variables. [Codex MCP](https://developers.openai.com/codex/mcp) · [Claude Code MCP](https://code.claude.com/docs/en/mcp)

## 4. Verify in Orca

Open a fresh agent terminal in LocalSber and ask the agent to summarize the rules in `AGENTS.md`. After the first response, verify that the footer shows the percentage of context left and that any assigned role appears using the method above. For Codex, run `codex features list` from the workspace and confirm `memories` is `false`. For Claude Code, check `/memory` for **off**. If MCP servers were added, list them again and confirm that the intended tools appear in the new session.

LocalSber has no application dependencies or build commands yet. When those are added, record the manual commands here before wiring any recurring workspace setup into `orca.yaml`.
