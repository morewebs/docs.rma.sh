---
title: Worktrees and changes
description: Give a chat its own copy of your project on its own branch, read every file it changed, undo a turn, and turn the work into a pull request.
---

# Worktrees and changes

Two agents in one folder overwrite each other's files, and even one agent can leave you with changes you don't want. RMA has a way to keep chats apart, and a way back.

## Worktree

A worktree is a second folder of the same git repository, with its own branch. A chat in a worktree can change files without touching your project folder.

When your project is in a git repository, New chat shows **New worktree**. With it on:

- the chat gets a new folder and a new branch, starting from your last commit
- changes you haven't committed stay in your folder, and the chat doesn't see them
- files that git ignores, such as `.env` or installed packages, aren't in the new folder

A worktree separates files and nothing else. Two chats still share the computer's ports, databases and memory.

## Changes

Type `/diff` in a chat to see the files it changed. Select a line to write a comment on it, and send all your comments to the agent in one message.

Changes that a command or script made aren't in the chat's list. The **Git** side of the same view compares the folder with the last commit, so it shows those too.

On the Git side you can also:

- commit. **Commit all** takes every change in the folder, because RMA can't pick single files
- push the branch
- open a pull request on GitHub. This uses the `gh` command's sign-in on the computer that runs the chat

RMA opens pull requests on GitHub only.

## Undo a turn

In a git repository, RMA records your files before each turn. To go back, type `/` and choose **Revert turn**. Pick the turn, then one of:

- **Revert files only:** the files go back, and the chat keeps its messages
- **Revert files and rewind chat:** the files and the conversation go back together

**Warning:** reverting overwrites the files. If they changed after that turn, RMA lists them and asks before it overwrites them. An undo covers files only. A sent email, a pushed commit or a changed database stays as it is.

## Fork

To try another way without losing the first, start a new chat from an earlier message: select **Edit in a new chat** under one of your messages. The new chat knows everything before that message. The old chat stays as it was.

Both chats use the same folder. A fork copies the conversation and not the files.

## Clean up a worktree

On the Git side of Changes, select **Remove worktree**. The chat moves back to your project folder. RMA refuses while the worktree has uncommitted changes, and lists ignored files before it deletes them. The branch is deleted only if your folder already has all its commits.

## Next

- [Agent teams](/learn/agent-teams), where each worker can have a worktree
- [A chat stopped](/guides/chat-stopped)
