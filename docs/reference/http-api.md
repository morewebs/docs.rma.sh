---
title: HTTP API
description: RMA's local HTTP and event-stream API. How to connect and sign in, how changes and errors work, the events of a chat, and every documented address.
---

# HTTP API

RMA's background service answers HTTP requests on your own computer. The RMA window, `rma-cli`, `rma-mcp` and the [JavaScript SDK](/reference/sdk) all use it, and so can any language.

It listens on `127.0.0.1` only, so other computers can't reach it.

## Connect

RMA must be open. Its port changes, so read it from the `mcp-port` file in RMA's data folder, `~/.openremote`. The access key is in the `token` file beside it.

On Linux and macOS:

```sh
PORT=$(cat ~/.openremote/mcp-port)
TOKEN=$(cat ~/.openremote/token)
curl -H "Authorization: Bearer $TOKEN" "http://127.0.0.1:$PORT/sessions"
```

On Windows, in PowerShell:

```powershell
$port = (Get-Content "$HOME\.openremote\mcp-port").Trim()
$token = (Get-Content "$HOME\.openremote\token").Trim()
Invoke-RestMethod "http://127.0.0.1:$port/sessions" -Headers @{ Authorization = "Bearer $token" }
```

You get your chats as JSON.

**Warning:** the key opens everything in RMA, and through its agents your files. Keep it out of web pages, logs and repositories.

Three addresses need no key: `GET /healthz`, `POST /hooks/{id}`, which has a key of its own, and the page your browser returns to after you sign in to RMA Cloud.

## Start a chat

1. Make the chat. `harness` is [the App's ID](/reference/apps), and `request_id` is any text you haven't used before:

   ```sh
   curl -X POST "http://127.0.0.1:$PORT/sessions" \
     -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     -d '{"request_id": "bookshop-1", "harness": "claude", "workspace": "/home/ana/bookshop"}'
   ```

   The answer has the chat's `id`.

2. Send a message:

   ```sh
   curl -X POST "http://127.0.0.1:$PORT/sessions/$CHAT/prompts" \
     -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     -d '{"request_id": "bookshop-2", "text": "What does cart.js do?"}'
   ```

3. Follow the answer:

   ```sh
   curl -N -H "Authorization: Bearer $TOKEN" "http://127.0.0.1:$PORT/sessions/$CHAT/events?after=0"
   ```

## Changes and request IDs

Many changes need a `request_id`: text of your own, 128 characters at most. If the connection breaks, send the same request with the same ID. RMA does it once and gives you the same answer. The same ID with different content answers 409. After a change that failed, use a new ID.

The tables below show `request_id` where it is needed. For `DELETE`, put it in the address: `?request_id=remove-7`.

`GET /receipts/{request_id}` says what became of a change: `accepted`, `completed`, `failed` or `unknown`. RMA keeps this for 24 hours.

## Errors

Most errors are JSON with `error`, a sentence, and sometimes `code`, a fixed word:

```json
{ "error": "no such chat" }
```

| Status | Meaning |
| --- | --- |
| 400 | A value is wrong |
| 401 | The key is missing or wrong. The answer is the text `unauthorized` |
| 404 | There is no such thing, or no such address |
| 409 | It conflicts with the present state |
| 422 | A field is missing or has the wrong type. The answer is plain text and names the field |
| 500 | RMA failed |
| 502 | Something RMA had to ask didn't answer |

## Events

`GET /sessions/{id}/events` is a stream of server-sent events. It gives the chat's events so far, then each new one, and stays open.

```text
id: 14
data: {"type":"message.delta","text":"`cart.js` adds up"}
```

`type` is inside `data`. There is no `event:` line. The `id` is the event's number in the chat: to go on after a break, ask with `?after=14`. If that number is higher than the chat has, you get `{"type":"stream_rewound"}` and should read the chat from the start.

`GET /chat-events?watch=ID:14,ID:0` follows up to 32 chats on one connection. Here the `event:` line is the chat's ID.

The types you need most are listed under [Events](/reference/sdk#events) of the SDK. Skip types you don't know.

## The addresses

"Send" lists the JSON fields an address needs. A `?` marks a field you can leave out. The running service describes itself too, at `GET /openapi.json` or with `rma-cli openapi`.

RMA's window uses more addresses than these. They can change in any version, so don't build on them.

### The service

| Address | What it does | Send |
| --- | --- | --- |
| `GET /healthz` | Answers `{"ok": true}`. Needs no key | |
| `GET /openapi.json` | The description of this API | |
| `GET /capabilities` | The version, and the Apps RMA found | |
| `GET /features` | The parts of this service that are running | |
| `GET /receipts/{request_id}` | What became of a change | |
| `GET /diagnostics` | Diagnostics with secrets removed | |
| `POST /state/backup` | Backs up RMA's state on this computer | |
| `GET /notices` | The licenses of the software in RMA | |

### Chats

| Address | What it does | Send |
| --- | --- | --- |
| `GET /sessions` | Lists chats | |
| `POST /sessions` | Starts a chat | `request_id`, `harness`, `workspace?`, `model?`, `effort?`, `fast?`, `permission_mode?`, `bot_id?` |
| `POST /sessions/early` | Starts the App of a chat before its first message | The same as `POST /sessions` |
| `GET /sessions/{id}` | Reads a chat | |
| `DELETE /sessions/{id}` | Stops a chat and deletes it | |
| `GET /sessions/{id}/events` | Follows a chat | `?after=` |
| `GET /chat-events` | Follows several chats | `?watch=` |
| `POST /sessions/{id}/prompts` | Sends a message | `request_id`, `text`, `mentioned_chats?` |
| `POST /sessions/{id}/queue` | Keeps a message for after the running turn | `request_id`, `text` |
| `POST /sessions/{id}/steer` | Puts a message into the running turn | `request_id`, `text` |
| `POST /sessions/{id}/interrupt` | Ends the running turn | `request_id` |
| `POST /sessions/{id}/stop` | Stops the chat | `request_id` |
| `POST /sessions/{id}/resume` | Starts a stopped chat again | `request_id` |
| `POST /sessions/{id}/wake` | Starts a stopped chat's App before the next message | |
| `GET /sessions/{id}/recovery` | Whether a stopped chat can go on | |
| `POST /sessions/{id}/title` | Renames a chat | `request_id`, `title` |
| `POST /sessions/{id}/settings` | Changes model, effort, fast mode or permission | `request_id`, `model?`, `effort?`, `fast?`, `permission_mode?` |
| `GET /sessions/{id}/share` | The [team](/learn/teams#share-a-chat) a chat is shared with, as `share`, or `null` | |
| `POST /sessions/{id}/share` | Shares a chat that runs on this computer. **The whole team can read its messages** | `team_id` |
| `DELETE /sessions/{id}/share` | Stops sharing it | |
| `POST /sessions/from-shared` | Makes a stopped chat that begins with messages you give | `harness`, `messages`: a list of `role` and `text`, `title?`, `from?`, `synced?`, `model?`, `effort?`, `fast?`, `permission_mode?` |
| `POST /cloud/shared-chats/ask` | Reads a chat that a teammate shares | `team`, `share`, `key`, `question` |
| `GET /search` | Finds bots and chats by title or text | `?q=`, `?limit=`, `?messages=` |

### Requests from agents

| Address | What it does | Send |
| --- | --- | --- |
| `GET /sessions/{id}/decisions` | Lists requests and questions that wait | |
| `POST /decisions/{id}/answer` | Answers one | `request_id`, `choice` |

### Files and turns

| Address | What it does | Send |
| --- | --- | --- |
| `GET /sessions/{id}/file` | Reads a file in the chat's folder | `?path=` |
| `GET /sessions/{id}/snapshots` | The states of the files RMA kept, one for each turn | |
| `POST /sessions/{id}/turns/{turn_id}/revert` | Puts the files back to before a turn. Answers 409 if they changed since | `mode`: `files_only` or `files_and_rewind`, `force?` |
| `POST /sessions/{id}/fork` | Copies a chat up to a message | `before_message_id`, `exclusive?` |

### Change the App of a chat

| Address | What it does | Send |
| --- | --- | --- |
| `POST /sessions/{id}/app` | Moves the chat to another App between turns | `request_id`, `expected_harness`, `harness`, `app_account_id?` |
| `POST /sessions/{id}/app/with-app-account` | The same, on an added account | `request_id`, `expected_harness`, `harness`, `app_account_id` |
| `POST /sessions/{id}/next-app` | Picks the App for after the running answer | `request_id`, `harness?`, `model?`, `endpoint_id?`, `app_account_id?` |
| `POST /sessions/{id}/next-app/with-app-account` | The same, on an added account | `request_id`, `harness`, `app_account_id` |
| `GET /sessions/{id}/limit` | The App limit that stopped the chat, and where it could go on | |
| `POST /sessions/{id}/limit` | Goes on after a limit | `request_id`, `action`: `switch`, `later` or `cancel`, `app?` |

### Apps

| Address | What it does | Send |
| --- | --- | --- |
| `GET /harnesses/{id}/models` | An App's models | |
| `POST /harnesses/check` | Looks again which Apps are installed and signed in | |
| `POST /harnesses/{id}/catalog/refresh` | Reads the models of a plugin's App again | `request_id` |
| `GET /harnesses/{id}/settings` | An App's own settings, with secrets removed | |
| `PUT /harnesses/{id}/settings` | Saves them | The settings as you read them, with your changes |
| `PATCH /harnesses/{id}/preferences` | Turns [suggested messages](/reference/apps#suggested-messages) on or off | `prompt_suggestions` |
| `POST /harnesses/{id}/provider-auth` | Sets or removes an API key an App uses | `action`, `provider?`, `api_key?` |
| `POST /harnesses/updates/check` | Looks for newer versions of installed Apps | |
| `POST /machines/{id}/harnesses/{harness}/update` | Updates an App | `request_id` |
| `GET /app-usage` | How much of each App's plan is used, and when it resets | `?refresh=` |
| `GET /acp/harnesses` | The ACP agents you added | |
| `PUT /acp/harnesses` | Replaces that list | `harnesses` |

### When an App hits a limit

| Address | What it does | Send |
| --- | --- | --- |
| `GET /limits/rules` | What RMA does by itself at a limit | |
| `POST /limits/rules` | Makes or changes a rule: send a request, wait, go on | `request_id`, `harness`, `method`, `url`, `wait_seconds` |
| `POST /limits/rules/test` | Sends a rule's request once | The same |
| `POST /limits/rules/{id}/enabled` | Pauses or resumes a rule | `request_id`, `enabled` |
| `DELETE /limits/rules/{id}` | Deletes a rule | `?request_id=` |
| `PUT /limits/switches/{app}` | Chooses the App to go on in | `request_id`, `to?`: the App's ID. Without it, none |

### Machines

| Address | What it does | Send |
| --- | --- | --- |
| `GET /machines` | Lists machines, each as `machine` and its Apps as `harnesses` | |
| `POST /machines` | Adds one | `request_id`, `name`, `platform`: `windows`, `macos` or `linux` |
| `GET /machines/{id}` | Reads one | |
| `DELETE /machines/{id}` | Removes one | `?request_id=` |

### Projects

| Address | What it does | Send |
| --- | --- | --- |
| `GET /projects` | Lists projects | |
| `POST /projects` | Adds one | `request_id`, `folders`: a list of full paths |
| `DELETE /projects/{id}` | Removes one from RMA's list | `?request_id=` |

### Automations

| Address | What it does | Send |
| --- | --- | --- |
| `GET /automations` | Lists automations | |
| `POST /automations` | Makes one, or changes the one whose `id` you give | See below |
| `POST /automations/{id}/enabled` | Pauses or resumes one | `request_id`, `enabled` |
| `POST /automations/{id}/run` | Runs one now | `request_id` |
| `DELETE /automations/{id}` | Deletes one | `?request_id=` |
| `POST /hooks/{id}` | Starts one from outside. Needs its own key, not yours | Any JSON |

An automation that runs every weekday at 9:00:

```json
{
  "request_id": "morning-report-1",
  "name": "Morning report",
  "trigger": { "kind": "schedule", "cron": "0 9 * * 1-5" },
  "harness": "claude",
  "workspace": "/home/ana/bookshop",
  "machine": "683c7f0d-1620-4a47-80da-cf2f01b9a928",
  "task": "Sum up what changed in Git since yesterday.",
  "pause_on_failures": true
}
```

`machine` is a machine's ID. In the list that `GET /machines` gives, it is `machine.id`, and this computer has `machine.this_machine` set to `true`.

`trigger` is `{"kind": "webhook"}`, or `{"kind": "schedule"}` with exactly one of `time`, `cron`, `every_minutes` and `once_at`. Times are on the clock of the machine it runs on. You can add `model`, `effort`, `permission_mode`, `app_account_id`, `enabled`, `priority` and `quiet_minutes`.

Send a webhook's key as `?key=` in the address. The answer has `fired`, and `chat` or `reason`. See [Start a chat from a webhook](/guides/webhook#read-the-answer).

### Plugins

| Address | What it does | Send |
| --- | --- | --- |
| `GET /plugins` | Lists plugins, as `installed`, `builtin`, `found` and `global_pending` | |
| `POST /plugins/stage` | Reads a plugin for review | `request_id`, `source` |
| `POST /plugins/stage/{id}/install` | Installs what was read, and approves all it asks for | `request_id`, `scope?`, `project?` |
| `POST /plugins/stage/{id}/cancel` | Discards what was read | `request_id` |
| `POST /plugins/{id}/enabled` | Turns a plugin on or off | `request_id`, `enabled` |
| `POST /plugins/{id}/remove` | Removes a plugin | `request_id` |
| `GET /plugins/{id}/settings` | Reads its settings. For a secret, only whether it is set | |
| `POST /plugins/{id}/settings` | Saves settings | `values` |
| `POST /plugins/{id}/request` | Asks a process plugin's program something | `name`, `params?` |
| `GET /plugins/{id}/files/{*path}` | Reads one of its files | |

`source` is `{"kind": "folder", "path"}`, `{"kind": "git", "url"}`, `{"kind": "archive", "location"}` or `{"kind": "marketplace", "marketplace", "plugin"}`. `scope` is `machine` (default), `global`, `project_local` or `project`.

### Marketplaces

| Address | What it does | Send |
| --- | --- | --- |
| `GET /marketplaces` | Lists marketplaces | |
| `GET /marketplaces/catalog` | The plugins of all of them | |
| `POST /marketplaces` | Adds one | `request_id`, `source`: `owner/repo` or an address |
| `POST /marketplaces/{name}/refresh` | Reads one again | `request_id` |
| `POST /marketplaces/{name}/enabled` | Turns one on or off | `request_id`, `enabled` |
| `POST /marketplaces/{name}/remove` | Removes one | `request_id` |

### Skills and MCP servers

| Address | What it does | Send |
| --- | --- | --- |
| `GET /skills` | Lists the skills RMA found | |
| `POST /skills/toggle` | Turns one on or off | `id`, `enabled`, `project?` |
| `GET /mcp-servers` | Lists the MCP servers your agents get | |
| `POST /mcp-servers` | Adds one | `request_id`, `machine`, `name`, `detail`, `command`, `needs_key` |
| `POST /mcp-servers/{id}/enabled` | Turns one on or off | `request_id`, `enabled` |
| `DELETE /mcp-servers/{id}` | Removes one | `?request_id=` |

### Connected apps

Apps that use RMA through [`rma-mcp`](/reference/rma-mcp#allow-it-in-rma).

| Address | What it does | Send |
| --- | --- | --- |
| `GET /mcp-apps` | Lists them as `apps`, and every permission there is as `permissions` | |
| `POST /mcp-apps/ask` | For `rma-mcp`: names an app and reads what it may do. An unknown app is added, and waits for the user | `permissions`, `name?` |
| `PUT /mcp-apps/{id}` | Allows an app some of what it asked for, or refuses it | `state`: `allowed` or `refused`, `granted?`: a list of permissions |
| `DELETE /mcp-apps/{id}` | Forgets an app, so that it has to ask again | |

### Model servers

Models that run on a server of your own.

| Address | What it does | Send |
| --- | --- | --- |
| `GET /connections` | Lists connected servers and ChatGPT plans | |
| `POST /connections/detect` | Looks for servers on this computer | |
| `POST /connections/checks` | Tests an address. May send two short messages to its models | `address`, or `connection_id` for a saved one. `key?`, `auth_kind?`, `model?` |
| `GET /connections/checks/{id}` | How the test is going. Kept for ten minutes | |
| `POST /connections` | Saves the server a test found | `request_id`, `check_id`, `name` |
| `PATCH /connections/{id}` | Changes a connection | `request_id`, and the changes |
| `POST /connections/{id}/key` | Replaces its key | `request_id`, `key` |
| `DELETE /connections/{id}` | Removes it, with its key | `?request_id=` |
| `GET /model-defaults` | The models that listen and speak | |
| `PUT /model-defaults` | Chooses one | `request_id`, `kind`: `speech_to_text` or `text_to_speech`, `choice?`, `plugin?` |
| `GET /model-endpoints` | Lists model servers for Claude Code, Codex and Grok | |
| `POST /model-endpoints` | Adds one | `request_id`, `harness`, `name`, `base_url`, `auth_kind`: `bearer`, `api_key` or `none`, `key?`, `enabled`, `is_default` |
| `POST /model-endpoints/default` | Chooses the one an App uses | `request_id`, `harness`, `id?` |
| `POST /model-endpoints/{id}/enabled` | Turns one on or off | `request_id`, `enabled` |
| `GET /model-endpoints/{id}/models` | Its models | |
| `DELETE /model-endpoints/{id}` | Removes one | |

### Bots

| Address | What it does | Send |
| --- | --- | --- |
| `GET /bots` | Lists bots | `?include=full` |
| `GET /bots/templates` | The bots you can start from | |
| `POST /bots` | Makes a bot | `id`, `harness_id`, `name?`, `model?`, `permission_mode?`, `works_in?` |
| `POST /bots/import` | Makes one from a folder | `source_dir`, `harness_id?`, `dry_run?` |
| `GET /bots/{id}` | Reads a bot | |
| `PATCH /bots/{id}` | Changes the fields you give | The changes |
| `DELETE /bots/{id}` | Deletes a bot | |
| `GET /bots/{id}/soul` | Its instructions | |
| `PUT /bots/{id}/soul` | Replaces them | `content` |
| `GET /bots/{id}/memory` | Its memory | |
| `PUT /bots/{id}/memory` | Replaces it, and keeps the old one | `content` |
| `GET /bots/{id}/memory/history` | Earlier versions of its memory | |
| `POST /bots/{id}/memory/undo` | Goes back to an earlier version | `snapshot_id?` |
| `GET /bots/{id}/acl` | Who may talk to it | |
| `PUT /bots/{id}/acl` | Replaces that list | The list as you read it |
| `POST /bots/{id}/acl/check` | Whether someone may | `connector`, `requester_id` |
| `GET /bots/{id}/connectors` | The services it is reached through, such as Slack or Telegram | |
| `PUT /bots/{id}/connectors` | Replaces them | The list as you read it |
| `POST /bots/{id}/guard/check` | Whether its rules allow an action | `tool`, `command_or_target` |
| `GET /bots/{id}/activity` | What it did | `?limit=` |
| `POST /sessions/route` | Finds the bot a message is for | `prompt` |
| `PATCH /sessions/{id}/bot` | Moves a chat to another bot | `bot_id` |
| `POST /sessions/{id}/members` | Adds a bot to a group chat | `bot_id` |
| `DELETE /sessions/{id}/members/{bot_id}` | Removes a bot from a group chat | |
| `POST /sessions/{id}/carry-on` | Goes on after an approval | |

### Bots at work

| Address | What it does | Send |
| --- | --- | --- |
| `GET /routines` | Lists routines, the work bots repeat | |
| `POST /routines` | Makes one. It can run every 15 minutes at most | `bot_id`, `name`, `instruction`, `cron_5` |
| `PATCH /routines/{id}` | Changes one | The changes |
| `DELETE /routines/{id}` | Deletes one | |
| `GET /event-routines` | What can start a routine besides the clock | |
| `POST /event-routines` | Makes a routine that starts on an event | `bot_id`, `name`, `instruction`, `event` |
| `GET /event-routines/{id}/address` | The web address that starts it. Whoever has it can start it | |
| `POST /event-routines/{id}/address` | Replaces that address | |
| `GET /goals` | Lists bots' goals | |
| `POST /goals` | Gives a bot a goal | `bot_id`, `title`, `instruction` |
| `GET /memories` | Lists what bots remember | |
| `POST /memories` | Adds something to remember | `content` |
| `GET /approvals` | Lists actions of bots that wait for you | |
| `POST /approvals` | Asks for approval of an action | `session_id`, `bot_id`, `tool_name`, `summary` |
| `GET /boundaries` | The rules for what bots may never do | |
| `PUT /boundaries` | Replaces them | The rules as you read them |
| `POST /what-if/check` | What the rules would say to an action | `session_id`, `bot_id`, `actor_id`, `action`, `tool_name`, `command_or_target` |
| `GET /audit-events` | The record of what bots did and what was allowed | |
| `GET /artifacts` | Lists the documents and pages bots made | |
| `POST /artifacts` | Makes one | `kind`, and its content |

### Guests

| Address | What it does | Send |
| --- | --- | --- |
| `GET /pairing/phones` | Lists guests | |
| `POST /pairing/code` | Makes an invitation to watch | |
| `POST /pairing/workspace-code` | Makes an invitation to work with you. **The guest can act on this computer** | |
| `POST /pairing/cancel` | Cancels an open invitation | |
| `POST /pairing/phones/{id}/revoke` | Removes a guest | |

### Machine MCP

The first eight are for the RMA window on this computer. The last three answer only RMA's own gateway, so you can't call them.

| Address | What it does | Send |
| --- | --- | --- |
| `GET /machine-mcp` | Whether it is on, its link, connected agents and what they did | `?activity_limit=` |
| `POST /machine-mcp/turn-on` | Turns it on. **Agents with the link can act on this computer** | `allow_cloud_features?` |
| `POST /machine-mcp/turn-off` | Turns it off, and stops what runs | |
| `POST /machine-mcp/new-link` | Replaces the link | |
| `PUT /machine-mcp/settings` | What agents may do, and where commands start | `access?`, `start_in?` |
| `POST /machine-mcp/stop-all` | Stops every running command | |
| `POST /machine-mcp/tasks/{id}/stop` | Stops one | |
| `POST /machine-mcp/agents/disconnect` | Disconnects an agent | `client_id` |
| `GET /machine-mcp/activity/{id}` | What one call did | |
| `POST /machine-mcp/activity/{id}/undo` | Undoes an edit, if the file hasn't changed since | |
| `POST /machine-mcp/describe` | For RMA's gateway | |
| `POST /machine-mcp/call` | For RMA's gateway | |
| `POST /machine-mcp/cancel` | For RMA's gateway | |

### Chats you had outside RMA

Chats your Apps keep on this computer, started in a terminal or another program.

| Address | What it does | Send |
| --- | --- | --- |
| `GET /native-chats` | Lists them | `?q=`, `?app=`, `?archived=`, `?cursor=` |
| `GET /native-chats/search` | Finds messages in them | `?q=`, `?limit=` |
| `GET /native-chats/stream` | Tells you when the list changes | |
| `PUT /native-chats/sources` | Turns places to look in on or off | `ids`, `enabled` |
| `GET /native-chats/{id}/history` | Reads one | `?before=`, `?after=`, `?from=` |
| `GET /native-chats/{id}/pictures/{offset}/{number}` | A picture in it | |
| `GET /native-chats/{id}/settings` | The settings it last ran with | |
| `GET /native-chats/{id}/state` | Whether another program has it open | |
| `POST /native-chats/{id}/continue` | Goes on with it in RMA | `copy?`, `model?`, `effort?`, `permission_mode?` |
| `POST /assistant-imports` | Imports an exported history from ChatGPT, Claude or Grok | The exported JSON or ZIP |

### Small things for the window

| Address | What it does | Send |
| --- | --- | --- |
| `GET /link-preview` | A web page's title and description | `?url=` |
| `GET /link-picture` | A web page's picture | `?url=` |
| `GET /model-defaults/moves` | Voice servers saved in an older place | |
| `POST /model-defaults/moves` | Moves one | `request_id`, `plugin` |
| `GET /recap/history` | Your weekly counts | |
| `DELETE /recap/history` | Clears them | |
| `PUT /recap/prefs` | Changes what the weekly recap shows | The changes |
| `POST /recap/shown` | Marks a week as seen | `week` |

## If it doesn't work

- **There is no `mcp-port` file, or nothing answers:** RMA isn't open. On a computer without a screen, run `rma-cli daemon start`.
- **401:** read the `token` file again.
- **422:** the answer names the field that is missing. If it is `request_id`, see [Changes and request IDs](#changes-and-request-ids).
