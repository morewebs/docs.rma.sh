---
title: Plugins
description: What RMA plugins can add, the four ways a plugin runs, what it may do on your computer, who gets it, and where to find or publish one.
---

# Plugins

RMA doesn't do everything you want. A plugin fills the gap without a new version of RMA: a button, a page in the sidebar, tools for your agents, or a whole App.

A **plugin** is a folder with a file that says what it adds and what it asks for. You read that before you install it.

## What a plugin can add

- **Buttons** beside the message field.
- **Pages** of its own in the sidebar.
- **Tools** your agents can call in any chat.
- **Hooks**: it is told when a turn starts or ends, or when an agent is about to use a tool. It can add context, or stop the tool.
- **An App**, so that RMA can run another coding agent.
- **Skills, commands, agents and MCP servers**, in the layout of Claude Code plugins. Plugins made for Claude Code install in RMA as they are.

## How a plugin runs

A plugin's **runtime** decides where its code runs, and so how much you have to trust it.

| Runtime | RMA shows | Where its code runs | Good for |
| --- | --- | --- | --- |
| `js` | JavaScript, sandboxed | In a closed frame in the RMA window | Buttons and pages |
| `wasm` | WebAssembly, sandboxed | In a sandbox in RMA's background service | Tools that calculate or call a web API |
| `process` | Program | On your computer, **as you** | Tools that need your files or other programs, hooks, Apps |
| `content` | Claude plugin | In Claude Code chats only | Skills, commands and MCP servers |

Sandboxed plugins can't read your files or start programs. A program can do everything you can, whatever it says it needs. Install one only if you trust who made it. A Claude plugin can carry hooks and MCP servers. Those are programs too.

## Powers

A **power** is something a plugin has to ask for. You see its powers before you install it, and an update that wants more asks again.

| RMA shows | Power |
| --- | --- |
| Run programs on this computer | `run_programs` |
| Read chats and project files | `read_chats` |
| Give agents tools, and start, steer and stop chats | `agent_tools` |
| Reach the internet | `network` |
| Use the microphone | `microphone` |
| Turn speech into text with your voice models | `speech_to_text` |
| Read text aloud with your voice models | `text_to_speech` |

RMA holds sandboxed plugins to their powers. For a program, the list is what its author tells you.

## Who gets it

You choose this when you install:

| Install for | What happens |
| --- | --- |
| **Every device** | Your other devices list the plugin and ask you to review it there. Nothing installs by itself |
| **This computer** | All projects on this computer can use it |
| **One project, just for you** | Only chats in that project get it. The files stay outside the project |
| **One project, shared in Git** | The files go into `.openremote/plugins` in the project, for you to commit. Everyone else reviews the plugin before it runs |

A plugin that adds an App can't be for one project.

## Find a plugin

**Skills & Plugins > Plugins > Discover** lists plugins from RMA's own **marketplaces** and any you add. A marketplace is a catalog of plugins in a Git repository. Anyone can publish one. To add one, open **Marketplaces**, select **Add marketplace** and enter its `owner/repo` on GitHub.

A plugin that isn't in a catalog installs from a folder, a Git repository or an archive.

## Updates

Plugins from RMA's own marketplace update themselves, as long as the new version asks for nothing more than you approved. You review every other update.

Turning a plugin off keeps its settings.

## Next

- [Build your first plugin](/start/first-plugin)
- [Every field of a plugin's manifest](/reference/plugin-manifest)
- [What others can see and do](/learn/what-others-can-see)
