---
title: Move a chat to another machine
description: Continue an RMA chat on another of your computers or servers, with its project and unsaved changes. What goes along and what stays.
---

# Move a chat to another machine

Take a chat from your laptop to a server that stays on, or back, and go on where you were.

Before you start, both machines must be online with RMA 0.6.29 or later, and the App must be installed on the other one. No turn may be running in the chat.

1. Open the chat's menu and select **Move to another machine**.
2. Choose the machine. RMA shows the folder the chat will work in, what goes along and what stays.
3. Select **Move to** that machine.

You can close the window. The chat stays where it is until it has arrived. If something goes wrong before that, nothing has changed.

## What goes along

- the conversation
- the project, if it is a Git repository, with commits the other machine doesn't have, changed files and new files

If the project is on the other machine already and is in use or has changes of its own, the chat gets a [worktree](/learn/worktrees-and-changes#worktree) there, and that folder stays as it is.

## What stays

- **Files that Git ignores**, such as `.env` and `node_modules`. Install or copy what the project needs. You can [copy files between machines](/guides/machine-files#move-files-between-machines).
- **Sign-ins.** If the App isn't signed in on the other machine, sign in there after the move.

The agent goes on from the conversation as it is written in the chat.

## Afterwards

The old chat stays as a copy to read, with a link to the new one. To go on there after all, select **Continue here instead**. You then have two chats.

A private chat becomes visible on all your devices once it moves.

## If it doesn't move

| What you see | What to do |
| --- | --- |
| The App isn't installed there | Install it on the machine's page, then select **Try again**. |
| The machine needs a newer RMA | [Update it](/guides/update-machines). |
| **It may be on** the machine **already** | The connection dropped at the end. Wait until the machine answers. **Continue here** ends the wait, and there may then be two chats. |

Workers, bots' chats and chats shared with a team can't move.
