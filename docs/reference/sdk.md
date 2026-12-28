---
title: JavaScript SDK
description: Every function of @morewebs/rma-sdk, the JavaScript and TypeScript client for RMA. Start chats, stream answers, answer approvals and manage RMA from Node.js.
---

# JavaScript SDK

`@morewebs/rma-sdk` controls RMA from JavaScript or TypeScript: start a chat, follow its answer as it is written, answer what the agent asks. It has no dependencies, and carries its own types.

This page describes version 0.2.0. It needs Node.js 18 or later, and RMA open on the same computer.

To write a plugin, you don't need this package. See [Build your first plugin](/start/first-plugin).

## Install

```sh
npm install @morewebs/rma-sdk
```

## Example

Save this as `ask.mjs` and run `node ask.mjs` in a project folder. It starts a chat with Claude Code and prints the answer as it arrives:

```js
import { RmaClient } from '@morewebs/rma-sdk'

const client = await RmaClient.connect()
const chat = await client.chats.create({ app: 'claude', workspace: process.cwd() })
await client.chats.send(chat.id, 'In one short paragraph, what does this project do?')

for await (const { data } of client.chats.stream(chat.id, { after: 0 })) {
  if (data.type === 'message.delta') process.stdout.write(data.text)
  if (data.type === 'turn.completed') break
}
```

The chat stays in RMA. For another App, use [its ID](/reference/apps) in place of `claude`.

If the agent needs permission, this program waits until someone answers in RMA. To answer from code, see [`chats.decisions`](#chats).

## Connect

### RmaClient

| Call | What it does |
| --- | --- |
| `RmaClient.connect(options?)` | Finds RMA on this computer and answers a client. Node.js only |
| `new RmaClient({ baseUrl, token?, fetch? })` | A client for an address you know |

`connect` takes the options of `discoverDaemon`, and `fetch` to use a `fetch` of your own. The token opens everything in RMA, so keep it out of web pages and logs.

### discoverDaemon

`discoverDaemon(options?)` finds the address and the access key without making a client. It answers `{ baseUrl, token, dataDir }`.

| Option | Without it |
| --- | --- |
| `baseUrl` | `RMA_API_URL` from the environment, then the `mcp-port` file in the data folder |
| `token` | `RMA_TOKEN` from the environment, then the `token` file in the data folder |
| `dataDir` | `OPENREMOTE_DATA_DIR` from the environment, then `~/.openremote` |
| `env` | `process.env` |

Version 0.2.0 doesn't read `RMA_DATA_DIR`. Pass `dataDir` instead.

### RmaError

A call that RMA refuses throws an `RmaError`:

| Field | Meaning |
| --- | --- |
| `message` | Why, in words |
| `status` | The HTTP status, such as 404 or 409 |
| `code` | A fixed word for the reason, or `null` |
| `method`, `path` | The request |
| `body` | The whole answer |

`OpenRemoteClient` and `OpenRemoteError` are other names for `RmaClient` and `RmaError`.

## Calls that need more in version 0.2.0

RMA wants an ID with every change, so that a repeated request runs once. Version 0.2.0 leaves it out in some calls.

**Add `request_id` yourself** to the object you pass to `plugins.stage`, `plugins.installStaged`, `marketplaces.add`, `mcpServers.add`, `automations.create`, `projects.create`, `modelEndpoints.create`, `modelEndpoints.setDefault` and `machines.create`:

```js
import { randomUUID } from 'node:crypto'
import { RmaClient } from '@morewebs/rma-sdk'

const client = await RmaClient.connect()
await client.projects.create({ request_id: randomUUID(), folders: ['/home/ana/bookshop'] })
```

**These calls always fail** in version 0.2.0, and are marked "Fails" below. Use [`client.request`](#other-calls) with the matching [HTTP address](/reference/http-api) instead:

```js
import { randomUUID } from 'node:crypto'
import { RmaClient } from '@morewebs/rma-sdk'

const client = await RmaClient.connect()
await client.request('POST', '/marketplaces/acme-tools/refresh', {
  body: { request_id: randomUUID() },
})
```

Every other call makes the ID itself. To choose it, pass `{ requestId }` as the last argument where the table shows `options`.

## chats

| Call | What it does |
| --- | --- |
| `chats.list()` | Lists chats |
| `chats.create({ app, workspace?, model?, effort?, permissionMode?, botId?, fast?, requestId? })` | Starts a chat and answers it. `workspace` is a full path |
| `chats.get(id)` | Reads one chat |
| `chats.send(id, text, options?)` | Sends a message. `options.mentionedChats` lists chats the message refers to |
| `chats.queue(id, text, options?)` | Keeps a message for after the running turn |
| `chats.steer(id, text, options?)` | Puts a message into the running turn |
| `chats.stream(id, { after?, signal? })` | Follows a chat's [events](#events) |
| `chats.decisions(id)` | Lists the requests and questions that wait for you |
| `chats.answerDecision(decisionId, choice, options?)` | Answers one. `choice` is the ID of one of its options |
| `chats.interrupt(id, options?)` | Ends the running turn and keeps the chat |
| `chats.stop(id, options?)` | Stops the chat |
| `chats.resume(id, options?)` | Starts a stopped chat again. A running chat answers 409 |
| `chats.wake(id)` | Starts a stopped chat's App before the next message, so that the answer comes sooner |
| `chats.recovery(id)` | Says whether a stopped chat can go on, or needs a fresh copy |
| `chats.setSettings(id, { model?, effort?, fast?, permission_mode? }, options?)` | Changes the chat's settings |
| `chats.rename(id, title, options?)` | Renames it |
| `chats.fork(id, { beforeMessageId, exclusive? })` | Copies the chat up to a message. Without that message by default; `exclusive: false` includes it |
| `chats.snapshots(id)` | Lists the states of the files RMA kept, one for each turn: `{ session_id, snapshots }` |
| `chats.revert(id, turnId, { mode?, force? })` | Puts the files back to before a turn. `mode` is `files_only` (default) or `files_and_rewind`. `force` also overwrites files changed since |
| `chats.delete(id)` | Deletes the chat, and stops it first |

`send`, `queue`, `steer`, `interrupt` and `rename` answer a [receipt](#receipts). `create`, `get`, `stop`, `resume`, `setSettings` and `fork` answer the chat.

A chat has an `id`, a `status` (`starting`, `working`, `waiting`, `idle`, `stopped` or `failed`), its App as `harness`, and `title`, `workspace`, `model`, `effort` and `permission_mode`.

## Events

`chats.stream` answers one object for each event: `{ id, event, rawData, data }`. `data.type` says what happened, and `id` is the event's number in the chat.

| `data.type` | Meaning |
| --- | --- |
| `turn.started` | The agent began to work |
| `message.delta` | More of the answer, in `data.text` |
| `message.added` | A whole message |
| `reasoning.delta` | More of the agent's thinking, in `data.text` |
| `tool.started`, `tool.result` | The agent uses a tool |
| `decision.requested` | The agent waits for an answer |
| `turn.completed` | The turn is over. `data.outcome` says how |
| `session.status_changed` | The chat's status changed |

There are more types. Skip the ones you don't know. In TypeScript, give the type of `data` yourself: `client.chats.stream<MyEvent>(…)`.

`after: 0` starts at the beginning of the chat. To go on after a break, pass the `id` of the last event you got, as a number.

The stream stays open when a turn ends. Leave the loop with `break`, or pass a `signal` and abort it. A single event larger than 1 MiB is dropped.

### parseSseStream

`parseSseStream(stream, { signal? })` reads the same kind of stream from a `fetch` of your own, for example `response.body` of [`/chat-events`](/reference/http-api#chats).

## Apps

| Call | What it does |
| --- | --- |
| `capabilities()` | Reads the version and the Apps RMA found, with sign-in state, as `harnesses` |
| `harnesses.models(id)` | Lists an App's models |
| `harnesses.refreshCatalog(id)` | Reads the models of a plugin's App again. Fails: use `POST /harnesses/{id}/catalog/refresh` |
| `acp.list()` | Lists the ACP agents you added |
| `acp.save(harnesses)` | Replaces that list |

## plugins

| Call | What it does |
| --- | --- |
| `plugins.list()` | Answers `{ builtin, installed, found, global_pending }`, not a list |
| `plugins.stage({ request_id, source })` | Reads a plugin for review. The answer has `result.stage_id` and what the plugin asks for |
| `plugins.installStaged(stageId, { request_id, scope?, project? })` | Installs what was read. **This approves everything the plugin asks for.** `scope` is `machine` (default), `global`, `project_local` or `project` |
| `plugins.cancelStaged(stageId)` | Discards what was read. Fails: use `POST /plugins/stage/{id}/cancel` |
| `plugins.setEnabled(id, enabled, options?)` | Turns a plugin on or off |
| `plugins.remove(id, options?)` | Removes it |
| `plugins.getSettings(id)` | Reads its settings. For a secret, only whether it is set |
| `plugins.saveSettings(id, { values })` | Saves settings. `null` clears one |
| `plugins.request(id, name, params?)` | Asks a process plugin's program something |
| `plugins.readFile(id, path)` | Reads one of its files as text |

`source` is one of `{ kind: 'folder', path }`, `{ kind: 'git', url }`, `{ kind: 'archive', location }` and `{ kind: 'marketplace', marketplace, plugin }`.

## marketplaces

| Call | What it does |
| --- | --- |
| `marketplaces.list()` | Lists marketplaces |
| `marketplaces.catalog()` | Lists the plugins of all of them |
| `marketplaces.add({ request_id, source })` | Adds one. `source` is `owner/repo` or an address |
| `marketplaces.refresh(name)` | Reads one again. Fails: use `POST /marketplaces/{name}/refresh` |
| `marketplaces.setEnabled(name, enabled)` | Turns one on or off. Fails: use `POST /marketplaces/{name}/enabled` |
| `marketplaces.remove(name)` | Removes one. Fails: use `POST /marketplaces/{name}/remove` |

## mcpServers

| Call | What it does |
| --- | --- |
| `mcpServers.list()` | Lists the MCP servers your agents get |
| `mcpServers.add({ request_id, machine, name, detail, command, needs_key })` | Adds one |
| `mcpServers.remove(id)` | Removes one. Fails: use `DELETE /mcp-servers/{id}` |
| `mcpServers.setEnabled(id, enabled)` | Turns one on or off. Fails: use `POST /mcp-servers/{id}/enabled` |
| `mcpServers.setKey(id, key, value)` | Fails. RMA doesn't store keys for MCP servers |

## automations

| Call | What it does |
| --- | --- |
| `automations.list()` | Lists automations |
| `automations.create(rule)` | Makes one, or changes the one whose `id` you give. The fields are under [Automations](/reference/http-api#automations) |
| `automations.setEnabled(id, enabled, options?)` | Pauses or resumes one |
| `automations.run(id, options?)` | Runs one now |
| `automations.triggerWebhook(hookId, key, payload?)` | Starts one that waits for a webhook, with its key |
| `automations.remove(id)` | Removes one. Fails: use `DELETE /automations/{id}` |

## projects

| Call | What it does |
| --- | --- |
| `projects.list()` | Lists projects |
| `projects.create({ request_id, folders })` | Adds one |
| `projects.remove(id)` | Removes one from RMA's list. Fails: use `DELETE /projects/{id}` |

## skills

| Call | What it does |
| --- | --- |
| `skills.list()` | Answers `{ project, skills }` |
| `skills.toggle(name, enabled)` | Turns a skill on or off. Fails: use `POST /skills/toggle`, with the skill's `id` |

## modelEndpoints

These are model servers of your own.

| Call | What it does |
| --- | --- |
| `modelEndpoints.list()` | Lists them |
| `modelEndpoints.create(endpoint)` | Adds one. The fields are under [Model servers](/reference/http-api#model-servers) |
| `modelEndpoints.setDefault({ request_id, harness, id })` | Chooses the one an App uses |
| `modelEndpoints.models(id)` | Lists its models |
| `modelEndpoints.setEnabled(id, enabled)` | Turns one on or off. Fails: use `POST /model-endpoints/{id}/enabled` |
| `modelEndpoints.remove(id)` | Removes one |

## machines

| Call | What it does |
| --- | --- |
| `machines.list()` | Lists machines, each as `{ machine, harnesses }`. The ID is `machine.id` |
| `machines.get(id)` | Reads one |
| `machines.create({ request_id, name, platform })` | Adds one. `platform` is `windows`, `macos` or `linux` |
| `machines.remove(id)` | Removes one. Fails: use `DELETE /machines/{id}` |

## bots

| Call | What it does |
| --- | --- |
| `bots.list({ include? })` | Answers `{ bots }`. `include: 'full'` gives every setting |
| `bots.templates()` | Answers `{ templates }`, the bots you can start from |
| `bots.get(id)` | Reads one bot |
| `bots.create(bot)` | Makes one. `id` and `harness_id` are required |
| `bots.update(id, patch)` | Changes the fields you give |
| `bots.remove(id)` | Deletes it |
| `bots.import({ source_dir, harness_id, dry_run })` | Makes a bot from a folder. `dry_run: true` only shows what it found |
| `bots.getSoul(id)`, `bots.setSoul(id, content)` | Read or replace its instructions |
| `bots.getMemory(id)`, `bots.setMemory(id, content)` | Read or replace its memory |
| `bots.memoryHistory(id)` | Lists earlier versions of its memory |
| `bots.undoMemory(id, snapshotId?)` | Goes back to an earlier version, the last one by default |
| `bots.getAcl(id)`, `bots.setAcl(id, acl)` | Read or replace who may talk to it |
| `bots.checkAcl(id, request)` | Says whether someone may, without doing anything |
| `bots.getConnectors(id)`, `bots.setConnectors(id, connectors)` | Read or replace the services it is reached through, such as Slack |
| `bots.checkGuard(id, request)` | Says whether its rules allow an action |
| `bots.activity(id, { limit? })` | Lists what it did |

## pairing

| Call | What it does |
| --- | --- |
| `pairing.phones()` | Lists the guests who joined with a link |
| `pairing.mintCode()` | Makes an invitation to watch |
| `pairing.mintWorkspaceCode()` | Makes an invitation to work with you. **The guest can act on this computer** |
| `pairing.cancel()` | Cancels an open invitation |
| `pairing.revoke(phoneId)` | Removes a guest |

What a guest can do is under [What others can see and do](/learn/what-others-can-see).

## Receipts

A receipt says what became of a change: `{ request_id, session_id, status, result, error }`. `status` is `accepted`, `completed`, `failed` or `unknown`.

| Call | What it does |
| --- | --- |
| `receipts.get(requestId)` | Reads the receipt of an earlier change. RMA keeps them for 24 hours |

## Other calls

| Call | What it does |
| --- | --- |
| `health()` | Answers `{ ok: true }` when RMA runs. Needs no access key |
| `openapi()` | Reads the description of the HTTP API |
| `request(method, path, { body?, headers?, signal?, auth? })` | Calls any [HTTP address](/reference/http-api) |

## If it doesn't work

- **`Could not find running RMA daemon port file`:** open RMA and run the program again.
- **An error with status 401:** the access key is wrong. If you set `RMA_TOKEN`, remove it.
- **An error with status 422 that names `request_id`:** see [Calls that need more](#calls-that-need-more-in-version-0-2-0).
- **The program doesn't end:** it still follows a chat. Leave the loop on `turn.completed`.
