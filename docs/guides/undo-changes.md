---
title: Undo what an agent changed
description: Put your files back to how they were before an agent's turn in RMA, with or without rewinding the chat. What an undo covers and what it can't bring back.
---

# Undo what an agent changed

RMA records your files before each turn, so you can put them back.

You need:

- a project in a git repository
- the computer that runs the chat. You can't undo from another device
- a chat that isn't working. Stop it first if it is

**Warning:** this overwrites files, including changes you made yourself after that turn. Commit or copy what you want to keep.

1. In the chat, type `/` and choose **Revert turn**.
2. Under **Snapshot turn**, choose the turn to undo. The files go back to how they were before it, so later turns are undone too.
3. Choose what goes back:
   - **Revert files only:** the chat keeps its messages. The agent doesn't know that the files changed, so tell it.
   - **Revert files and rewind chat:** the messages from that turn on go too. This works only in chats you haven't synced.
4. Confirm.

If the files changed after that turn, RMA lists them first. Select **Keep local edits** to stop. To go ahead, tick **Override local edits and revert** and select **Confirm overwrite and revert**.

## What an undo doesn't cover

- **Anything outside the files:** a sent email, a pushed commit, a changed database.
- **Files RMA has no copy of.** If an undo would delete one for good, RMA refuses and names it. Move it somewhere else and try again.

## If you can't undo

- **"No turn snapshots are recorded for this chat yet":** the chat hasn't finished a turn, or its folder isn't in a git repository.
- **The chat is synced and you want to rewind it:** undo the files only, then select **Edit in a new chat** under an earlier message.
- **You want one file back, and not the whole turn:** ask the agent, or use git.

In a terminal, [`rma-cli chat revert`](/reference/rma-cli#undo-and-fork) does the same.

## Next

- [How RMA keeps chats apart](/learn/worktrees-and-changes)
- [Turn a chat into a pull request](/guides/pull-request)
