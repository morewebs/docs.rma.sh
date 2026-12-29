---
title: Agent teams
description: Let one agent hand tasks to others, on the same App or a different one, and collect their reports. How leads, workers and reports work in RMA.
---

# Agent teams

A big task fills up one agent's attention, and some parts suit another agent better. In RMA, one chat can start other chats, give each a task, and get a report back.

The chat that hands out work is the **lead**. The chats it starts are **workers**. In RMA, "agent team" always means agents. [**Teams**](/learn/teams) in the sidebar is about people.

## Start a worker

Ask the lead in plain words. [Start a Codex worker from Claude Code](/guides/codex-worker) has a tested prompt.

A **Workers** bar appears on the lead's chat, with every worker and its status. Select a worker to watch its chat beside the lead's.

Claude Code, Codex and OpenCode can lead. They can hand work to any App you have installed and signed in. Teams are tested with those three Apps as leads and workers.

## Reports

When a worker finishes, its last message goes to the lead by itself, as its **report**. The lead doesn't see the rest of the worker's chat unless it asks for it. While the worker runs, the lead can send it more instructions, and the worker can send short notes.

Workers can't message each other unless you allow it.

## Where workers work

A worker shares the lead's folder, unless it gets its own [worktree](/learn/worktrees-and-changes#worktree). Ask for a worktree whenever more than one agent edits files. The worktree starts from the last commit, so commit first if the worker needs your latest changes.

Workers run on the same machine as their lead, unless you ask for another one.

### On another machine

Needs RMA 0.6.29 or later on both machines.

A worker can also run on another of your [machines](/learn/machines-apps-chats#machine), for example to test on Linux while you work on a Mac. Tell the lead which machine to use.

The first time agents want to use a machine, RMA asks you. Your answer holds for every agent on this computer, until you change it under [**Settings > Worker chats**](/reference/settings#worker-chats).

- The worker always gets its own worktree there. It starts from your last commit, so changes you haven't committed don't go along.
- Its work comes back as a branch in your repository, together with its report.
- The App must be installed and signed in on that machine.
- If the machine goes offline, the worker's report arrives when it is back.

## Permission

A worker asks you, and not the lead. Its requests appear in the worker's own chat. It works with the lead's [permission](/learn/approvals#permission-modes), on another machine too. If its App doesn't have that mode, it gets the closest one that allows less.

## Limits

A lead can have 4 workers at a time. Workers can start workers of their own, 2 levels deep, with at most 8 running in all. You can change this under [**Settings > Worker chats**](/reference/settings#worker-chats).

Every worker uses your account's limits for its App, so four workers use them up faster than one.

## Stop and clean up

On the Workers bar:

- **Interrupt** ends the worker's turn and keeps the worker.
- **Stop** ends the worker. You can resume it.
- **Clean** stops the worker and removes its worktree folder. The branch stays.

[Stop or clean up a worker](/guides/stop-workers) says what happens to uncommitted work.

## Race: one prompt, several Apps

A race isn't a team. It sends the same prompt to two, three or four Apps, side by side, so that you can [compare the answers](/guides/compare-apps). The chats don't know about each other.

## Next

- [Local and Cloud](/learn/local-and-cloud)
- [`rma-cli team`](/reference/rma-cli#rma-cli-team), for scripts
