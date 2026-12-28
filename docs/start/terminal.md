---
title: Control RMA from the terminal
description: Install rma-cli, start a chat with a coding agent, wait for its answer and approve what it asks, all from a terminal or a script.
---

# Control RMA from the terminal

`rma-cli` does from a terminal what the RMA window does: start a chat, read the answer, approve a request. Use it in scripts, or on a computer you reach over SSH.

You need RMA installed and open on the same computer, with [an App that works](/start/first-chat).

## Install rma-cli

It is one file.

On Linux:

```sh
mkdir -p ~/.local/bin
curl -fsSL -o ~/.local/bin/rma-cli https://github.com/morewebs/RMA/releases/latest/download/rma-cli-linux-x86_64
chmod +x ~/.local/bin/rma-cli
```

On macOS:

```sh
mkdir -p ~/.local/bin
curl -fsSL -o ~/.local/bin/rma-cli https://github.com/morewebs/RMA/releases/latest/download/rma-cli-macos-universal
chmod +x ~/.local/bin/rma-cli
```

On Windows, in PowerShell:

```powershell
Invoke-WebRequest https://github.com/morewebs/RMA/releases/latest/download/rma-cli-windows-x64.exe -OutFile rma-cli.exe
```

On Linux and macOS, `~/.local/bin` has to be on your `PATH`. On Windows, run `.\rma-cli.exe` from the folder you downloaded it to, or move it to a folder on your `Path`.

Check that it reaches RMA:

```sh
rma-cli status
```

```text
RMA daemon 0.4.0 (desktop) at http://127.0.0.1:55972
Apps: 7/9 available | Chats: 3 | Cloud devices: 0
```

The daemon is RMA's background service. It has its own version number.

## Start a chat and wait for the answer

1. See which Apps you can use. The first column is the name to use in commands:

   ```sh
   rma-cli app list
   ```

   ```text
   claude	Claude Code	available	2.1.357	signed_in
   codex	Codex	available	0.179.0	signed_in
   muse	Muse Code	missing	-	-
   ```

2. Start a chat in a project folder. Give the full path:

   ```sh
   rma-cli chat new --app claude --workspace ~/projects/bookshop --title "Bookshop tour" --prompt "In one short sentence, what does cart.js do?" --wait 120
   ```

   ```text
   cf1b8b3e-7945-4b88-8fb3-a396cb5abc3a

   `cart.js` exports a `total` function that adds up an array of prices and returns the sum (0 for an empty cart).
   ```

   The first line is the chat's ID. `--wait 120` waits up to 120 seconds for the answer. Without it, the command returns at once and the chat works on.

3. Send a follow-up. Name the chat by its title, its ID or the start of its ID:

   ```sh
   rma-cli chat send "Bookshop tour" "Which file would you test first?" --wait 120
   ```

The chat is also in the RMA window. You can go on in either place.

## Answer a request

When an agent needs permission, `--wait` ends early and tells you:

```text
[1 pending approval(s)/question(s) - see `rma-cli approval list --chat f496c9ea-09e2-46a6-809d-51ab49f15a4b`]
  3348bbc0-629c-487a-9fac-24bd08dd08d3: edit (choices: once, always, reject)
```

Answer with one of the choices it lists. Each App has its own words for them:

```sh
rma-cli approval answer 3348bbc0-629c-487a-9fac-24bd08dd08d3 --choice once
rma-cli chat wait "Bookshop tour" --timeout 120
```

To see every request that waits for you, in all chats, run `rma-cli approval list`.

## Use it in a script

Add `--json` to any command for JSON, or `-q` for the ID alone. `chat new`, `chat send` and `chat wait` tell a script how the turn went:

| Exit code | Meaning |
| --- | --- |
| 0 | The turn finished, or the agent waits for an answer |
| 1 | The turn failed. The reason is on stderr |
| 6 | The turn was interrupted |

## If it doesn't work

- **It can't reach RMA:** open RMA, then run `rma-cli status` again.
- **`chat id required`:** the command needs a chat. Add its title or ID, or `--chat`.
- **The turn failed with a sign-in message:** see [An App is missing or signed out](/guides/app-missing-or-signed-out).

## Next

- [Every rma-cli command](/reference/rma-cli)
- [Let one agent hand work to others](/learn/agent-teams)
- [Control RMA from your own program](/reference/sdk)
