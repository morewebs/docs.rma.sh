---
title: Turn a chat into a pull request
description: Go from an RMA chat to a GitHub pull request. Work on a branch of its own, read the changes, commit, push and open the pull request without leaving RMA.
---

# Turn a chat into a pull request

You can go from a prompt to a pull request on GitHub without leaving RMA. RMA opens pull requests on GitHub only.

On the computer that runs the chat, you need the [GitHub CLI](https://cli.github.com), signed in:

```sh
gh auth login
```

## Do the work on its own branch

1. Start a new chat in your project and turn on **New worktree**. The chat gets [its own folder and branch](/learn/worktrees-and-changes#worktree), starting from your last commit.
2. Send your task and wait until the agent is done.

## Read the changes

1. Type `/diff` and press Enter.
2. To ask for a correction, select a line, write a comment and send your comments to the agent.
3. Switch to **Git**. This side shows every change in the folder, including those that commands made.

## Open the pull request

**Warning:** **Commit all** takes every change in the folder. Look through the list for files that don't belong, such as logs or keys.

1. Write a commit message and select **Commit all**.
2. Select **Pull request**. Fill in the title and description, and turn on **Draft** if it isn't ready for review.
3. Select **Push and open**. If the branch is already on GitHub, the button says **Open pull request**.

RMA shows "Pull request opened." with a link.

## When checks fail or reviewers comment

1. Press Ctrl+K, or Command+K on a Mac, and open **Issues & pull requests**.
2. On the **Pull requests** tab, find yours.
3. Select **Fix checks** or **Address comments**. RMA starts a chat that has the failed checks or the comments.

After the merge, go back to the **Git** side of the first chat and select **Remove worktree**.

## If the button isn't there

RMA says why in its place:

- **Not on a branch:** ask the agent to make one, or start again with **New worktree**.
- **No remote:** the repository isn't on GitHub yet. Add it there first.
- **"The branch has no commits of its own yet":** commit first.
- **"Pull requests open on GitHub remotes, with this machine's gh":** the repository is somewhere else, or `gh` isn't installed or signed in.

## Next

- [Undo what an agent changed](/guides/undo-changes)
- [Worktrees and changes](/learn/worktrees-and-changes)
