---
title: Approvals
description: How RMA asks before an agent changes files or runs commands, what the five permission modes do, and why an agent sometimes does not ask.
---

# Approvals

An agent that asks about everything is slow, and one that never asks can delete the wrong folder. In RMA you choose where each chat sits between the two.

## Requests and questions

When an agent wants to do something that needs your permission, it stops and a request appears in the chat. The request shows the command or the file change. The answers come from the App, so the words differ: Claude Code says allow and deny, and OpenCode says once, always and reject.

**Warning:** an answer such as "always" also covers later requests of the same kind. Read what it covers before you choose it.

An agent can also ask a question, for example which of two designs you prefer. It waits for your answer in the same way.

You can answer on the computer, or from another device signed in to your account if the chat is synced. A phone paired by QR code can't answer.

## Permission modes

The permission of a chat says how often it asks:

| Mode | What happens |
| --- | --- |
| **Manual** | Asks before it makes changes |
| **Accept edits** | Edits files without asking. Asks for the rest |
| **Plan** | Makes a plan before it changes anything |
| **Auto** | An AI reviews each command and decides what needs you |
| **Bypass permissions** | Never asks |

To change it, select the permission below the message box, or press Ctrl+P (Command+P on a Mac). [More shortcuts](/reference/shortcuts). An App shows only the modes it supports, and starts on its own default: Codex on **Accept edits**, most others on **Manual**.

Use **Bypass permissions** only where a mistake can't hurt, such as a virtual machine or a separate user account.

## When an agent doesn't ask in Manual

Not every App can ask. Grok Build and Antigravity refuse what needs permission instead, and Muse Code edits project files without asking. [Apps](/reference/apps#permissions) lists them all.

The App's own settings count too. If your Claude Code settings already allow edits and commands, Claude Code has nothing to ask, and RMA shows no request. To be asked again, remove those rules in the App's settings.

## What approvals don't protect

An approval holds back the agent. It doesn't hold back your devices: any device signed in to your account can answer a request on a computer that hosts chats, or start a chat that never asks. Treat a lost phone like a lost key, and [remove it](/learn/what-others-can-see#remove-a-device).

Approvals are also not a sandbox. Once you allow a command, it runs with your user account's full rights.

## Next

- [Worktrees and changes](/learn/worktrees-and-changes), for undoing what you allowed
- [What others can see and do](/learn/what-others-can-see)
