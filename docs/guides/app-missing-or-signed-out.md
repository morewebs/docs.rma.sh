---
title: An App is missing or signed out
description: What to do when RMA does not list a coding App you have, says it is not signed in, or a chat fails because a sign-in was revoked.
---

# An App is missing or signed out

Open **Settings > Apps**. It lists every App with its state on this computer: **Ready**, **Not signed in** or **Not installed**.

To check a server or another computer, choose that machine at the top of the page. Each machine has its own Apps and its own sign-ins.

## Not installed

Select the App, then **Install**. RMA runs the App's own installer.

If you installed the App yourself and RMA doesn't see it:

1. Open a terminal and run the App's command, for example `claude --version`. If that fails, the App isn't installed correctly. Follow the App's own instructions.
2. If it works, close RMA completely and open it again. RMA may have started before the App was installed.
3. RMA looks in the folders on your `PATH` and in those of common tools, such as npm, nvm, Volta, Bun and Homebrew. If the App is somewhere else, add its folder to the `PATH` of your shell. On a Linux server, then restart the service:

   ```sh
   systemctl --user restart openremote.service
   ```

## Not signed in

Select the App and sign in. RMA opens the App's own sign-in page. The account is the one you have with that App's company, not your moreweb account.

If you sign in to an App on another machine, the last page may fail to open, because it leads to that machine. Copy its address from the browser and paste it into RMA.

## It says Ready, but the chat fails

An App can keep a sign-in that its company has already ended. You find out when you send a message. The chat then stops with a line such as:

```text
Your access token could not be refreshed because your refresh token was revoked. Please log out and sign in again.
```

Sign in to the App again. Codex then shows as **Not signed in**, so you can do it under **Settings > Apps**. For an App that still says **Ready**, sign out first. Then send your message again in the same chat.

## One account works and another doesn't

If you added several accounts to an App, a chat stays on the account it started with. RMA doesn't switch to another one when that account is signed out. Open **Settings > Apps**, select the App, and reconnect the account.

## Next

- [What each App can do](/reference/apps)
- [A chat stopped](/guides/chat-stopped)
