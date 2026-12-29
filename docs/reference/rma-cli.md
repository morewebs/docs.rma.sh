---
title: rma-cli
description: Every rma-cli command, its options and exit codes. Control RMA chats, approvals, machines, Apps, bots, automations, plugins and agent teams from a terminal.
---

# rma-cli

`rma-cli` controls RMA from a terminal or a script. To install it and try it, see [Control RMA from the terminal](/start/terminal).

Every command explains itself with `--help`. Many group names also work in the plural, such as `rma-cli chats list`.

## How commands take input

- **A chat** is its title, its ID or the start of its ID. Inside a chat that RMA started, you can leave it out: the command uses that chat.
- **JSON:** commands marked "Takes JSON" read it from `--json-body '{…}'` or `--file settings.json`. To see the shape, read the current value first, with the matching `list` or `get` command and `--json`.
- **`-`** reads a prompt or a text from standard input.

## Options for every command

| Option | What it does |
| --- | --- |
| `-o`, `--output` | `human` (default), `json`, `jsonl` or `quiet` |
| `--json` | Same as `--output json` |
| `-q`, `--quiet` | Prints IDs or values only |
| `-d`, `--device` | Runs the command on another device of your account, by name or ID. `local` is this computer |
| `--data-dir` | Uses another data folder than `~/.openremote` |
| `--url`, `--token` | Reach an RMA service by its address and access key |
| `--request-id` | A key of your own, so that a repeated command runs once |
| `--no-autostart` | Doesn't start RMA's background service if none is running |
| `-h`, `--help` | Prints help |
| `-V`, `--version` | Prints the version |

The same three settings can come from the environment: `RMA_DATA_DIR`, `RMA_API_URL` and `RMA_TOKEN`.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | It worked. After `--wait`, also when the agent waits for an answer |
| 1 | It failed, or the turn failed. The reason is on stderr |
| 2 | The command was incomplete, or a name fits more than one thing |
| 3 | Not allowed, for example because the access key is wrong |
| 4 | Not found |
| 5 | It conflicts with the present state |
| 6 | The turn was interrupted |

## Check RMA

| Command | What it does |
| --- | --- |
| `rma-cli health` | Prints `ok` if the service answers |
| `rma-cli status` | Shows the service, how many Apps are available, and the number of chats and devices |
| `rma-cli capabilities` | Lists the Apps RMA found, with versions and sign-in |
| `rma-cli diagnostics` | Exports diagnostics with secrets removed |
| `rma-cli backup` | Backs up RMA's state on this computer |
| `rma-cli receipt <request-id>` | Shows what became of a command sent with `--request-id` |
| `rma-cli openapi` | Prints the description of the HTTP API |
| `rma-cli notices` | Prints the licenses of the software in RMA |

## rma-cli daemon

The daemon is RMA's background service. The RMA window starts it by itself.

| Command | What it does |
| --- | --- |
| `rma-cli daemon start` | Starts the service without a window, if none is running |
| `rma-cli daemon ensure` | Does the same, and prints how to connect |
| `rma-cli daemon status` | Shows whether it runs, how it was started and for how long |
| `rma-cli daemon stop` | Stops a service started from the terminal. `--force` also stops the one that belongs to the window or a server. `--reason` is written to the log |
| `rma-cli daemon info` | Shows the data folder and where the port and token files are |

**Warning:** stopping the service stops every chat that is running. You can resume them.

## rma-cli chat

### Find and read

| Command | What it does |
| --- | --- |
| `rma-cli chat list` | Lists chats. Narrow it with `--status`, `--app` and `--limit` |
| `rma-cli chat get [chat]` | Shows a chat's App, model, folder and state |
| `rma-cli chat read [chat]` | Prints the newest messages and steps. `--limit` sets how many, `--from-seq` reads on from an earlier point, `--raw` prints the stored events |
| `rma-cli chat tail [chat]` | Prints events as they happen. `--after` starts from a point, `--limit` stops after that many |
| `rma-cli chat wait [chat]` | Waits until the turn ends or the agent asks something. `--timeout` in seconds, 60 by default. `--after` starts from a point |

### Start and send

| Command | What it does |
| --- | --- |
| `rma-cli chat new --app <app>` | Starts a chat. See the options below |
| `rma-cli chat send [chat] <message>` | Sends a message. `--wait` waits that many seconds for the answer. `--mode` is `prompt`, `queue` or `steer`. `--mention` lets the agent read another chat. `--dismiss-questions` drops open questions. `--chat` names the chat |
| `rma-cli chat steer [chat] <message>` | Changes the direction of a running turn. Also takes `--chat` and `--dismiss-questions` |
| `rma-cli chat queue add <chat> <message>` | Puts a message behind the running turn |
| `rma-cli chat queue steer <chat> <item>` | Sends a queued message into the running turn |
| `rma-cli chat queue remove <chat> <item>` | Takes a message out of the queue |
| `rma-cli chat queue resume [chat]` | Lets a paused queue go on |

Options of `rma-cli chat new`:

| Option | What it sets |
| --- | --- |
| `--app` | The App, by the ID that `rma-cli app list` shows. Required |
| `--workspace` | The project folder, as a full path |
| `--prompt` | The first message |
| `--wait` | Seconds to wait for the answer |
| `--title` | The chat's title |
| `--model`, `--effort`, `--fast` | The model, how hard it thinks, and fast mode |
| `--permission-mode` | [The permission](/learn/approvals#permission-modes): `manual`, `accept_edits`, `plan`, `auto` or `bypass_permissions` |
| `--synced` | Shares the chat with your other devices |
| `--app-account-id` | An account you added to the App |
| `--endpoint-id` | A model server of your own |
| `--bot-id` | The bot this chat belongs to |

### Stop and go on

| Command | What it does |
| --- | --- |
| `rma-cli chat interrupt [chat]` | Ends the running turn. The chat stays ready |
| `rma-cli chat stop [chat]` | Stops the App behind the chat |
| `rma-cli chat resume [chat]` | Starts a stopped chat again |
| `rma-cli chat wake [chat]` | Wakes a chat that RMA put to sleep |
| `rma-cli chat recovery [chat]` | Checks whether a chat can be recovered. Changes nothing |
| `rma-cli chat team-stop [chat]` | Stops all workers of a lead |

### Change

| Command | What it does |
| --- | --- |
| `rma-cli chat rename [chat] <title>` | Renames a chat. Also takes `--chat` |
| `rma-cli chat settings [chat]` | Changes `--model`, `--effort`, `--permission-mode` or `--fast` (`true` or `false`) |
| `rma-cli chat workspace <chat> [project]` | Moves a chat to another project, or to none |
| `rma-cli chat endpoint <chat> [endpoint]` | Uses a model server of your own, or stops using it |
| `rma-cli chat sync <chat>` | Shares a chat with your other devices. `--disable` stops it |
| `rma-cli chat delete <chat>` | Deletes a chat |

**Warning:** deleting a synced chat deletes it on every device.

### Undo and fork

| Command | What it does |
| --- | --- |
| `rma-cli chat snapshots [chat]` | Lists the turns you can go back to |
| `rma-cli chat revert [chat] --turn <turn>` | Puts the files back to before that turn. `--mode files_and_rewind` rewinds the chat too. `--force` overwrites files that changed since |
| `rma-cli chat fork [chat] --before <message>` | Starts a new chat with everything before that message. `--inclusive` keeps the message |

### Look around a project

| Command | What it does |
| --- | --- |
| `rma-cli chat fs-dirs [path]` | Lists folders |
| `rma-cli chat files --dir <folder>` | Finds files to mention. `--query` filters by name |
| `rma-cli chat commands` | Lists slash commands, for one App with `--harness` and one folder with `--dir` |
| `rma-cli chat git-places <folder>` | Shows the branch and worktree of one or more folders |

## rma-cli approval

| Command | What it does |
| --- | --- |
| `rma-cli approval list` | Lists requests and questions that wait, with the answers each accepts. `--chat` for one chat, `--all` to include answered ones |
| `rma-cli approval answer <id>` | Answers one. `--choice` takes a listed answer, `--text` a free answer to a question, `--answers-json` answers to several questions. `--skip` skips a question |

## rma-cli team

These commands run [agent teams](/learn/agent-teams). They need a lead: run them inside a chat, or add `--chat`.

| Command | What it does |
| --- | --- |
| `rma-cli team harnesses [app]` | Lists the Apps a worker can use, or one App's models |
| `rma-cli team spawn --harness <app> --brief <task>` | Starts a worker. See the options below |
| `rma-cli team list` | Lists the lead and its workers |
| `rma-cli team wait` | Waits for a report. `--mode any` or `all`, `--agent` for one worker, `--timeout` in seconds |
| `rma-cli team read <worker>` | Prints a worker's newest message. `--tail` prints more, `--before` earlier ones |
| `rma-cli team diff <worker>` | Shows what a worker changed. `--stat` lists files only, `--path` picks one, `--page` turns pages |
| `rma-cli team message <worker> <text>` | Sends a message. `--steer` sends it into the running turn, `--release` lets a held queue go on |
| `rma-cli team report <text>` | Sends a note from a worker to its lead. `--status` says how it is going |
| `rma-cli team interrupt <worker>` | Ends a worker's turn and keeps the worker |
| `rma-cli team resume <worker>` | Starts a stopped worker again |
| `rma-cli team stop [chat]` | Stops a lead's workers, or one with `--agent` |
| `rma-cli team stop-all` | Stops every running worker of the lead |
| `rma-cli team clean <worker>` | Removes a finished worker's worktree folder and keeps its branch. Refuses while there is uncommitted work, unless you add `--force` |
| `rma-cli team machines` | Lists machines that a team can see |
| `rma-cli team settings-get` | Shows the limits for teams |
| `rma-cli team settings-set` | Changes them. Takes JSON |
| `rma-cli team skill` | Prints instructions for an agent that leads a team |

**Warning:** `rma-cli team clean --force` deletes uncommitted work.

Options of `rma-cli team spawn`:

| Option | What it sets |
| --- | --- |
| `--harness` | The worker's App. Required |
| `--brief` | The task. Required |
| `--workspace` | `inherit` shares the lead's folder, `worktree` makes a new one |
| `--branch`, `--base-branch` | The worktree's branch, and where it starts |
| `--title`, `--model`, `--effort` | The worker's title, model and effort |
| `--wait` | Seconds to wait for the report |
| `--start-id` | A key of your own, so that a retry doesn't start a second worker |
| `--machine` | `local`. Workers run where their lead runs |

## rma-cli app

| Command | What it does |
| --- | --- |
| `rma-cli app list` | Lists Apps with their ID, version and sign-in |
| `rma-cli app models <app>` | Lists an App's models |
| `rma-cli app refresh <app>` | Reads the App's models again |
| `rma-cli app signin-start <app>` | Starts signing in to an App |
| `rma-cli app signin-status <app>` | Shows how the sign-in is going, with its link or code |
| `rma-cli app signin-input <app> <text>` | Hands over a code or address that the sign-in asks for |
| `rma-cli app signin-stop <app>` | Cancels the sign-in |
| `rma-cli app accounts-list <app>` | Lists the accounts you added to an App |
| `rma-cli app accounts-create <app>` | Adds an account. Takes JSON |
| `rma-cli app accounts-update <app> <account>` | Changes an account. Takes JSON |

## rma-cli acp

ACP, the Agent Client Protocol, lets RMA run agents that aren't built in.

| Command | What it does |
| --- | --- |
| `rma-cli acp list` | Lists the ACP agents you added |
| `rma-cli acp save` | Saves the list. Takes JSON, and replaces what was there |

## rma-cli endpoint

An endpoint is a model server of your own.

| Command | What it does |
| --- | --- |
| `rma-cli endpoint list` | Lists endpoints, for one App with `--harness` |
| `rma-cli endpoint add` | Adds or changes one. Takes JSON |
| `rma-cli endpoint models <endpoint>` | Lists the models it offers |
| `rma-cli endpoint enable <endpoint>` | Turns it on |
| `rma-cli endpoint disable <endpoint>` | Turns it off |
| `rma-cli endpoint set-default` | Makes one the default of an App. Takes JSON |
| `rma-cli endpoint remove <endpoint>` | Removes it |

## rma-cli project

| Command | What it does |
| --- | --- |
| `rma-cli project list` | Lists projects |
| `rma-cli project add <folder>` | Adds one or more folders as projects |
| `rma-cli project remove <project>` | Takes a project off the list. The folder stays |

## rma-cli cloud

| Command | What it does |
| --- | --- |
| `rma-cli cloud status` | Shows whether this computer is signed in |
| `rma-cli cloud signin` | Starts signing in to your moreweb account. `--open` opens the browser |
| `rma-cli cloud signin-cancel` | Cancels the sign-in |
| `rma-cli cloud signout` | Signs this computer out |
| `rma-cli cloud enroll` | Prints the command that [adds a Linux server](/start/linux-server) |
| `rma-cli cloud trust-get` | Shows what your other devices may do on this computer |
| `rma-cli cloud trust-set` | Replaces all of it. Takes JSON |
| `rma-cli cloud teams [method] [path]` | Calls the service behind people's teams. Takes JSON |

**Warning:** `rma-cli cloud trust-set` puts every setting that you leave out back to its default, including the list of devices you refuse. Save the present settings to a file, change that file and send all of it:

```sh
rma-cli cloud trust-get --json > trust.json
rma-cli cloud trust-set --file trust.json
```

| Setting | What it does |
| --- | --- |
| `allow_remote_control` | `false` stops your other devices from using chats and Apps on this computer |
| `allowed_remote_peers` | A list of device IDs. If it isn't empty, only these devices may |
| `denied_remote_peers` | A list of device IDs that may not |
| `accept_browser_sync` | Lets your other devices update the browser's bookmarks and settings here |
| `auto_rerun_plugin_commands` | Runs a plugin's own setup command again when a chat starts. Off by default |
| `require_plugin_sha256` | Installs a plugin from a marketplace only if its checksum matches. Off by default |

## rma-cli device

| Command | What it does |
| --- | --- |
| `rma-cli device list` | Lists the devices of your account, and which are online |
| `rma-cli device set-kind <device> <kind>` | Makes a device a `machine`, which runs chats for the others, or a `desktop`, which doesn't |
| `rma-cli device remove <device>` | [Removes a device](/learn/what-others-can-see#remove-a-device) from your account |

## rma-cli machine

These are computers that this RMA reaches over SSH. The machines of your account are under `rma-cli device`.

| Command | What it does |
| --- | --- |
| `rma-cli machine list` | Lists them |
| `rma-cli machine status [machine]` | Shows the state of one, or of all |
| `rma-cli machine add` | Adds one. Takes JSON |
| `rma-cli machine install-harness <machine> <app>` | Installs an App there. `--with-runtime` also installs what the App needs to run |
| `rma-cli machine remove <machine>` | Removes it from the list |

## rma-cli pair

`rma-cli pair` makes an invitation for [a phone without an account](/start/phone-or-browser#with-a-qr-code).

| Option | What it does |
| --- | --- |
| `--remote` | Lets the phone send messages. Without it, the phone can only read |
| `--list` | Lists paired phones |
| `--revoke` | Removes one phone, by its ID |
| `--revoke-all` | Removes all phones and cancels an open invitation |
| `--cancel` | Cancels an open invitation |

## rma-cli automation

| Command | What it does |
| --- | --- |
| `rma-cli automation list` | Lists the rules |
| `rma-cli automation create` | Creates or changes a rule. Takes JSON. `--app-account-id` picks an added account |
| `rma-cli automation run <rule>` | Runs a rule once, at once |
| `rma-cli automation pause <rule>` | Pauses a rule. `--resume` lets it go on |
| `rma-cli automation enable <rule>` | Turns a rule on |
| `rma-cli automation disable <rule>` | Turns a rule off |
| `rma-cli automation webhook <hook> --key <key>` | Calls a rule's webhook. Takes JSON |
| `rma-cli automation delete <rule>` | Deletes a rule |

## rma-cli bot

| Command | What it does |
| --- | --- |
| `rma-cli bot list` | Lists bots. `--full` prints everything about each |
| `rma-cli bot get <bot>` | Shows one, by ID, `@handle` or name |
| `rma-cli bot templates` | Lists templates to start from |
| `rma-cli bot create` | Creates a bot. Takes JSON. `--app-account-id` picks an added account |
| `rma-cli bot import` | Creates a bot from a folder. Takes JSON |
| `rma-cli bot update <bot>` | Changes a bot. Takes JSON, and `--app-account-id` |
| `rma-cli bot delete <bot>` | Deletes a bot |
| `rma-cli bot soul-get <bot>` | Prints its instructions, the file `SOUL.md` |
| `rma-cli bot soul-set <bot> [text]` | Replaces them, from the text or `--file` |
| `rma-cli bot memory-get <bot>` | Prints its memory, the file `MEMORY.md` |
| `rma-cli bot memory-set <bot> [text]` | Replaces it, from the text or `--file` |
| `rma-cli bot memory-history <bot>` | Lists earlier versions of its memory |
| `rma-cli bot memory-undo <bot>` | Goes back one version, or to the one named by `--snapshot` |
| `rma-cli bot acl-get <bot>` | Shows who may use the bot |
| `rma-cli bot acl-set <bot>` | Changes it. Takes JSON |
| `rma-cli bot acl-check <bot>` | Tests whether somebody may use it. Takes JSON |
| `rma-cli bot connectors-get <bot>` | Shows its connections |
| `rma-cli bot connectors-set <bot>` | Changes them. Takes JSON |
| `rma-cli bot guard-check <bot>` | Tests what the bot's Safety Guard would do with an action. Takes JSON |
| `rma-cli bot activity <bot>` | Lists what the bot did. `--limit` sets how much |

## rma-cli plugin

| Command | What it does |
| --- | --- |
| `rma-cli plugin list` | Lists installed plugins |
| `rma-cli plugin stage` | Fetches a plugin so that you can review what it asks for. Takes JSON |
| `rma-cli plugin install <stage>` | Installs a plugin you reviewed. Takes JSON |
| `rma-cli plugin cancel <stage>` | Drops it instead |
| `rma-cli plugin enable <plugin>` | Turns a plugin on |
| `rma-cli plugin disable <plugin>` | Turns it off |
| `rma-cli plugin remove <plugin>` | Removes it |
| `rma-cli plugin settings-get <plugin>` | Shows its settings |
| `rma-cli plugin settings-set <plugin>` | Changes them. Takes JSON |
| `rma-cli plugin request <plugin> <name>` | Sends a request to a plugin. Takes JSON |
| `rma-cli plugin file <plugin> <path>` | Prints a file that came with a plugin |

## rma-cli marketplace

| Command | What it does |
| --- | --- |
| `rma-cli marketplace list` | Lists your marketplaces |
| `rma-cli marketplace catalog` | Lists the plugins they offer |
| `rma-cli marketplace add` | Adds a marketplace. Takes JSON |
| `rma-cli marketplace refresh <name>` | Reads its list again |
| `rma-cli marketplace enable <name>` | Turns it on |
| `rma-cli marketplace disable <name>` | Turns it off |
| `rma-cli marketplace remove <name>` | Removes it |

## rma-cli skill

| Command | What it does |
| --- | --- |
| `rma-cli skill list` | Lists the skills RMA found. Narrow it with `--project` and `--scope` |
| `rma-cli skill enable <skill>` | Turns a skill on, everywhere or in one `--project` |
| `rma-cli skill disable <skill>` | Turns it off, everywhere or in one `--project` |

## rma-cli mcp-server

These are MCP servers that RMA gives to your agents.

| Command | What it does |
| --- | --- |
| `rma-cli mcp-server list` | Lists them |
| `rma-cli mcp-server add` | Adds one, with `--name`, `--detail`, `--command`, `--machine` and `--needs-key`. Also takes JSON |
| `rma-cli mcp-server ack-key <server>` | Says that you have set the server's key |
| `rma-cli mcp-server enable <server>` | Turns it on |
| `rma-cli mcp-server disable <server>` | Turns it off |
| `rma-cli mcp-server remove <server>` | Removes it |

## rma-cli mcp

`rma-cli mcp` runs RMA's own MCP server, so that another assistant on this computer can use RMA. It talks over standard input and output, and an assistant starts it for you. [rma-mcp](/reference/rma-mcp) says how to connect one and lists every tool.

| Option | What it does |
| --- | --- |
| `--read-only` | Lets the assistant look and not change |
| `--scopes` | Asks only for these [scopes](/reference/rma-mcp#scopes), such as `chats:read,approvals:answer` |
| `--toolsets` | Adds tools for `bots`, `automations`, `plugins`, `browser`, `github`, `ops` or `all`. The default is `core` |
| `--allow-domains`, `--deny-domains` | Allows or refuses whole areas, such as `chats` or `plugins` |
| `--allow-devices` | Allows only these devices, by ID or `local` |
| `--max-output-bytes` | The largest answer, in bytes |
| `--allow-self-control` | Lets a chat that RMA runs control itself. Off by default |

**Warning:** `--allow-self-control` lets an agent approve its own requests.

## rma-cli mcp-app

These are the apps that use RMA through `rma-mcp`. [One can do nothing until you allow it](/reference/rma-mcp#allow-it-in-rma).

| Command | What it does |
| --- | --- |
| `rma-cli mcp-app list` | Lists them, with the ones that wait for your answer |
| `rma-cli mcp-app allow <app>` | Shows what the app asks for, and allows it once you type yes. `--permissions chats:read,chats:prompt` allows only those. It needs a terminal, so a script can't run it |
| `rma-cli mcp-app remove <app>` | Takes everything back. The app has to ask again |

## rma-cli github

These use the sign-in of the `gh` command on the computer that runs RMA. Name the repository with `--repo owner/name`, or a folder inside it with `--cwd`.

| Command | What it does |
| --- | --- |
| `rma-cli github issues` | Lists issues. Narrow it with `--state`, `--label` and `--limit`. Takes `--repo` or `--cwd` |
| `rma-cli github prs` | Lists pull requests. Narrow it with `--state` and `--limit`. Takes `--repo` or `--cwd` |
| `rma-cli github pr-checks <number>` | Shows the checks of a pull request, with their `--logs`. Takes `--repo` or `--cwd` |
| `rma-cli github pr-comments <number>` | Lists review comments. Takes `--repo` or `--cwd` |
| `rma-cli github pr-fix-prompt <number>` | Writes a message that asks an agent to fix a pull request. `--kind` picks checks or comments, `--pr-title` adds the title, `--no-logs` leaves logs out. Takes `--repo` or `--cwd` |

## rma-cli browser

These control the browser inside the RMA window, so the window has to be open.

| Command | What it does |
| --- | --- |
| `rma-cli browser state` | Shows tabs, downloads, bookmarks and settings |
| `rma-cli browser tools` | Lists what an agent can do in the browser |
| `rma-cli browser call <tool> --chat <chat>` | Does one of those things for a chat. Takes JSON |
| `rma-cli browser history` | Lists visited pages. Narrow it with `--query`, `--before` and `--limit` |
| `rma-cli browser bookmarks` | Lists bookmarks |
| `rma-cli browser bookmark-save` | Saves a bookmark. Takes JSON |
| `rma-cli browser bookmark-remove <bookmark>` | Removes a bookmark |
| `rma-cli browser adblock` | Shows the state of the ad blocker |

## rma-cli push

Notifications on your devices. They are encrypted before they leave the computer.

| Command | What it does |
| --- | --- |
| `rma-cli push subscriptions` | Lists the devices that get notifications |
| `rma-cli push subscribe` | Adds one. Takes JSON |
| `rma-cli push unsubscribe <subscription>` | Removes one |
| `rma-cli push policy-get` | Shows what sends a notification |
| `rma-cli push policy-set` | Changes it. Takes JSON |
| `rma-cli push test` | Sends a test. Takes JSON |

## Everything else

| Command | What it does |
| --- | --- |
| `rma-cli api <method> <path>` | Calls RMA's HTTP API, for example `rma-cli api GET /capabilities`. `--body` or `--body-file` sends JSON. `--no-auth` leaves out the access key |
| `rma-cli completions <shell>` | Prints a completion script for `bash`, `zsh`, `fish`, `powershell` or `elvish` |
