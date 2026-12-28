---
title: Process plugins
description: The protocol between RMA and a plugin's own program. How it starts, the messages for agent tools, hooks and pages, what it can ask RMA, and every limit.
---

# Process plugins

A process plugin is a program RMA starts and talks to. It can give agents tools, take part in chats through hooks, and answer its own pages. You can write it in any language that makes a program.

**Warning:** it runs outside any sandbox, with your account's permissions.

This page is the protocol, version 1. The fields of `openremote.json` are under [Plugin manifest and powers](/reference/plugin-manifest). For a program that adds an App, see [App plugins](/reference/app-plugins).

## Start from an example

The [SDK repository](https://github.com/morewebs/rma-sdk) has two in Rust: `examples/03-process-workspace-inspector`, with tools and a page, and `examples/11-process-turn-memory`, with hooks. It can also try a program without RMA:

```sh
git clone https://github.com/morewebs/rma-sdk
node rma-sdk/cli/rma-sdk.mjs smoke-process ./ticket-tools
```

## How it runs

- **One program for each plugin.** RMA starts it when something first needs it, and stops it when the plugin is turned off, updated or removed, or when RMA quits.
- **When standard input closes, exit.** RMA is gone.
- **It runs in the plugin's folder.** Keep your data in the folder that `OPENREMOTE_PLUGIN_DATA` names. An update replaces the plugin's own folder.
- **If it stops by itself,** RMA starts it again at the next need, after a pause that grows from one second to a minute.

The environment is almost empty. Your program gets `PATH`, the home and temporary folders, the language and time zone, the system's own variables, and these:

| Variable | Meaning |
| --- | --- |
| `OPENREMOTE_PLUGIN_ID` | The plugin's ID |
| `OPENREMOTE_PLUGIN_ROOT` | The folder it runs from |
| `OPENREMOTE_PLUGIN_DATA` | A folder for its data |

For anything else, such as a proxy, make a [setting](/reference/plugin-manifest#settings).

## Messages

RMA and the program exchange JSON-RPC 2.0 messages over standard input and output, one per line, in UTF-8. A line can be 16 MiB.

Write nothing else to standard output. What you write to standard error goes to the log of RMA's background service.

### initialize

RMA's first request. Answer within 20 seconds.

```json
{"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {
  "protocol": 1,
  "openremote": "0.4.0",
  "plugin": {
    "id": "ticket-tools@local",
    "name": "ticket-tools",
    "version": "0.1.0",
    "root": "/home/ana/.openremote/plugins/local/ticket-tools",
    "data": "/home/ana/.openremote/plugin-data/ticket-tools@local",
    "scope": "machine"
  },
  "powers": ["agent_tools", "run_programs"],
  "settings": {"address": "https://tickets.example.com"},
  "platform": "linux"
}}
```

`openremote` is the version of RMA's background service. `settings` has every setting with a value, secrets included. `platform` is `windows`, `macos` or `linux`. Answer with the protocol you speak:

```json
{"jsonrpc": "2.0", "id": 1, "result": {"protocol": 1}}
```

### tools/call

An agent called one of your tools.

```json
{"jsonrpc": "2.0", "id": 7, "method": "tools/call", "params": {
  "name": "find_ticket",
  "arguments": {"number": 214},
  "chat": {"id": "2320d324-78ce-4ee1-b13e-18e7ca310f14", "workspace": "/home/ana/bookshop", "harness": "claude", "model": null}
}}
```

Answer with the result of an MCP tool. `content` can hold text and pictures:

```json
{"jsonrpc": "2.0", "id": 7, "result": {
  "content": [{"type": "text", "text": "214: The cart forgets its items"}],
  "isError": false
}}
```

Set `isError` to `true` for a failure the agent should read about. The time limit is the tool's `timeout_secs`, 120 seconds by default.

Whether the user is asked first depends on the chat's [permission mode](/learn/approvals#permission-modes).

### ui/request

One of your pages called [`openremote.program.request`](/reference/javascript-plugins#program).

```json
{"jsonrpc": "2.0", "id": 12, "method": "ui/request", "params": {"name": "open_tickets", "params": {}}}
```

Answer any JSON within 60 seconds. For longer work, answer at once and let the page ask again.

### Messages without an answer

| Message | From | Meaning |
| --- | --- | --- |
| `settings/changed` | RMA | The user saved settings. `params.settings` has them all |
| `call/cancelled` | RMA | Nobody waits for the call `params.id` anymore. Stop if you can |
| `log` | Program | Writes `params.message` to the log, with `params.level`. Never log secrets |

## Hooks

List them in [`contributes.hooks`](/reference/plugin-manifest#hooks). Each is a request with the same `chat` object as `tools/call`. Answer `{}` to change nothing.

**Your answer has little time.** A late one is dropped, and the chat goes on without it. RMA sends no hooks for chats in an App's own terminal.

### chat/turn_start

A message is about to go to the App. The parameters are `chat`, `turn`, `text` and `origin`. `origin` is `null` for the user's own message, and names the chat if another agent sent it.

```json
{"jsonrpc": "2.0", "id": 9, "result": {"context": "The shop uses Postgres 17."}}
```

RMA adds the context to the message. The chat doesn't show it. All plugins together have 8 seconds. Each can add 4,000 characters, and all of them 8,000. For some Apps, it is 4,000 for all.

Messages that begin with `/`, and messages that steer a running turn, don't send this hook.

### chat/turn_end

A turn is over. The parameters are `chat`, `turn`, `outcome` (`completed`, `interrupted` or `failed`), `origin`, `user` and `assistant`: what was written and what the agent replied. RMA ignores your answer, but send one within 60 seconds.

### chat/session_start

A conversation begins. The parameters are `chat` and `source`: `startup`, `resume`, `clear` or `compact`. Answer with `context`, as for `chat/turn_start`.

### chat/tool_start

The agent is about to use a tool. The parameters are `chat`, `turn`, `call` (the call's ID) and `tool`:

| Field | Meaning |
| --- | --- |
| `tool.name` | The App's own name for the tool |
| `tool.kind` | `shell`, `read`, `search`, `fetch`, `edit`, `mcp` or `other`, the same in every App |
| `tool.input` | What the agent passed. If the call has them, `command`, `path`, `url` and `pattern` have these names in every App |
| `tool.agent` | Set when a subagent made the call |

To stop the call, answer with a reason the agent reads:

```json
{"jsonrpc": "2.0", "id": 13, "result": {"deny": "Use npm run deploy:staging. Production is closed on Fridays."}}
```

A hook can't approve a call.

### chat/tool_end

The tool answered. The parameters are those of `chat/tool_start`, with `output`, `is_error` and `can_replace`. You can answer with:

- `output`: what the agent reads in place of the tool's answer. RMA ignores it when `can_replace` is `false`.
- `context`: text the agent reads after it, 4,000 characters for all plugins together.

The chat still shows the user the tool's own answer.

### Which Apps support them

`turn_start` and `turn_end` work in every App.

`session_start`, `tool_start` and `tool_end` work in Claude Code, Codex, OpenCode, Grok and Pi 0.99.0 or later. They don't work in Codex with a ChatGPT plan. For these three, all plugins together have 6 seconds for one tool call.

## What the program can ask RMA

Send a request with an `id` of your own. Each needs a power the user approved.

| Method | Power | Parameters | Answer |
| --- | --- | --- | --- |
| `chats/list` | `read_chats` | | `{"chats"}` |
| `chats/read` | `read_chats` | `chat` | `{"text"}` |
| `chats/start` | `agent_tools` | `harness`, `workspace?`, `model?`, `effort?`, `prompt?` | `{"chat"}` |
| `chats/prompt` | `agent_tools` | `chat`, `text` | `{"queued": true}` |
| `chats/stop` | `agent_tools` | `chat` | `{"stopped": true}` |
| `models/transcribe` | `speech_to_text` | `audio` in base64, `mime?`, `language?`, `prompt?` | `{"text", "model"}` |
| `models/speak` | `text_to_speech` | `text`, `voice?` | `{"audio", "mime", "model"}` |
| `models/chosen` | The one of `kind` | `kind`: `speech_to_text` or `text_to_speech` | `{"model"}` |

Audio can be 10 MB before base64. A plugin installed for one project reaches only that project's chats. A chat you start asks for permission as the App does by default.

## Errors

| Code | Meaning |
| --- | --- |
| `-32601` | There is no such method |
| `-32602` | The parameters are wrong |
| `-32000` | The call failed. The message says why |
| `-32003` | The plugin lacks the power, or the chat is in another project |
| `-32004` | The user has chosen no voice model of that kind |

## If it doesn't work

- **RMA refuses the plugin at install:** `entry` has to be a file in the folder, for the system you are on. `node` or `python3` from the `PATH` is refused.
- **A call says which setting to set:** a setting marked `required` is empty.
- **Nothing arrives:** write each message on one line, end it with a line break, and flush the output.
