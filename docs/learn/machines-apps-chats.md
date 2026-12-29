---
title: Machines, Apps and chats
description: What RMA means by a machine, an App, a chat, a project and an account, and how they fit together.
---

# Machines, Apps and chats

To know where your work happens in RMA, you need three words. A **chat** is a conversation with one agent. An **App** is the agent's program. A **machine** is the computer that runs it.

So "fix the login page" might be a chat, in Claude Code, on your home server, in the folder `~/projects/bookshop`.

## App

An App is a coding agent that RMA can run, such as Claude Code or Codex. RMA has [nine built in](/reference/apps), and you can add others.

RMA starts the App's own program on your computer. The App keeps its own sign-in, its own models and its own limits. When you type `/` in a chat, you see the App's commands beside RMA's.

You can change the App in the middle of a chat, between two turns. The new App gets the earlier messages as context.

One App can have several accounts, such as one for work and one of your own. Add them under **Settings > Apps > Add account**. A chat stays on the account it started with.

## Chat

A chat is one conversation. It has an App, a model, a permission and a folder. You can change the App, the model and the permission as you go.

A **turn** is one message from you and everything the agent does until it stops. While a turn runs, your next message waits in a queue. To change the agent's direction at once, steer it: press Ctrl+Enter, or Command+Enter on a Mac, where the App supports it. All keys are under [Keyboard shortcuts](/reference/shortcuts).

Up to four chats fit side by side in one window. More can run behind them.

## Project

A project is a folder that you added to RMA. Chats in the same project are listed together, and the agent starts in that folder. A chat without a project starts in your home folder.

A project is a starting point and not a fence: an agent can open files outside it.

## Machine

A machine is a computer that runs chats for your other devices. Your own computer becomes one when you [let your other devices use it](/start/phone-or-browser#with-an-account). A Linux server, a Mac or a Windows computer becomes one when you [add it](/start/add-machine).

A chat runs on one machine, with the Apps and files of that machine. From RMA 0.6.29, its [files](/guides/machine-files), [terminal and site](/guides/machine-terminal) open beside it, wherever that machine is, and you can [move the chat](/guides/move-chat) to another one.

You don't need machines to use RMA on one computer.

## Two kinds of account

They are separate, and it helps to keep them apart:

- **Your account with an App's company**, such as Anthropic or OpenAI. The agent needs it, and it pays for the model.
- **Your moreweb account.** It connects your devices to each other. It is free, and you only need it to use more than one device or a team.

## Next

- [Approvals](/learn/approvals)
- [All Apps and what each can do](/reference/apps)
