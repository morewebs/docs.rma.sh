---
title: Add an agent that isn't built in
description: Run Cursor Agent, GitHub Copilot, Hermes or any other ACP agent in RMA. Add it from the list or with the command that starts it.
---

# Add an agent that isn't built in

RMA can run any coding agent that speaks ACP, the Agent Client Protocol. It then appears beside Claude Code and Codex when you start a chat.

First install the agent on the computer that will run it, and sign in to it in a terminal. RMA doesn't do either for you.

## Choose one from the list

1. Open **Settings > Apps** and select **Add another App**.
2. Choose the agent and add it:

   | Agent | Command RMA runs |
   | --- | --- |
   | Cursor Agent | `cursor-agent acp` |
   | GitHub Copilot | `copilot --acp` |
   | Hermes | `hermes acp` |
   | OpenCode (ACP) | `opencode acp` |

3. Start a new chat and choose it as the App.

OpenCode is also [built in](/reference/apps#opencode), and that way does more.

## Add any other agent

Look up in the agent's own documentation how to start it in ACP mode. Then select **Add custom** in the same place:

| Field | What to enter |
| --- | --- |
| App ID | A short name in lowercase letters, digits, `-` and `_`, such as `my-agent` |
| Display name | The name RMA shows |
| Command | The program's name, or its full path |
| Arguments | What puts it in ACP mode, such as `acp` |
| Environment | Variables it needs, one `NAME=value` on each line |

Select **Add App**.

## What is different

- When the agent asks for permission, RMA shows the choices the agent offers.
- The permission mode counts from the start of a chat.
- Agent teams, limits and accounts work only as far as the agent supports them. RMA doesn't test every agent.

## If a chat doesn't start

- **The command isn't found:** enter the full path of the program. RMA may not see changes to your `PATH` until you restart it.
- **The agent stops at once:** run the same command in a terminal and read what it says. In most cases it isn't signed in.

## Next

- [The built-in Apps](/reference/apps)
- [Make a plugin that adds an App](/reference/app-plugins)
