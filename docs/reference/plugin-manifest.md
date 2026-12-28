---
title: Plugin manifest and powers
description: Every field of openremote.json, the file that says what an RMA plugin adds, how it runs and what it may do. With limits, settings, updates and marketplaces.
---

# Plugin manifest and powers

A plugin is a folder. The file `openremote.json` in it says what the plugin adds to RMA and what it asks for. What these words mean is under [Plugins](/learn/plugins).

RMA reads the file when someone installs the plugin. A mistake, or a contribution RMA doesn't know, stops the install with a message that names it. After that, RMA goes by what the user approved. Editing the installed file changes nothing.

## Example

```json
{
  "api": 1,
  "name": "text-tools",
  "version": "1.2.0",
  "description": "Count words and make web addresses from titles.",
  "runtime": "wasm",
  "entry": "tools.wasm",
  "contributes": {
    "tools": [
      {
        "name": "word_count",
        "description": "Count the words in a piece of text.",
        "input_schema": {
          "type": "object",
          "properties": { "text": { "type": "string" } },
          "required": ["text"]
        },
        "read_only": true
      }
    ]
  }
}
```

## Fields

| Field | Meaning |
| --- | --- |
| `api` | Required. `1` |
| `name` | Required, here or in `.claude-plugin/plugin.json`. Lowercase letters, digits and dashes, 64 characters at most. It can't be the ID of a built-in App |
| `version` | The plugin's version. Updates compare it |
| `description` | One line, shown before the install |
| `runtime` | Required. `js`, `wasm`, `process` or `content` |
| `entry` | [What it runs](#entry) |
| `powers` | [What it may do](#powers) |
| `contributes` | [What it adds](#what-a-plugin-adds) |
| `harness` | [An App it adds](/reference/app-plugins) |
| `min_version` | The oldest RMA it works in, such as `"0.6.22"` |
| `requires` | [What RMA has to know](#requires) |

## Runtimes

Each runtime can add different things:

| | `js` | `wasm` | `process` | `content` |
| --- | --- | --- | --- | --- |
| Buttons and pages | Yes | No | Yes | No |
| Agent tools | No | Yes | Yes | No |
| Hooks | No | No | Yes | No |
| An App | No | No | Yes | No |
| Settings | Yes | Yes | Yes | No |
| Sandboxed | Yes | Yes | No | No |

The pages for each: [JavaScript](/reference/javascript-plugins), [WebAssembly](/reference/webassembly-plugins), [process](/reference/process-plugins), [content](#content-plugins).

## entry

| Runtime | `entry` |
| --- | --- |
| `js` | Its page: a `.js`, `.mjs` or `.html` file |
| `wasm` | Its module: a `.wasm` file |
| `process` | Its program. Not needed if the plugin only adds an App |
| `content` | None |

Every path is relative and stays inside the plugin's folder.

A program can have arguments, and a different file for each system:

```json
{
  "api": 1,
  "name": "ticket-tools",
  "version": "0.1.0",
  "runtime": "process",
  "entry": {
    "command": "bin/ticket-tools",
    "args": ["--root", "${OPENREMOTE_PLUGIN_ROOT}"],
    "windows": { "command": "bin/ticket-tools.exe", "args": [] }
  },
  "contributes": {
    "tools": [
      {
        "name": "find_ticket",
        "description": "Find a ticket by its number.",
        "input_schema": { "type": "object", "properties": { "number": { "type": "integer" } } }
      }
    ]
  }
}
```

`windows`, `macos` and `linux` replace the command on that system. `${OPENREMOTE_PLUGIN_ROOT}` stands for the plugin's folder.

A program from the computer's `PATH`, such as `node` or `python3`, is refused. Put a compiled program in the folder, or a small file there that starts yours.

## Powers

| Power | What it allows |
| --- | --- |
| `run_programs` | Runs programs on the computer |
| `read_chats` | Reads chats |
| `agent_tools` | Gives agents tools, and starts, steers and stops chats |
| `network` | Reaches the public internet |
| `microphone` | Uses the microphone, from a page or button of the plugin |
| `speech_to_text` | Turns speech into text with the user's voice model. For `js` and `process` |
| `text_to_speech` | Reads text aloud with the user's voice model. For `js` and `process` |

Some powers come with what a plugin is, and the user sees them even if you don't list them:

- A `process` plugin and a plugin with an App have `run_programs`.
- A plugin with agent tools has `agent_tools`.
- A plugin with hooks has `read_chats`.
- A `content` plugin with hooks or MCP servers has `run_programs`.

RMA can't hold a program to its powers outside of RMA. List what yours really does.

## What a plugin adds

`contributes` takes `tools`, `hooks`, `composer_inputs`, `views` and `settings`.

### tools

Tools an agent can call. For `wasm` and `process`.

| Field | Meaning |
| --- | --- |
| `name` | Lowercase letters, digits and underscores, a letter first, 48 characters at most |
| `description` | Tells the agent when to use it. 1,024 characters at most |
| `input_schema` | The JSON Schema of the arguments, with `"type": "object"`. 4,096 bytes at most |
| `read_only` | `true` if the tool changes nothing. Grok and Pi then run it without asking |
| `timeout_secs` | 1 to 600. Default: 120 |

A plugin can have 16 tools. The full name an agent sees is `mcp__openremote__<plugin>__<tool>`, and can't be longer than 64 characters.

An answer longer than 32,000 characters goes into a file, and the agent gets the beginning and the path. Two installed plugins with the same name can't both give tools to the same chats.

### hooks

Moments in a chat your program is told about. For `process` only. A list of these words:

| Hook | What the plugin can do |
| --- | --- |
| `turn_start` | Read a message before the App gets it, and add context |
| `turn_end` | Read the message and the reply after the turn |
| `session_start` | Add context when a conversation begins, is cleared or is compacted |
| `tool_start` | See a tool call before it runs, and stop it |
| `tool_end` | Read what a tool answered, and replace it or add to it for the agent |

[Process plugins](/reference/process-plugins#hooks) has the messages, limits and which Apps support them.

### composer_inputs

Buttons beside the message field. For `js` and `process`.

| Field | Meaning |
| --- | --- |
| `id` | Lowercase letters, digits and dashes, 32 characters at most |
| `label` | 40 characters at most |
| `icon` | One of [the icons](/reference/javascript-plugins#icons) |
| `entry` | The page that answers the button. A `js` plugin can leave it out and use its own `entry` |

### views

Pages of the plugin. For `js` and `process`.

| Field | Meaning |
| --- | --- |
| `id` | Lowercase letters, digits and dashes, 32 characters at most |
| `title` | 48 characters at most |
| `icon` | One of [the icons](/reference/javascript-plugins#icons) |
| `place` | `sidebar`. RMA also accepts `machines` and `settings`, but doesn't show pages there |
| `entry` | The page |

### settings

Values the user fills in, under **Settings > Plugins**.

```json
{
  "api": 1,
  "name": "ticket-view",
  "version": "0.1.0",
  "runtime": "js",
  "entry": "main.js",
  "powers": ["network"],
  "contributes": {
    "views": [{ "id": "tickets", "title": "Tickets", "place": "sidebar", "icon": "notebook", "entry": "view.html" }],
    "settings": [
      { "key": "address", "type": "string", "label": "Address", "help": "Where your tickets are.", "default": "https://tickets.example.com" },
      { "key": "token", "type": "secret", "label": "Token", "sendTo": "address" },
      { "key": "count", "type": "number", "label": "How many to show", "default": 20, "min": 1, "max": 100 },
      { "key": "order", "type": "enum", "label": "Order", "options": ["newest", "oldest"], "default": "newest" },
      { "key": "closed", "type": "boolean", "label": "Show closed tickets", "default": false }
    ]
  }
}
```

| Field | Meaning |
| --- | --- |
| `key` | Lowercase letters, digits and underscores |
| `type` | `string`, `secret`, `boolean`, `number` or `enum` |
| `label`, `help`, `placeholder` | What the user reads |
| `default` | The value until the user sets one. A secret can't have one |
| `min`, `max` | For a number |
| `options` | For an `enum`: strings, or `{ "value", "label" }` |
| `required` | `process` and `wasm` plugins don't run until it is set. A `js` plugin has to check for itself |
| `sendTo` | For a secret in a `js` plugin: the `key` of the setting with the address it may go to |

Settings stay on the computer they were typed on. A saved secret never comes back out through RMA's window or API. `process` and `wasm` plugins get it to work with. A `js` plugin only learns whether it is set, and [names it in a request](/reference/javascript-plugins#fetch).

## requires

A list of words for what the plugin needs RMA to have. An RMA that doesn't know a word refuses the plugin and says it needs a newer version.

| Word | What RMA has |
| --- | --- |
| `turn_hooks` | The hooks `turn_start` and `turn_end` |
| `tool_hooks` | The other three hooks |
| `harness_icon` | An icon for a plugin's App |
| `voice_models` | The powers `speech_to_text` and `text_to_speech` |

RMA 0.6.21 and earlier ignore `min_version`. Name what you need in `requires` too.

## Content plugins

A `content` plugin has no code for RMA. It is a folder in the layout of Claude Code plugins, so the same folder works in Claude Code:

```text
release-notes/
  .claude-plugin/plugin.json
  skills/release-notes/SKILL.md
  commands/changelog.md
  agents/editor.md
  hooks/hooks.json
  .mcp.json
```

You need only the parts you use. `openremote.json` is optional here. A plugin of any other runtime can carry these parts too.

RMA gives them to **Claude Code chats only**. To give a skill to other Apps as well, put its folder in `.agents/skills` in the project or in your home folder, without a plugin.

## Publish in a marketplace

A marketplace is a Git repository with a `.claude-plugin/marketplace.json`, the same catalog Claude Code uses. What RMA should show about a plugin before the install goes under `metadata.openremote`:

```json
{
  "name": "acme-tools",
  "owner": { "name": "Acme" },
  "plugins": [
    {
      "name": "ticket-view",
      "source": "./ticket-view",
      "description": "Your tickets in the sidebar.",
      "metadata": { "openremote": { "runtime": "js", "powers": ["network"], "icon": "./ticket-view/icon.png" } }
    }
  ]
}
```

Repeat the plugin's `requires` there. The `icon` is a PNG of 128 KiB and 1024 × 1024 pixels at most, with a path from the top of the repository.

A plugin with a `min_version` goes into a second list, `newer_plugins`, with the `min_version` under `metadata.openremote`. RMA 0.6.21 and earlier then don't show it.

People add your marketplace under **Skills & Plugins > Plugins > Marketplaces** with its `owner/repo`.

## Check a plugin before you share it

The [SDK repository](https://github.com/morewebs/rma-sdk) has a checker, the JSON Schema and 11 example plugins. You need Git and Node.js:

```sh
git clone https://github.com/morewebs/rma-sdk
node rma-sdk/cli/rma-sdk.mjs validate ./standup
```

`init` in place of `validate` makes a new plugin to start from. `node rma-sdk/cli/rma-sdk.mjs --help` lists the rest.

## Size limits

A plugin can have 20,000 files and folders, and 256 MiB in all.
