---
title: Work that runs without you
description: Start chats on a schedule or from a webhook, give a bot a role and a memory, and see on the Board what runs and what waits for you.
---

# Work that runs without you

Some work comes back every week, and some starts because something else happened. You don't have to be there to type the prompt. You do have to know afterwards what ran, and what waits for you.

## Automations

An automation is a rule: when something happens, start a chat with this App, in this project, with this message. Open **Automations** in the sidebar and select **New rule**. A rule can start:

- **on a schedule:** every few minutes, or on chosen days at a chosen time
- **from a webhook:** when another program calls the rule's address
- **when an App hits a limit:** so that a chat goes on afterwards

See [Run a prompt on a schedule](/guides/schedule) and [Start a chat from a webhook](/guides/webhook). A webhook's address works only on the computer that holds the rule.

The computer has to be on, with RMA open. If it is off or asleep at the scheduled time, that day's run is skipped. A [Linux server](/start/linux-server) suits rules that have to run every time.

## Permission without you

Nobody answers a request at three in the morning. A rule that asks waits, and RMA ends the run when nothing has happened for the time set under **Advanced settings**. Give each rule the lowest [permission](/learn/approvals) that lets it finish. For work that only reads and reports, **Plan** is enough in most cases.

## Bots

A bot is an agent with a name, instructions it always follows, and a memory you can read and edit. You talk to it under **Bots** in the sidebar, and it stays in one conversation.

A chat forgets when it ends. Use a bot when the next conversation should build on the last one, for example a reviewer that knows your team's rules. A bot can have routines of its own, which are automations that belong to it. [Set up a bot](/guides/set-up-a-bot) has the steps.

## The Board

**Board** in the sidebar shows chats by where they are: **Pending**, **In progress**, **Review** and **Settled**. Start there in the morning. **Needs you** shows only the chats that wait for an answer.

## Next

- [A chat stopped](/guides/chat-stopped)
- [Control RMA from the terminal](/start/terminal)
- [Make an automation from a program](/reference/http-api)
