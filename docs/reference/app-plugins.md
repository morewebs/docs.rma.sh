---
title: App plugins
description: How a plugin adds a coding agent to RMA as an App. The harness block, the driver's commands, and every message between RMA and the driver.
---

# App plugins

An App plugin lets RMA run a coding agent it doesn't know. The plugin carries a **driver**: a program that starts the agent's own command and tells RMA what it does.

If the agent speaks ACP, the Agent Client Protocol, you don't need a plugin. [Add it in Settings](/reference/apps#add-another-agent).

In the files and messages, an App is called a `harness`.

**Warning:** a driver runs outside any sandbox, with your account's permissions and your whole environment.

## Start from an example

The [SDK repository](https://github.com/morewebs/rma-sdk) has a complete small driver in Rust, `examples/05-harness-minimal`, and can try a driver without RMA:

```sh
git clone https://github.com/morewebs/rma-sdk
node rma-sdk/cli/rma-sdk.mjs smoke-harness ./my-agent
```

## The manifest

```json
{
  "api": 1,
  "name": "my-agent",
  "version": "0.1.0",
  "description": "Runs My Agent in RMA.",
  "runtime": "process",
  "powers": ["run_programs"],
  "harness": {
    "api": 1,
    "id": "my-agent",
    "name": "My Agent",
    "driver": {
      "windows": "bin/windows/my-agent-driver.exe",
      "macos": "bin/macos/my-agent-driver",
      "linux": "bin/linux/my-agent-driver"
    },
    "icon": "icon.svg",
    "permission_modes": [
      { "w": "ask", "l": "Ask first" },
      { "w": "auto", "l": "Run without asking" }
    ],
    "default_permission": "ask"
  }
}
```

The fields outside `harness` are under [Plugin manifest and powers](/reference/plugin-manifest). A plugin with an App can't be installed for one project only.

| Field of `harness` | Meaning |
| --- | --- |
| `api` | Required. `1` |
| `id` | Required. Lowercase letters, digits and dashes, 64 characters at most. It can't be the ID of a built-in App |
| `name` | Required. The name people see |
| `driver` | Required. The program for `windows`, `macos` and `linux`, or `default` for the rest. Paths inside the folder |
| `args` | Arguments for the driver |
| `icon` | An SVG or PNG of 128 KiB at most |
| `models` | A list of models: `model`, and if you like `display_name`, `reasoning_efforts`, `is_default`, `detail` and `note` |
| `default_model` | The model shown before the first turn |
| `models_file` | A file in the folder that the driver [writes the models into](#catalog) |
| `settings` | `"live"` if the model can change in a running chat |
| `permission_modes` | The agent's own words, `w`, with a label, `l` |
| `default_permission` | One of those words |
| `fast` | `true` if the agent has a fast mode |
| `mcp` | `true` if the driver passes MCP servers to the agent |
| `commands` | `true` if the driver [lists commands](#commands) |
| `attachments` | `true` if the driver takes pictures |
| `one_prompt_at_a_time` | `false` if the driver takes a second message during a turn. Default: `true` |
| `steers_mid_turn` | `true` if that message goes into the running turn. Then `one_prompt_at_a_time` can't be `true` |
| `prompt_suggestions` | `true` if the driver can [suggest the next message](#suggested-messages). Users can turn it off on the App's page |
| `prompt_on_command_line` | `true` if the agent gets the message on its command line. RMA then keeps messages shorter |
| `accounts` | [How the App can have several accounts](#accounts) |

RMA shows only what the driver supports: without `models` there is no model menu, and without `permission_modes` no permission menu.

With `mcp`, the driver gets the user's MCP servers. It gets RMA's own tools only if the plugin also has the power `agent_tools`, and the tools that read other chats with `read_chats` too.

## The driver's commands

RMA runs the driver with one of these, reads what it prints, and expects it to exit.

### --probe

Runs when RMA starts and when a plugin changes. Print one line within 5 seconds, without starting a chat:

```json
{"available": true, "version": "1.2.3", "signed_in": true, "reason": null}
```

| Field | Meaning |
| --- | --- |
| `available` | `false` hides the App and shows `reason` in the list of plugins |
| `version` | The agent's version |
| `signed_in` | `true`, `false`, or `null` if you can't tell |
| `reason` | One sentence for the user, or `null` |

### --catalog

Only with `models_file`. Ask the agent for its models within 60 seconds, write them into the file, and print the same JSON:

```json
{"captured_at": 1798000000000, "default": "my-agent-large", "models": [{"model": "my-agent-large", "display_name": "Large"}]}
```

`captured_at` is in milliseconds.

### --commands

Only with `commands`. The next argument is the chat's folder. Print what the `/` and `@` menus should list, within 20 seconds:

```json
{"commands": [{"name": "review", "description": "Review the diff", "argument_hint": "<path>", "aliases": ["r"]}], "agents": [{"name": "planner", "description": "Plans before it edits"}]}
```

If you can't, print `{"reason": "…"}` with a sentence.

## A chat

RMA starts one driver for each chat. They exchange JSON over standard input and output, one message per line. Every message has a `type`. Write nothing else to standard output. Standard error is shown in the chat.

A short chat, from both sides:

```text
RMA     {"type":"spawn","cwd":"/home/ana/bookshop","model":null,"permission_mode":"ask","effort":null,"resume":null,"fast":false,"mcp_servers":[],"allowed_tools":[],"prompt_suggestions":false}
driver  {"type":"initialized","session_ref":"a1b2","model":"my-agent-large","permission_mode":"ask"}
RMA     {"type":"prompt","text":"What does cart.js do?"}
driver  {"type":"text_delta","text":"It adds up "}
driver  {"type":"text_delta","text":"the prices."}
driver  {"type":"text","text":"It adds up the prices."}
driver  {"type":"turn_completed","subtype":"success","coarse":"completed","is_error":false}
```

### Messages from RMA

| `type` | Fields | What to do |
| --- | --- | --- |
| `spawn` | `cwd`, `model`, `permission_mode`, `effort`, `resume`, `fast`, `mcp_servers`, `allowed_tools`, `prompt_suggestions` | Start the agent in the folder `cwd`, and answer `initialized`. `resume` is the `session_ref` of an earlier run |
| `prompt` | `text`, `images` | Send the message to the agent. `images` is there only with `attachments`: `{"mime", "data"}` in base64 |
| `interrupt` | | End the turn, within 5 seconds |
| `answer` | `harness_ref`, `choice` | The user answered a request |
| `settings` | `model`, `effort`, `fast` | Change them, or send `settings_refused` |
| `shutdown` | | End the agent and exit. RMA stops the driver after 3 seconds |

### Messages from the driver

| `type` | Fields | Meaning |
| --- | --- | --- |
| `initialized` | `session_ref`, `model`, `permission_mode` | The agent runs. `session_ref` is its own ID for the conversation, or an empty string |
| `text_delta` | `text` | More of the answer |
| `text` | `text` | The whole message, after its parts. RMA keeps this one, so always send it |
| `reasoning_delta`, `reasoning` | `text` | The agent's thinking, in parts or whole |
| `thinking_tokens` | `tokens` | How much it thought, once a turn, before `turn_completed` |
| `tool_started` | `tool_use_id`, `name`, `input` | It uses a tool |
| `tool_result` | `tool_use_id`, `name`, `text`, `is_error`, `images` | The tool answered |
| `approval_requested` | See below | It needs an answer from the user |
| `decision_closed` | `harness_ref` | A request no longer needs an answer |
| `turn_completed` | `subtype`, `coarse`, `is_error`, `error_message` | The turn is over. `coarse` is `completed`, `interrupted` or `failed`. `subtype` is the agent's own word |
| `prompt_suggested` | `text` | A [suggestion](#suggested-messages) for the next message |
| `model_reported` | `model` | The model in use, after a start or a change |
| `settings_refused` | `message` | Why a change didn't happen, in one sentence |
| `commands_listed` | `names` | The agent's commands. RMA asks `--commands` again if one is new |
| `context_used` | `used`, `window` | How full the context is |
| `turn_cost` | `cost_usd` | What the turn cost |
| `compacted` | | The agent shortened its conversation |
| `stderr` | `line` | A line for the chat |
| `closed` | | The agent is gone |

Every turn has to end with one `turn_completed`. After an `interrupt` you may write it yourself, with `coarse` as `interrupted`. Never report a success the agent didn't.

### Suggested messages

If `prompt_suggestions` in `spawn` is `true`, the driver may send one `prompt_suggested` after each `turn_completed`. RMA shows the text in the empty message box and never sends it by itself. It drops a suggestion that comes after the next turn has started.

### Requests to the user

```json
{"type": "approval_requested", "harness_ref": "ask-1", "kind": "approval", "tool_name": "shell", "summary": "npm test", "request": {"command": "npm test"},
 "options": [{"id": "once", "label": "Allow once"}, {"id": "always", "label": "Allow in this chat"}, {"id": "no", "label": "Reject"}],
 "session_grant": ["always"], "interrupts_turn": []}
```

| Field | Meaning |
| --- | --- |
| `harness_ref` | Your ID for the request. It comes back in `answer` |
| `kind` | `approval` or `question` |
| `options` | What the user can choose. The chosen `id` comes back as `choice` |
| `session_grant` | The options that allow the tool for the rest of the chat |
| `interrupts_turn` | The options that end the turn |

## Accounts

With `accounts` in the `harness` block, people can add several accounts for the App.

```json
{
  "home_env": "MY_AGENT_HOME",
  "remove_env": ["MY_AGENT_API_KEY"],
  "login": ["--login"],
  "status": ["--status"],
  "logout": ["--logout"],
  "sign_in": "page"
}
```

| Field | Meaning |
| --- | --- |
| `home_env` | The variable in which RMA gives the driver the account's folder. Keep the sign-in and the agent's data there |
| `remove_env` | Variables RMA removes for such an account, for example an API key |
| `login` | Arguments that sign in. Print the address of the sign-in page and no secrets, and exit 0 when it worked |
| `status` | Arguments that print `{"signed_in": true, "identity": "user-1"}`, within 20 seconds. `identity` always has to be the same for the same account |
| `logout` | Arguments that remove the sign-in and keep the chats, within 50 seconds |
| `sign_in` | `"page"`, or `"paste"` if `login` reads a code from its input |
| `identity` | `false` if `status` can't tell whose account it is |

`home_env` and `remove_env` can't name variables of RMA or the system, such as `PATH` or `HOME`. Without `home_env` in its environment, the driver uses the agent's normal sign-in.

An agent that keeps one sign-in for the whole computer can't have accounts.

## If it doesn't work

- **The App doesn't appear:** run the driver with `--probe` in a terminal. It has to print one line of JSON and exit.
- **A chat doesn't start:** look for output that isn't JSON on standard output.
- **Windows can't update the plugin:** stop the chats that use the App first.
