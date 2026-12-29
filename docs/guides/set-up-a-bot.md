---
title: Set up a bot
description: Make a bot in RMA with its own instructions, memory and routines, for example one that reviews pull requests, and decide what it may do.
---

# Set up a bot

A bot is an agent that keeps its instructions and remembers what you told it. [Use one](/learn/work-without-you#bots) when the next conversation should build on the last.

## Make it

1. Open **Bots** in the sidebar and select **New bot**.
2. Give it a name and a face, and choose its App, model and permission. **Manual** asks before each change and is a good start.
3. Select **Create**. The button shows the bot's name.
4. Write to it as to a colleague: "You review pull requests for our bookshop. Look for missing tests first."

To begin with instructions that are already written, choose **Start from a template**, for example **PR Reviewer**.

## Tell it what to do every time

Open the bot's details:

- **Instructions** are what it reads at the start of every conversation. Write what it is for, and what it must never do.
- **Memory** is what it has learned. You can read and edit it, and undo its last change.
- **Works in** is its folder. Choose a project if it should work on your code. Otherwise it has a folder of its own.

## Give it routines

A routine is something the bot does without being asked.

1. In the bot's details, open **Routines** and select **New routine**.
2. Say what it should do, for example: "Look at my open pull requests and tell me what is stuck."
3. Choose **Does it** or **Only tells you**.
4. Under **When**, choose set days, every few minutes or hours, or **When something happens**. That can be a failed check, a new issue or pull request, or a chat that finished.
5. Select **Add routine**.

The computer has to be on, with RMA open. Routines that watch GitHub need the [GitHub CLI](https://cli.github.com), signed in with `gh auth login`.

**Warning:** issues and pull requests can contain text from strangers, written to mislead an agent. For a routine that reads them, choose **Only tells you**, and don't give the bot **Bypass permissions**.

## Decide what it may do

- **Permission** covers files and commands, as in any [chat](/learn/approvals#permission-modes).
- **Safety Guard** covers RMA's own tools, such as sending messages to other chats. You can add rules in your own words. It doesn't watch files and commands.

## Reset, copy or delete it

In the bot's details:

- **Duplicate** makes a copy.
- **Hide** takes it out of the list.
- **Reset memory** makes it forget what it learned. Its instructions stay.
- **Delete** removes the bot.

An imported bot starts on **Manual**, with its routines paused and without keys. Read its instructions before you turn the routines on.

## Next

- [Work that runs without you](/learn/work-without-you)
- [`rma-cli bot`](/reference/rma-cli#rma-cli-bot)
