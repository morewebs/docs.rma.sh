---
title: A chat stopped
description: Find out why a chat in RMA stopped, whether it waits for you, hit a limit or failed, and how to go on without losing the work.
---

# A chat stopped

A chat that does nothing is in one of six states. The line above the message box, or in the chat's header, tells you which.

| What you see | Why | What to do |
| --- | --- | --- |
| A request or a question | The agent waits for you | [Answer it](#it-waits-for-you) |
| "limit is reached" | Your account with the App is used up | [Wait, or change the App](#the-app-s-limit-is-reached) |
| "RMA was closed" or "RMA restarted while this chat was working" | RMA ended during the turn | Send a message to go on |
| "could not start" | The App never got going | [Try again, or use another App](#the-app-could-not-start) |
| "This chat stopped unexpectedly" | The App failed | [Read the reason](#it-stopped-unexpectedly) |
| "offline" | The machine that runs it can't be reached | [Bring the machine back](/guides/machine-offline) |

Your messages and the files are safe in all of them.

## It waits for you

Scroll to the end of the chat and answer. If you can't find the request, look at the chat's workers: a worker asks in its own chat. **Board > Needs you** lists every chat that waits.

A phone paired by QR code shows the chat and can't answer. Use the computer, or a device signed in to your account.

## The App's limit is reached

The line says when the limit resets, if the App reports it. You can:

- wait: select the button that names the time, such as **Continue at 15:00**, and the chat goes on by itself after the reset
- go on now in another App: select the button that names one, such as **Continue in Codex**, or choose from the list beside it. It gets the earlier messages as context

Your limits are under **Settings > Apps**. They belong to your account with the App's company, and RMA can't raise them.

## The App could not start

RMA shows what the App said before it ended, for example a missing file or a setting it doesn't understand. Your message is kept above the message box.

1. If the words name a cause you can fix, fix it.
2. Select **Try again**. RMA starts the App and sends your message.
3. If it fails again, select the App's name below the message box, pick another App, and select **Try again**.

If the App also fails in a terminal, install it again under **Settings > Apps**.

## It stopped unexpectedly

1. Select **Error details** and read the last lines. They are the App's own words.
2. If they are about signing in, see [An App is missing or signed out](/guides/app-missing-or-signed-out#it-says-ready-but-the-chat-fails).
3. Otherwise send a message, such as "go on". RMA starts the App again and the chat continues.
4. If it stops again, update the App under **Settings > Apps**, and try once more.

## Nothing happens at all

If no chat answers, RMA's background service may be stuck. Open **Settings > About**, find [**Diagnostics**](/reference/settings#diagnostics), and select **Restart the background service**. Running chats stop, and you can go on with each by sending a message.

If RMA still doesn't answer, close it completely and open it again.

## Report it

If the same chat keeps stopping, [open an issue](https://github.com/morewebs/RMA/issues) with your RMA version, the App and the error details. Remove names, keys and code that you don't want to publish.
