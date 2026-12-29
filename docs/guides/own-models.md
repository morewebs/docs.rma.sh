---
title: Use a local model or your own server
description: Connect Ollama, LM Studio or any model server to RMA and run Claude Code, Codex and other Apps on it. Which Apps work, how to add it and how to fix errors.
---

# Use a local model or your own server

RMA can run an App on a model from Ollama, LM Studio or any server you have an address for. The App works as usual, and the answers come from your model.

You need:

- one of these Apps: Claude Code, Codex, OpenCode, Pi Agent, Kilo Code or Freehand
- a model that can use tools. Without them it can chat, but can't edit files or run commands

Add the server on the computer that will use it. Its address and key stay there.

## Add the server

1. Start Ollama, LM Studio or your server, and load a model.
2. In RMA, open **Settings > Models** and select **Add models**.
3. Choose **Use your own server**.
4. If RMA found your server, it says "Running on this computer" with the number of models. Select **Add** next to it.
5. If not, enter its address, such as `localhost:11434` for Ollama or `localhost:1234` for LM Studio. Enter a key if it needs one, and select **Add**.

RMA sends the server a test message and says which Apps can use it. That depends on the server, so an App can be missing from the list.

## Use it

Choose the model in the model picker of a chat. To start every new chat with it, set it under **New chats run on** in **Settings > Models**.

## If RMA can't add it

- **It "isn't answering":** check that the server runs and that the address and port are right.
- **"Key refused":** check the key. Some servers expect it in a different place: open **Advanced** and change **How the key is sent**.
- **It "didn't list any models":** load a model in the server first.
- **"This model can chat but can't edit files.":** select **Try another model** and choose one that supports tools. **Add anyway** keeps it for chats that only talk.

To test the server again, rename it, replace its key or remove it, select it under **Added by you**.

## Next

- [What works in each App](/reference/apps#what-works-in-each)
- [Models in Settings](/reference/settings#models)
