---
title: Let Claude or ChatGPT use your computer
description: Give Claude, ChatGPT, Cursor or another assistant a link to your computer with Machine MCP in RMA, so it can read files, edit them and run commands there.
---

# Let Claude or ChatGPT use your computer

You can let an assistant you already use work on your computer: open files, edit them and run commands. You give it a link, and RMA does the work on the computer. RMA calls this Machine MCP.

You need:

- the RMA desktop app and a free [moreweb account](/start/phone-or-browser#with-an-account)
- an assistant that can add a remote MCP server. Claude's free plan allows one. In ChatGPT, your plan or workspace has to allow custom MCP servers
- the computer on and awake, with RMA open, whenever the assistant works

**Warning:** this starts with full access, and there is no sandbox. The assistant can then do anything you can do on that computer, and a web page or file it reads can mislead it. Requests also pass through moreweb's server, which can read them on the way and doesn't store them. [What others can see and do](/learn/what-others-can-see#assistants-from-outside-cloud-mcp-and-machine-mcp) explains this.

## Get the link

1. On the computer, open **Settings > Other assistants**. Sign in if RMA asks.
2. Turn on **Let other assistants use this computer**. If RMA asks you to allow Cloud features, read what changes and confirm.
3. Under **Access**, choose how much an assistant may do. Start with **Read files** if you aren't sure. The level counts for every assistant on this link.
4. Copy the link.

## Add it to your assistant

- **Claude:** open [Connectors](https://claude.ai/customize/connectors) and select **+ Add**, then **Add custom connector**. Give it a name, paste the link and select **Continue**. Keep the settings Claude finds and select **Add**.
- **ChatGPT:** open [Plugins](https://chatgpt.com/plugins), select the plus button, then **Add custom MCP server**. Give it a name and paste the link under **Connection**. Choose **OAuth**, tick **I understand and want to continue** and select **Create as a plugin**. In a new chat, type `@` and pick it.
- **Cursor:** put this in `.cursor/mcp.json` in your home folder, with your link:

  ```json
  { "mcpServers": { "my-computer": { "url": "PASTE-YOUR-LINK-HERE" } } }
  ```

- **Claude Code** on another computer: run this with your link, then type `/mcp` in Claude Code to sign in.

  ```sh
  claude mcp add --transport http --scope user my-computer PASTE-YOUR-LINK-HERE
  ```

Sign in to your moreweb account when the assistant asks, and allow access. The link alone lets nobody in.

Then try it: "On my computer, open Projects/bookshop and tell me what the last three commits changed."

## See what it did, and stop it

Go back to **Settings > Other assistants**:

- **Running commands** shows what runs. You can stop one, or all of them.
- **Recent activity** shows what each assistant did. Open a file edit and select **Undo this change** to put the file back. What a command changed can't be undone here.
- **Disconnect** removes one assistant and stops its commands.
- To stop everything, turn off **Let other assistants use this computer**.

## If it doesn't work

- **The computer is offline:** wake it and open RMA.
- **The assistant can't edit files or run commands:** check **Access**. Then start a new chat with the assistant, because some notice a change only then.
- **"The link was paused from another device":** select **Resume**.
- **"Your account is back to end-to-end encryption only":** select **Review and allow**, or leave it off.
- **You can't turn it on:** a computer that joined your account with an enrollment code can't have a link.
- **A command takes long:** after 45 seconds it goes on in the background, and the assistant checks on it. At most 16 run at once.

## Next

- [Every setting on this page](/reference/settings#other-assistants)
- [Let an assistant work with your chats instead](/guides/assistant-for-your-chats)
