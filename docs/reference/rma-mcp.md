---
title: rma-mcp
description: The local MCP server that lets Claude Code, Codex or any MCP client start, read and steer RMA chats. Setup, all 18 tools, every option and how to limit it.
---

# rma-mcp

`rma-mcp` is an MCP server. Connect it to an agent that runs outside RMA, and that agent can start RMA chats, read them, steer them and answer their requests.

It runs on the same computer as RMA and talks to its client over standard input and output. To reach a computer from Claude or ChatGPT on the web, use [Machine MCP](/learn/what-others-can-see) instead.

Agents that RMA itself runs already have tools for other chats. They don't need this server.

## Connect it

With Node.js, there is nothing to install by hand. The npm package `@morewebs/rma` carries the server.

In Claude Code:

```sh
claude mcp add rma -- npx -y -p @morewebs/rma rma-mcp
```

In a client that takes JSON:

```json
{
  "mcpServers": {
    "rma": {
      "command": "npx",
      "args": ["-y", "-p", "@morewebs/rma", "rma-mcp"]
    }
  }
}
```

Without Node.js, download `rma-mcp` for your system from the [latest release](https://github.com/morewebs/RMA/releases/latest), and give its full path as the command. The release also has `rma-mcp.mcpb`, a bundle for clients that install MCP servers from one file.

If you have `rma-cli`, `rma-cli mcp` starts the same server.

Then ask the agent: "What is the status of RMA on this computer?"

## Limit what it can do

**Warning:** without options, the client can do almost everything you can do in RMA. It can start chats, approve what their agents ask for, and delete chats.

To let it look and change nothing:

```sh
claude mcp add rma -- npx -y -p @morewebs/rma rma-mcp --read-only
```

For something in between, name the scopes it gets:

```sh
claude mcp add rma -- npx -y -p @morewebs/rma rma-mcp --scopes chats:read,chats:create,chats:prompt
```

An agent in an RMA chat can't use this server to control its own chat or approve its own requests, unless you add `--allow-self-control`.

## Options

| Option | What it does |
| --- | --- |
| `--read-only` | Offers only what reads |
| `--scopes` | Allows only these [scopes](#scopes), separated by commas |
| `--allow-domains` | Allows only these [domains](#domains) |
| `--deny-domains` | Blocks these domains |
| `--allow-devices` | Allows only these devices, by ID. `local` is this computer |
| `--toolsets` | Which [toolsets](#toolsets) to offer. Default: `core` |
| `--allow-self-control` | Lets an RMA chat control its own chat and approve its own requests |
| `--max-output-bytes` | The longest answer of one call, from 4096 to 2097152. Default: 131072 |
| `--no-autostart` | Doesn't start RMA's background service if none is running |
| `--data-dir` | Uses another data folder than `~/.openremote` |
| `--url`, `--token` | Reach an RMA service by its address and access key |
| `-h`, `--help` | Prints help |
| `-V`, `--version` | Prints the version |

`RMA_DATA_DIR`, `RMA_API_URL` and `RMA_TOKEN` in the environment set the same as `--data-dir`, `--url` and `--token`.

### Toolsets

| Toolset | Tools |
| --- | --- |
| `core` | The 12 [core tools](#core-tools) |
| `bots` | `rma_bots_list` |
| `automations` | `rma_automations_list` |
| `plugins` | `rma_plugins_list` |
| `browser` | `rma_browser_state` |
| `github` | `rma_github_query` |
| `ops` | `rma_projects_list` |
| `all` | All 18 |

The option replaces the default. To add bots to the core tools, write `--toolsets core,bots`.

You rarely need more than `core`: its `rma_cli_exec` reaches everything `rma-cli` can do.

### Scopes

`machines:read`, `chats:read`, `chats:prompt`, `chats:create`, `chats:control`, `approvals:answer`, `cli:read`, `cli:write`, `cli:control`, `all`

### Domains

A domain is an area of RMA, close to a group of `rma-cli` commands:

`system`, `daemon`, `chats`, `approvals`, `devices`, `cloud`, `machines`, `apps`, `acp`, `endpoints`, `projects`, `bots`, `automations`, `plugins`, `marketplaces`, `mcp-servers`, `skills`, `github`, `browser`, `teams`, `pairing`, `push`, `api`, `meta`

## Core tools

An input marked "required" has to be there. `chat_id` takes a chat's ID, the start of it (4 characters or more), or its exact title. `device` takes a device's name or ID, or `local`.

### rma_status

Reads RMA's health and version, and the number of Apps, chats and Cloud devices. No inputs.

### rma_list_devices

Lists this computer, your Cloud devices and whether each is online, and machines you reach over SSH. No inputs.

### rma_get_machine_info

Lists the Apps and project folders of a computer.

| Input | Meaning |
| --- | --- |
| `device` | The computer. Default: this one |

### rma_list_chats

Lists chats.

| Input | Meaning |
| --- | --- |
| `device` | Only this device's chats |
| `status` | `working`, `waiting`, `idle`, `stopped` or `failed` |
| `harness` | Only chats of this App, by [its ID](/reference/apps) |
| `limit` | 1 to 200. Default: 50. `total` in the answer counts every match |
| `full` | Gives every field of each chat |

### rma_read_chat

Reads a chat's status, its newest messages and steps, and what it waits for.

| Input | Meaning |
| --- | --- |
| `chat_id` | Required |
| `limit` | 1 to 500 messages and steps. Default: 50 |
| `from_seq` | Reads on from here. Use the `next_seq` of an earlier answer |
| `raw` | Gives RMA's raw events instead of messages |

### rma_list_pending_approvals

Lists the requests and questions that wait for an answer.

| Input | Meaning |
| --- | --- |
| `chat_id` | Only this chat's |

### rma_create_chat

Starts a chat. It can also send the first message and wait for the reply.

| Input | Meaning |
| --- | --- |
| `harness` | Required. The App, by [its ID](/reference/apps) |
| `workspace` | The project folder, as a full path |
| `prompt` | The first message |
| `wait_seconds` | Waits for the reply, 45 seconds at most |
| `include_events` | Adds the raw events of the turn it waited for |
| `title` | The chat's name |
| `model`, `effort`, `fast`, `permission_mode` | In the App's own words. Without them, the App's defaults |
| `bot_id` | Starts the chat with this bot |
| `device` | Starts it on another device |
| `synced` | Whether the chat syncs through RMA Cloud |
| `request_id` | A key of your own. The same key never starts a second chat |

### rma_send_prompt

Sends a message to a chat.

| Input | Meaning |
| --- | --- |
| `chat_id` | Required |
| `text` | Required |
| `mode` | `prompt` sends it, `queue` keeps it for after the running turn, `steer` puts it into the running turn |
| `wait_seconds` | Waits for the reply, 45 seconds at most |
| `include_events` | Adds the raw events of the turn it waited for |
| `dismiss_questions` | Dismisses questions the chat waits on |
| `request_id` | A key of your own. The same key never sends twice |

If the turn takes longer than 45 seconds, it goes on. Read the chat later with `rma_read_chat`.

### rma_control_chat

Changes or stops a chat.

| Input | Meaning |
| --- | --- |
| `chat_id` | Required |
| `action` | Required. One of the actions below |
| `title` | For `rename` |
| `model`, `effort`, `fast`, `permission_mode` | For `update_settings` |
| `project` | For `set_workspace`: a project's ID or folder |
| `synced` | For `set_sync` |
| `before_message_id`, `inclusive` | For `fork`: where the copy ends |
| `turn_id`, `revert_mode`, `force` | For `revert`. `revert_mode` is `files_only` or `files_and_rewind` |

The actions are `interrupt`, `stop`, `resume`, `wake`, `rename`, `update_settings`, `set_workspace`, `set_sync`, `delete`, `fork`, `revert` and `team_stop`.

### rma_answer_approval

Answers a request or a question. Give exactly one of `choice`, `text`, `answers` and `skip`.

| Input | Meaning |
| --- | --- |
| `decision_id` | Required. From `rma_list_pending_approvals` |
| `choice` | One of the options the request lists. Each App has its own words |
| `text` | An answer in your own words |
| `answers` | For several questions at once: a list of answers for each |
| `skip` | `true` skips the question |

### rma_cli_help

Prints the help of `rma-cli`, so that the agent can find a command.

| Input | Meaning |
| --- | --- |
| `path` | The command as a list, such as `["bot", "create"]`. `[]` is the top |

### rma_cli_exec

Runs an [`rma-cli` command](/reference/rma-cli) and returns JSON. The limits you set for this server apply to it.

| Input | Meaning |
| --- | --- |
| `args` | Required. The command as a list, without `rma-cli`: `["bot", "list"]` |
| `device` | Runs it on another device |

## Other tools

These read only. Turn them on with [`--toolsets`](#toolsets).

### rma_bots_list

Lists bots.

| Input | Meaning |
| --- | --- |
| `full` | Gives each bot's whole configuration |

### rma_automations_list

Lists automations. No inputs.

### rma_plugins_list

Lists installed plugins and the skills RMA found. No inputs.

### rma_browser_state

Reads the tabs and bookmarks of RMA's built-in browser. No inputs.

### rma_github_query

Lists issues or pull requests, through the `gh` command on your computer.

| Input | Meaning |
| --- | --- |
| `kind` | Required. `issues` or `prs` |
| `repo` | The repository |
| `cwd` | A folder inside the repository, instead of `repo` |
| `state` | Only this state |
| `limit` | 1 to 100 |
| `bodies` | Adds the text of issues |

### rma_projects_list

Lists the project folders RMA knows. No inputs.

## If it doesn't work

- **The client shows no tools:** run `npx -y -p @morewebs/rma rma-mcp --version` in a terminal. If that fails, the client can't start it either.
- **It can't reach RMA:** open RMA, then connect the client again.
- **A tool is missing:** `--read-only`, `--scopes` and the domain options hide what they don't allow, and naming a toolset replaces `core`.
