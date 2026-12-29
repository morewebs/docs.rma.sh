---
title: Apps
description: The nine coding Apps built into RMA, how to sign in to each, what each can do, how each handles permissions, and how to add an agent that is not built in.
---

# Apps

RMA has nine coding Apps built in. You can add any other agent that speaks ACP, the Agent Client Protocol.

| App | ID |
| --- | --- |
| [Claude Code](#claude-code) | `claude` |
| [Codex](#codex) | `codex` |
| [Grok Build](#grok-build) | `grok` |
| [Pi Agent](#pi-agent) | `pi` |
| [OpenCode](#opencode) | `opencode` |
| [Antigravity](#antigravity) | `agy` |
| [Kilo Code](#kilo-code) | `kilo` |
| [Muse Code](#muse-code), beta | `muse` |
| [Freehand](#freehand), beta | `freehand` |

The ID is the App's name in `rma-cli` and in plugins. Beta means that RMA's support for the App isn't finished.

You need your own account or API key for each App. RMA adds no charge. An App's limits are those of your account.

## Permissions

What each App does in each [permission mode](/learn/approvals#permission-modes):

| App | Manual | Other modes |
| --- | --- | --- |
| Claude Code | Asks | Accept edits, Plan, Auto, Bypass permissions |
| Codex | Asks. Starts on Accept edits | Accept edits, Plan, Auto, Bypass permissions |
| OpenCode | Asks | Accept edits, Plan, Bypass permissions |
| Muse Code | Asks before commands. Edits project files without asking | Plan, Auto, Bypass permissions |
| Grok Build | Refuses what needs permission, because it can't ask | Accept edits, Plan, Auto, Bypass permissions |
| Antigravity | Refuses what needs permission, because it can't ask | Accept edits, Plan, Auto, Bypass permissions |
| Kilo Code | Has its own modes instead: Code, Ask, Debug, Orchestrator, Plan | |
| Pi Agent | No choice in RMA. Pi's own settings decide | |
| Freehand | No choice in RMA. Freehand's own settings decide | |

**Warning:** in Grok Build and Antigravity, **Accept edits** still refuses commands that need permission. If a chat can't get further, choose **Auto**, or **Bypass permissions** where a mistake can't hurt.

## What works in each

| App | Leads agent teams | Shows your limits | Fast mode | Own model server |
| --- | --- | --- | --- | --- |
| Claude Code | yes | yes | yes | yes |
| Codex | yes | yes | yes | yes |
| OpenCode | yes | no | no | yes |
| Grok Build | no | yes | no | no |
| Pi Agent | no | no | no | yes |
| Antigravity | no | yes | no | no |
| Kilo Code | no | no | no | yes |
| Muse Code | no | yes | no | no |
| Freehand | no | no | no | yes |

**Own model server** means that the App can run on [a local model or a server of yours](/guides/own-models), if the server speaks a format the App can use.

Every App can be a worker in a team. Every App takes files and pictures. You can set how hard the model thinks in all of them except Antigravity.

## Claude Code

Sign in on Anthropic's page and paste the code it shows. If your Claude Code settings already allow edits or commands, RMA [doesn't ask about them](/learn/approvals#when-an-agent-doesn-t-ask-in-manual).

### Suggested messages

After a reply, Claude Code can suggest your next message. It stands in grey in the empty message box. Press Tab to use it or Escape to dismiss it. Nothing is sent by itself.

This needs Claude Code 2.1.357 or later, and each suggestion uses a little of your plan. To turn it off, open **Settings > Apps**, select Claude Code and turn off **Suggest your next message**. Worker chats and chats on a model server of your own don't get suggestions.

### Several accounts

Several accounts need Claude Code 2.1.326 or later. Your Claude Code plugins don't come along to an added account.

## Codex

Sign in with a code on OpenAI's page, in the browser, or with a ChatGPT plan.

If the ChatGPT desktop app is on your Windows computer or Mac, RMA uses the Codex inside it, and you don't need the Codex CLI. That Codex is updated with the ChatGPT app.

A ChatGPT plan account that you add in RMA has Codex's models, tools and fast mode. It works only on the computer where you added it, and its chats don't sync.

## Grok Build

Sign in on the page that Grok opens. Two people who sign in to the same Grok team count as one account.

## Pi Agent

Sign in with ChatGPT in the browser. You may have to paste the address that you land on. Several accounts need Pi 0.99.0 or later, and an added account uses ChatGPT only.

Pi and Codex use the same port while they wait for a browser sign-in. Finish one before you start the other.

## OpenCode

Sign in with ChatGPT, or use the providers you have set up in OpenCode. Several accounts need OpenCode 2.0.20 or later, and an added account runs OpenAI models only.

## Antigravity

Sign in on Google's page and paste the code it shows. Several accounts need Antigravity 1.6.0 or later.

**Warning:** signing in to an added account may sign you out of your usual one.

## Kilo Code

To connect a provider, open Kilo Code in a terminal and run `/connect`. RMA uses that setup. To add an account in RMA, paste a Kilo API key, and an organization ID if you have one.

## Muse Code

Sign in with a code on Meta's page, or paste an API key. You can paste a key only on the computer that runs Muse Code.

## Freehand

Sign in with ChatGPT. On Windows, RMA runs Freehand through WSL, the Windows Subsystem for Linux.

## Add another agent

Cursor Agent, GitHub Copilot and Hermes are ready to choose, and any other ACP agent works with the command that starts it. See [Add an agent that isn't built in](/guides/add-acp-agent).

A plugin can add an App too. See [App plugins](/reference/app-plugins).

## Next

- [Use a work and a personal account](/guides/two-accounts)
- [An App is missing or signed out](/guides/app-missing-or-signed-out)
- [Machines, Apps and chats](/learn/machines-apps-chats)
