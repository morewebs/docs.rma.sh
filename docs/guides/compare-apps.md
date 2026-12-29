---
title: Send one prompt to several Apps
description: Race a prompt in RMA. Send it to two, three or four Apps at once, such as Claude Code and Codex, and compare the answers side by side.
---

# Send one prompt to several Apps

RMA can send the same prompt to two, three or four Apps and open the answers side by side. RMA calls this a race.

**Warning:** all the chats work in the same folder. If the prompt asks for changes, the Apps overwrite each other's files. Race questions, plans and reviews. To compare changes, see [below](#compare-changes-to-files).

1. Open a chat in the project you want to ask about. The race uses its folder. With no chat open, it uses your home folder.
2. Press Ctrl+K, or Command+K on a Mac, and choose **Race a prompt across apps**.
3. Write the prompt, for example: "Find out why checkout is slow. Don't change any files. Give me the three most likely causes, with file names."
4. Choose two to four Apps.
5. Select **Start 3 chats**. The number follows your choice.

Each App uses its default model and permission. Each answer counts towards that App's own limits.

Every answer is an ordinary chat. Go on in the one you like best and archive the others.

## Compare changes to files

Start one new chat for each App instead, and turn on **New worktree** in each. Every App then has [its own copy of the project](/learn/worktrees-and-changes#worktree). Send all of them the same prompt, and compare with `/diff`.

## If a chat doesn't start

- **"Only one pane is free" or "No free pane":** the window shows four chats at most. Close some and try again.
- **One App failed:** select **Retry** for it. The other chats go on.
- **An App isn't in the list:** [install it or sign in](/guides/app-missing-or-signed-out).

## Next

- [Switch to another App in a chat](/guides/switch-app)
- [Let agents work together](/learn/agent-teams)
