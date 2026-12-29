---
title: Slash commands
description: RMA's own slash commands, such as /model, /sync and /export, how to use several in one message, and how the commands of Claude Code, Codex and other Apps work in RMA.
---

# Slash commands

A slash command does something without a trip through the menus. Type `/` at the start of a message or after a space, and a list opens. Type the first letters of a command, such as `/mo`, and pick it.

There are two kinds: RMA's own commands, which work with every App, and [the commands of the App](#commands-of-the-app) you chat with.

## RMA's commands

| Command | What it does |
| --- | --- |
| `/model` | Changes the model of this chat |
| `/effort` | Sets how hard the model thinks |
| `/fast` | Turns fast mode on or off. `/fast on` and `/fast off` set it |
| `/permissions` | Changes the [permission mode](/learn/approvals#permission-modes) |
| `/rename` | Renames the chat, for example `/rename "New name"` |
| `/sync` | Puts the chat on Cloud, so that your [other devices see it](/learn/local-and-cloud#synced-chats). It keeps running here |
| `/cloud` | Same as `/sync` |
| `/new` | Starts a new chat with the same App and folder |
| `/stop` | Stops the chat |
| `/resume` | Resumes a stopped chat |
| `/copy` | Copies the last answer |
| `/export` | Copies the whole chat as Markdown |
| `/diff` | Shows the files this chat changed |
| `/status` | Shows the chat's App, model, permission, folder, context and cost |
| `/help` | Lists every command you can use here, and how each runs |

In a chat that hasn't begun, the list leaves out `/new`, `/stop`, `/resume`, `/copy`, `/export`, `/diff` and `/status`. You need to be signed in to Cloud for `/sync` and `/cloud`.

## Use a command in a message

A command can stand anywhere in a message, and one message can hold several. RMA carries out its own commands first and sends the rest to the agent:

```text
/effort high Find out why the login test fails on Windows
```

- `/model` and `/permissions` need a choice. Pick it from the menu that opens after the command.
- Put a name with spaces in quotes: `/rename "Login test on Windows"`.

## Commands of the App

The same list shows the commands that the App has in this project: its built-in ones, your own, skills, and those from plugins and MCP servers. Which ones you see depends on the App, its version and the folder. `/help` shows them all in groups.

- Most go to the App, which runs them as it does in a terminal.
- For some, RMA does the work. In Claude Code, `/clear` starts a new chat and `/config` opens Settings.
- A few work only in the App's own terminal window. They are dimmed, with the reason beside them. If you send one anyway, RMA refuses it and keeps your message.

If the App has a command with the same name as one of RMA's, RMA's runs.

In a terminal, [`rma-cli chat commands`](/reference/rma-cli) prints the list for an App and a folder.

## A command isn't in the list

- **You added it a moment ago:** close the list and type `/` again. RMA notices changed command files by itself.
- **It belongs to a project:** check that the chat runs in that project's folder. `/status` shows it.
- **Grok Build and Antigravity** show their own commands only once the chat has begun.

## Bring work into a message

Select the **+** button beside the message box to add something to your message. The menu lists only what is there to add:

- **Files and photos**, up to 10 MB for a document
- the page that is open in RMA's browser, or **Another page**
- **Issue or PR**, from the project's repository on GitHub. This uses the `gh` command's sign-in on the computer that runs the chat
- **Changes**, everything in the project that isn't committed yet
- **Another chat** and **Project file**, which do the same as `@`
- actions of your plugins

What you add stands above the message as an attachment. You can open or remove it before you send.

## Mention files and chats

Type `@` to point the agent at a file of the project, one of the App's agents, an MCP server or another chat. In a new chat, `@` also lists your bots.
