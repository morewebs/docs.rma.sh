---
title: WebAssembly plugins
description: How to write agent tools for RMA in WebAssembly. The functions a module exports, the JSON it gets and returns, the calls it can make, and its limits.
---

# WebAssembly plugins

A WebAssembly plugin gives agents tools from one `.wasm` file that works on Windows, macOS and Linux. It runs in a sandbox: no files, no environment, no clock. Choose it for tools that calculate or call a web API.

This page is the contract. The fields of `openremote.json` are under [Plugin manifest and powers](/reference/plugin-manifest).

## Start from an example

The [SDK repository](https://github.com/morewebs/rma-sdk) has a working plugin in Rust, `examples/04-wasm-json-tools`, and a helper crate that takes care of the functions below. You need Rust and its WebAssembly target:

```sh
rustup target add wasm32-unknown-unknown
git clone https://github.com/morewebs/rma-sdk
cd rma-sdk/examples/04-wasm-json-tools
cargo build --release --target wasm32-unknown-unknown
cp target/wasm32-unknown-unknown/release/json_tools.wasm tool.wasm
```

Then [install the folder](/start/first-plugin#install-it). Build for `wasm32-unknown-unknown` and never for `wasm32-wasip1`: RMA refuses a module that imports WASI.

## What the module exports

| Export | Meaning |
| --- | --- |
| `memory` | Its memory |
| `or_alloc(len: i32) -> i32` | Reserves `len` bytes and returns where |
| `or_call(ptr: i32, len: i32) -> i64` | Runs one call. The input is `len` bytes of JSON at `ptr`. Returns `(out_ptr << 32) \| out_len`, the place of the answer |

RMA refuses a module that lacks one of them.

## The input

```json
{
  "tool": "slugify",
  "arguments": { "text": "Hello, World" },
  "settings": { "separator": "-" },
  "chat": {
    "id": "2320d324-78ce-4ee1-b13e-18e7ca310f14",
    "workspace": "/home/ana/bookshop",
    "harness": "claude",
    "model": null
  }
}
```

`settings` has every setting with a value, secrets included. `workspace` is `null` for a chat without a folder. `model` is `null` when the chat uses the App's default.

## The answer

The result of an MCP tool:

```json
{
  "content": [{ "type": "text", "text": "hello-world" }],
  "isError": false
}
```

A plain JSON string counts as one text. If the tool failed in a way the agent should know, set `isError` to `true` and say why in the text.

## What the module can call

Import these from the module `openremote`:

| Function | Power | What it does |
| --- | --- | --- |
| `log(ptr: i32, len: i32)` | None | Writes a line of 4,096 bytes at most to the log of RMA's background service |
| `http(ptr: i32, len: i32) -> i32` | `network` | Makes one HTTP request and returns the length of the answer |
| `take(ptr: i32, len: i32) -> i32` | `network` | Copies that answer to `ptr` and returns how many bytes |

RMA refuses a module that imports `http` or `take` without the `network` power, even if it never calls them.

### HTTP requests

The request is JSON at `ptr`:

```json
{
  "method": "GET",
  "url": "https://api.example.com/v1/items",
  "headers": { "accept": "application/json" },
  "body": null,
  "content_type": null
}
```

Reserve as many bytes as `http` returned, and `take` the answer:

```json
{ "status": 200, "headers": { "content-type": "application/json" }, "body": "[]" }
```

A body that isn't text comes as `body_base64`. If the request couldn't be made, the answer is `{"error": "…"}`.

Only `http` and `https` addresses on the public internet work. This computer, your local network and similar addresses are refused. A redirect comes back as it is: follow it with a second request. You can't set `Host`, `Content-Length` and other headers of the connection.

## Limits

| What | Limit |
| --- | --- |
| Work in one call | About two billion instructions, a few seconds |
| Time for one call | The tool's `timeout_secs`, 120 seconds by default |
| Memory | 64 MiB |
| Input and answer | 16 MiB each |
| Module | 32 MiB |
| HTTP requests in one call | 16, each 30 seconds at most |
| Calls at the same time | 4. More wait their turn |

Each call starts fresh. Nothing stays in memory between calls.

## If it doesn't work

- **RMA refuses the module at install:** the message names the missing export or the import it doesn't allow.
- **The agent says the tool ran past its time limit:** it used up its instructions or its time.
- **You need files, or something to stay between calls:** write a [process plugin](/reference/process-plugins).
