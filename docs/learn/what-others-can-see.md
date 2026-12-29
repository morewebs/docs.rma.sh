---
title: What others can see and do
description: Who can read your RMA chats and code, what each signed-in device can do on your computer, what Cloud MCP and Machine MCP change, and how to remove a device.
---

# What others can see and do

RMA lets a phone steer programs that can change files on your computer. Before you turn that on, you should know who can read your work, and who can act on it.

## Who can see what

| Who | Can see | Can't see |
| --- | --- | --- |
| The company behind an App | the prompts and code that App sends, as without RMA | your other chats and devices |
| Your signed-in devices | the chats you sync, and from RMA 0.6.29 the files of your machines | chats you haven't synced |
| A phone paired by QR code | every chat on that one computer | your files and other devices |
| Your team | the messages of chats you [share with it](/learn/teams#share-a-chat), the pictures in them and the names of the steps | files, what a step read or changed, and your other chats |
| moreweb's relay | which devices are connected, when, and how much they send | what they send |
| moreweb's account server | your email, your settings, the names and public keys of your devices, your teams, and the titles of chats you share with one | your chats and code, unless you turn on Cloud features |

## What a signed-in device can do

Any device signed in to your account can use a computer that hosts chats. It can:

- start a chat there, in any mode, including one that never asks
- send messages, and stop or steer chats
- answer requests

If that computer has RMA 0.6.29 or later, it can also:

- open, change and delete files, and use a terminal there
- open sites that run on that computer
- update and restart RMA there

So a request that looks like your decision can be answered by any device on your account. Sign in only on devices that nobody else uses, and turn off hosting on a computer that you don't need from elsewhere: under **Machines > This computer**, select **Stop letting them** (in RMA 0.6.28, **Stop hosting**).

To limit which devices may use a computer, see [`rma-cli cloud`](/reference/rma-cli#rma-cli-cloud).

## Remove a device

If you lose a phone or give a computer away, [remove it](/guides/remove-device) at once, in RMA or in a browser.

A removed device can't reach your machines any more. RMA deletes the synced chats on it the next time RMA there goes online. A device that stays offline keeps its copies. RMA tells you when a device joins your account. If you don't know the device, remove it.

## Agents run as you

An agent can do what your user account can do on that computer. RMA doesn't put it in a sandbox. [Approvals](/learn/approvals) hold it back only while you read what you allow.

If a computer holds something an agent must never touch, run RMA under a separate user account or in a virtual machine.

## Programs on this computer: rma-mcp

A program such as Cursor can use RMA through [`rma-mcp`](/reference/rma-mcp). It can do nothing until you allow it, and you choose what: read chats, start them, answer their requests and more. Take it back at any time under [**Settings > Connected apps**](/reference/settings#connected-apps).

This holds for programs you connect yourself. It can't hold back a hostile one, because any program that runs as you can read RMA's files.

## Assistants from outside: Cloud MCP and Machine MCP

An assistant such as Claude can use RMA from outside. There are two ways, and both are off until you turn them on:

- **Cloud MCP** lets it work with your synced chats and machines.
- **Machine MCP** lets it read files, edit them and run commands on one computer. You turn it on at that computer, under [**Settings > Other assistants**](/reference/settings#other-assistants), and choose how much it may do.

[Connect an assistant to your chats](/guides/assistant-for-your-chats) and [Let Claude or ChatGPT use your computer](/guides/assistant-on-your-computer) have the steps.

**Warning:** both use Cloud features, a setting for your whole account. While it is on, moreweb's server is one of your devices. It can read and act on your synced chats and machines, so this part isn't end-to-end encrypted.

## The full list

The [trust model](https://github.com/morewebs/RMA/blob/main/docs/cloud-trust-model.md) lists every request that one of your devices can make to another. [Security](https://rma.sh/security) explains the encryption and how to report a problem.

## Next

- [Work that runs without you](/learn/work-without-you)
