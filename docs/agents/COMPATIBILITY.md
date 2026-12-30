# Agent compatibility

Audited 2026-12-30. Open the repository root as the workspace. [AGENTS.md](../../AGENTS.md) is the canonical project context. [SKILLS.md](SKILLS.md) links the registry and current installation evidence.

| Client | Project instructions | Local evidence |
| --- | --- | --- |
| Codex | Native `AGENTS.md`. Repo-local skills use `.agents/skills/`. | Active Codex session. Relevant bundled skills were inspected. [Codex guidance](https://developers.openai.com/blog/skills-agents-sdk) |
| Claude Code | [CLAUDE.md](../../CLAUDE.md) imports `AGENTS.md` by relative path. Use the Skills CLI's Claude Code target to expose shared skills in `.claude/skills/`. | `claude --version` returned 2.1.358. Context import is documented and a fresh session was beyond this check. [Claude instructions](https://code.claude.com/docs/en/memory), [Skills CLI commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) |
| OpenCode | Native `AGENTS.md` discovery. | Binary is on PATH. `opencode --version` hit `EPERM` writing its user log and an interactive launch remains unverified. [OpenCode instructions](https://opencode.ai/docs/instructions/) |
| Qwen Code | Current versions read `AGENTS.md` alongside optional `QWEN.md`. | CLI was absent from PATH. Older versions can set their local `context.fileName` setting to `AGENTS.md` or use the manual fallback. [Qwen memory](https://github.com/QwenLM/qwen-code/blob/main/docs/users/features/memory.md), [configuration](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/settings/) |
| Mistral Vibe | Native `AGENTS.md` in trusted folders. | CLI was absent from PATH. [Vibe agent instructions](https://docs.mistral.ai/vibe/code/cli/agents) |
| Google Antigravity | Current docs recommend native `AGENTS.md` for workspace-wide rules. Path-specific rules can live in `.agents/rules/` when needed. | CLI was absent from PATH. GUI installation and discovery remain unverified. [Antigravity rules](https://antigravity.google/docs/rules/) |
| Gemini CLI | [GEMINI.md](../../GEMINI.md) imports `AGENTS.md`. Inspect loaded context with `/memory show`. | CLI was absent from PATH. [Gemini context](https://geminicli.com/docs/cli/gemini-md/) |

For an unsupported or older client, begin the session with “Read the root AGENTS.md, docs/roadmap/STATUS.md and docs/agents/HANDOFF.md before working.” Use relevant project skill files on demand after reviewing their source. Follow the client's trust prompts and permissions.

After a project skill installation, use `skills list --json` to confirm per-client discovery and inspect one known skill in a fresh session for each installed client. Use the CLI copy mode when a client requires its own path and Windows links are unavailable. Preserve one canonical source with generated or managed client copies.
