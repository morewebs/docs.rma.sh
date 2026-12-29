---
title: Start a Codex worker from Claude Code
description: Let Claude Code hand a task to Codex inside RMA, in its own worktree, and review the result. The prompt to use, where to watch, and what to do if it fails.
---

# Start a Codex worker from Claude Code

Claude Code can give a task to Codex, wait for its report and review what it did. The Codex chat is then a **worker** of the Claude Code chat.

You need both Apps installed and signed in on the same computer, and a project in a git repository.

1. If the worker needs your latest changes, commit them. Its copy of the project starts from the last commit.
2. Start a chat with Claude Code in the project.
3. Send this, with your own task:

   ```text
   Start one RMA team worker on the Codex app, in its own git worktree, with this independent task: write tests for the discount rules in src/checkout. Wait for its report, then review its diff.
   ```

4. A **Workers** bar appears on the chat. Select the worker to watch it beside the main chat.
5. If the worker asks for permission, answer in the worker's own chat.

When Codex is done, its last message goes to Claude Code as a report. The changes are on the worker's own branch. Ask Claude Code to merge them, or [open a pull request](/guides/pull-request) from the worker's chat.

It works the other way round too: Codex and OpenCode can lead, and any App you have can be the worker.

## If no worker starts

- **Claude Code does the task itself, or uses its own subagents:** say "RMA team worker" and "on the Codex app" in your prompt, as above.
- **It says that it has no such tool:** turn on [**Settings > Worker chats > Let chats start worker chats**](/reference/settings#worker-chats), and turn off **Settings > Apps > Use Apps without RMA's tools**. Then start a new chat.
- **Codex can't start:** see [An App is missing or signed out](/guides/app-missing-or-signed-out).
- **The limit is reached:** [stop a worker](/guides/stop-workers), or raise the limit under **Settings > Worker chats**.

## Next

- [How agent teams work](/learn/agent-teams)
- [Stop or clean up a worker](/guides/stop-workers)
