# Agent handoff

Open [AGENTS.md](../../AGENTS.md), the [master plan](../roadmap/MASTER_PLAN.md) and the [status](../roadmap/STATUS.md). The project is in milestone 0 with a user-provided original [brief](../../Begin.txt). Application scaffolding, dependencies, migration SQL and service credentials belong to later milestones.

The workspace is Windows PowerShell. Node 22.12.0, pnpm 10.34.5 and Git 2.47.0 are available. Docker CLI is present and its Linux engine was unavailable. npm is configured for offline-only access and lacks the Skills CLI in cache. The GitHub connector verified the account but has no create-repository capability. See [compatibility](COMPATIBILITY.md) and the [skill registry](SKILLS.md).

Following product approval, start with milestone 1 and verify dependency/browser access in the implementation environment. Pin compatible versions at implementation time, add the initial shell and CI, then return to the [milestone tracker](../roadmap/MILESTONES.md) for acceptance and verification requirements.
