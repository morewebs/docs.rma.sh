---
title: Connect an assistant to your RMA chats
description: Let Claude, Cursor or another MCP client read your RMA chats, start them and answer them. Use rma-mcp on the same computer or Cloud MCP from the web.
---

# Connect an assistant to your RMA chats

An assistant outside RMA can read your RMA chats, start new ones and steer them. Which way to use depends on where the assistant runs:

| The assistant runs | Use | moreweb can read it |
| --- | --- | --- |
| on the same computer, such as Cursor or Claude Code in a terminal | `rma-mcp` | no |
| on the web, such as Claude in a browser | Cloud MCP | yes |

## On the same computer

Follow [Connect it](/reference/rma-mcp#connect-it) on the `rma-mcp` page. You need no account. RMA asks you what the assistant may do before it can do anything.

## From the web

You need a moreweb account, and at least one machine or [synced chat](/learn/local-and-cloud#synced-chats) in your Cloud. Chats you haven't synced stay out of reach.

**Warning:** Cloud MCP needs Cloud features, a setting for your whole account. While it is on, moreweb's server can read and act on your synced chats and machines, so this part isn't end-to-end encrypted.

1. Open your [dashboard](https://rma.sh/dashboard/) and select **Cloud MCP**.
2. If it asks, select **Enable Cloud features** and read what changes.
3. Select **New endpoint** and give it a name, such as "Claude on the web".
4. Under **Allowed machines**, choose **All cloud machines** or **Selected only**.
5. Choose the permissions:
   - **Read-only** reads chats, machines and projects.
   - **Coordinator** also starts chats, sends messages, and stops or deletes chats.
   - **Full control** allows everything, including answering requests for you.
6. Select **Create endpoint**, then **Copy URL**.
7. Add the address to your assistant as a remote MCP server or custom connector. Sign in to your moreweb account and allow access.

Then ask: "Which of my RMA chats are waiting for me?"

**Warning:** two permissions are marked **Elevated**: choosing permission modes, and answering approvals. With them, an assistant can let an agent act without asking you. Leave them off unless that is what you want.

## Stop it

On the dashboard, under **Cloud MCP**, pause or delete the endpoint. For `rma-mcp`, open [**Settings > Connected apps**](/reference/settings#connected-apps) in RMA.

## If something is missing

- **A chat isn't there:** sync it with `/sync`.
- **A machine isn't there:** check that it is [online](/guides/machine-offline) and among the allowed machines.
- **You added a permission and the assistant doesn't have it:** disconnect it in the assistant and connect it again.

## Next

- [Who can see and do what](/learn/what-others-can-see)
- [Let an assistant use the computer itself](/guides/assistant-on-your-computer)
