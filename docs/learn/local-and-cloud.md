---
title: Local and Cloud
description: The difference between Local and Cloud in RMA, what a synced chat is, how your devices reach each other, and what a paired phone can open.
---

# Local and Cloud

On one computer, RMA needs no account and shares nothing with your other devices. To open a chat somewhere else, your devices have to find each other. The two buttons at the top of the sidebar switch between these two views.

## Local

**Local** shows the chats that run on this computer. Their history stays on its disk. You need no moreweb account.

The agents themselves still talk to their own companies: Claude Code sends your prompts and code to Anthropic, as it does without RMA.

## Cloud

**Cloud** connects the devices that are signed in to your moreweb account. It shows the chats you share between them, and the machines that can run new ones.

Despite its name, your chats don't run in a cloud. Each one runs on one of your own machines, and that machine has to be on.

## Synced chats

A chat you start in Local is private to that computer. To see it on your other devices, sync it: type [`/sync`](/reference/slash-commands) in the chat, or choose it from the chat's menu. RMA then copies the chat, including what its tools printed, to your devices.

A synced chat still runs on the computer where you started it. When that computer is off, you can read the chat on your other devices, and you can't send to it.

A chat you start in Cloud is synced from the beginning.

Syncing shows a chat to you alone, on your own devices. To show it to other people, [share it with a team](/learn/teams#share-a-chat).

## How your devices reach each other

Your devices don't need to be on the same network, and you open no ports. Each one connects out to a **relay**, a server that passes messages along. The messages are encrypted on one device and decrypted on the other, so the relay can't read them, and it keeps no chats.

moreweb runs a relay for everyone. You can also [run your own with Docker](https://github.com/morewebs/RMA/blob/main/docs/self-hosting-relay.md). Accounts still go through moreweb.

## Paired phone

A phone can also open one computer's chats without an account, through a QR code. It sees every chat on that computer, private ones included, and can send text. It can't answer requests, open files or reach your other machines.

[Use RMA from your phone or browser](/start/phone-or-browser) has the steps for both ways.

## Next

- [What others can see and do](/learn/what-others-can-see)
- [Add a Linux server](/start/linux-server)
