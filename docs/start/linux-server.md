---
title: Add a Linux server
description: Run coding agents on a home server or VPS without a screen. One command joins the server to your account, and you start chats on it from any device.
---

# Add a Linux server

Run one command on a server, and it joins your account as a machine. You then start chats on it from RMA on any device. You open no ports, and nothing runs as root.

You need:

- a Linux server with an x86_64 processor, `curl` and systemd
- RMA on another device, [signed in to your moreweb account](/start/phone-or-browser#with-an-account)

## Prepare the server

1. Sign in to the server as the user that should run the chats. Don't use root: the installer refuses it. Agents can do whatever this user can do.

2. Install at least one coding App for that user and sign in to it. For Claude Code or Codex, follow the App's own instructions.

   RMA looks for Apps in `~/.local/bin`, `~/.npm-global/bin`, `~/.bun/bin`, `/usr/local/bin`, `/usr/bin` and `/bin`.

## Join it to your account

1. In RMA on your other device, open **Cloud**, then **Machines**, and select **Add a machine**.

2. Select **Copy command**. The command holds a code that works once and expires after one hour. Keep it private: whoever runs it adds a computer to your account.

3. Paste the command in the server's terminal and run it. It looks like this, with your own code at the end:

   ```sh
   curl -fsSL https://rma.sh/install.sh | sh -s -- YOUR-CODE
   ```

   It downloads RMA, checks the file against the release's checksum, joins your account and starts a background service. It ends with:

   ```text
   Done. This computer is a machine in your Cloud.
   ```

4. If it also prints a `loginctl enable-linger` command, run that once. Without it, RMA stops when you log out of the server.

RMA on your other device shows **Machine added**.

## Start a chat on it

Start a new chat and choose the server as the computer that runs it. Then choose a project folder on the server, an App, and send a message. The chat keeps running when you close your laptop.

## Look after it

See what the service is doing:

```sh
journalctl --user -u openremote.service -f
```

Update RMA. This keeps the server on your account:

```sh
curl -fsSL https://rma.sh/install.sh | sh
```

Remove RMA from the server. The chats stay on its disk:

```sh
curl -fsSL https://rma.sh/install.sh | sh -s -- --uninstall
```

**Warning:** adding `--purge` to that last command also deletes the server's chats and keys. They can't be brought back.

The service and its folder are called `openremote`, RMA's earlier name.

## If it doesn't work

| What you see | What to do |
| --- | --- |
| `run this as the user the chats should run as, not root` | Sign in as a normal user and run the command again. |
| `RMA runs on x86_64 Linux for now` | The server has another processor, such as ARM. RMA has no version for it. |
| `joining failed` | The code was used or is older than an hour. Select **Get a new command** in RMA. |
| `No systemd user session here` | RMA is installed but not started. Run the command the installer prints below that line, and keep it running. |
| The server shows as offline | See [A machine shows as offline](/guides/machine-offline). |
| The App you want isn't listed | See [An App is missing or signed out](/guides/app-missing-or-signed-out). |

## Next

- [What your other devices can do on this server](/learn/what-others-can-see)
- [Start chats on a schedule](/learn/work-without-you)
