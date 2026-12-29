---
title: Stop or clean up a worker
description: Interrupt, stop or clean up worker chats in RMA, stop a whole agent team at once, and remove a worker's worktree without losing its work.
---

# Stop or clean up a worker

A worker keeps using your App's limits until it is done. You can stop one, or all of them, and remove the folders they leave behind.

## Stop one worker

On the lead's chat, open the worker's menu in the **Workers** bar and choose:

- **Interrupt** to end what it is doing. The worker stays, and can get a new instruction.
- **Stop** to end the worker. Its chat and its files stay, and you can resume it.

## Stop them all

Select **Stop all** in the **Workers** bar. The lead's own chat stays up.

If you stop the lead itself, its workers stop too. You can change that under [**Settings > Worker chats**](/reference/settings#worker-chats).

## Clean up

**Clean** stops the worker and removes its [worktree](/learn/worktrees-and-changes#worktree) folder. The branch stays, with everything the worker committed.

If the worktree has uncommitted work, RMA asks:

- **Keep the worktree** leaves the folder as it is, so you can commit first.
- **Discard and clean** deletes the folder.

**Warning:** **Discard and clean** deletes the uncommitted work for good.

## Delete or archive the lead

RMA asks what should happen to the workers.

- When you delete: **Delete this chat only** or **Delete all**.
- When you archive: **Archive this chat only**, **Archive all**, or **Stop and archive all** if some still run.

In a terminal, use [`rma-cli team`](/reference/rma-cli#rma-cli-team).

## Next

- [How agent teams work](/learn/agent-teams)
- [A chat stopped](/guides/chat-stopped)
