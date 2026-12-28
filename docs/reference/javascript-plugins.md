---
title: JavaScript plugins
description: Everything an RMA JavaScript plugin can call through window.openremote, from the message field, chats and the internet to settings and voice models, and the rules of its sandbox.
---

# JavaScript plugins

A JavaScript plugin adds buttons beside the message field and pages in the sidebar. Its code runs in the RMA window, in a closed frame, and does everything through `window.openremote`.

To make one, start with [Build your first plugin](/start/first-plugin). The fields of `openremote.json` are under [Plugin manifest and powers](/reference/plugin-manifest).

Every call returns a promise unless the table says otherwise. A refused call throws an `Error` whose message you can show to the user.

TypeScript types are in [`packages/plugin-js`](https://github.com/morewebs/rma-sdk/tree/main/packages/plugin-js) of the SDK repository.

## Where the page runs

| Name | Value |
| --- | --- |
| `openremote.version` | `1` |
| `openremote.plugin` | `{ id, name, version, powers }`. The powers are the ones the user approved |
| `openremote.place` | `'background'` for the hidden page behind your buttons, `'view'` for a page |
| `openremote.view` | The `id` of the page, in a page |

RMA starts the hidden page at the first click on one of your buttons.

## composer

The message field. You can write in it for five minutes after **the user selects your button there**. This ends earlier if you set the button back to `idle`, or if the field closes or shows another chat. Nothing you call can send the message.

| Call | What it does |
| --- | --- |
| `composer.onClick(handler)` | Calls `handler({ input, composer })` at each click. `input` is the button's `id`, and `composer` stands for the message field. Returns a function that stops it |
| `composer.insert(text, { composer })` | Writes at the cursor, or over the selected text |
| `composer.attach(file, { composer, name })` | Adds a picture to the message: PNG, JPEG, GIF or WebP, 5 MB at most |
| `composer.setState(input, { state, label, title }, { composer })` | Changes the button. `state` is `'idle'`, `'active'` or `'busy'`, `label` a few words beside it, `title` its tooltip |

## chats

A plugin installed for one project reaches only that project's chats.

| Call | Power | What it does |
| --- | --- | --- |
| `chats.list()` | `read_chats` | Answers `{ chats }`, each with `id`, `title`, `harness`, `model`, `status`, `workspace` and `updated_at` |
| `chats.read(id)` | `read_chats` | Answers `{ text }`, the messages from oldest to newest |
| `chats.start({ harness, text, workspace, model })` | `agent_tools` | Starts a chat with `text` as its first message, and answers `{ chat }`, its ID. `harness` is [the App's ID](/reference/apps) and is required. `workspace` is a full path |
| `chats.steer(id, text)` | `agent_tools` | Sends a message, now or after the running turn |
| `chats.stop(id)` | `agent_tools` | Stops a chat |

A chat you start asks for permission as the App does by default.

## fetch

`openremote.fetch(url, init)` works like the browser's `fetch`. It needs the `network` power. The browser's own `fetch` is blocked in the frame.

`init` takes `method`, `headers`, `body`, `signal` and `timeoutMs` (120,000 by default, 300,000 at most). `body` can't be a stream.

- **Only the public internet.** An address on this computer or the local network works only if the user typed it into one of your `string` settings.
- **Redirects** come back as they are.
- **No cookies.** Headers of the connection, such as `Host` and `User-Agent`, are left out.

To send a secret, name its setting in a header. RMA puts the value in on the way out, so your code never sees it:

```js
const { values } = await openremote.settings.get()
const response = await openremote.fetch(`${values.address}/tickets`, {
  headers: { Authorization: 'Bearer {{secret:token}}' },
})
const tickets = await response.json()
```

If the secret isn't set, RMA leaves the header out. With `sendTo` in the manifest, the secret goes only to the address **the user saved** in that setting. A default doesn't count.

## settings

| Call | What it does |
| --- | --- |
| `settings.get()` | Answers `{ values, secrets }`. A secret is `'set'` or `'unset'` |
| `settings.onChange(handler)` | Calls `handler({ values, secrets })` when the user saves. Returns a function that stops it |

## models

The user's voice models. Add `"requires": ["voice_models"]` to the manifest. RMA picks the model the user chose for your plugin, or their default.

| Call | Power | What it does |
| --- | --- | --- |
| `models.transcribe({ audio, mime, language, prompt })` | `speech_to_text` | Answers `{ text, model }`. `audio` is 25 MB at most, as WebM, Ogg, MP4, MP3, WAV or FLAC. `mime` is needed only for raw bytes |
| `models.speak({ text, voice })` | `text_to_speech` | Answers `{ audio, mime, model }`, with `audio` as a `Blob` |
| `models.chosen(kind)` | The one of `kind` | Answers `{ model }`. `kind` is `'speech_to_text'` or `'text_to_speech'` |

If no model is chosen, the error has the `code` `no_model`. If the chosen one can't be used, it is `model_unavailable`. In both cases `ui.connectModels(kind)` takes the user to the right place.

To record, use the browser's `navigator.mediaDevices.getUserMedia({ audio: true })` with the `microphone` power. Stop the track when you are done.

## files

| Call | What it does |
| --- | --- |
| `files.read(path, { as })` | Reads one of your plugin's own files. `as` is `'text'` (default), `'arraybuffer'`, `'blob'` or `'dataurl'` |

## ui

| Call | What it does |
| --- | --- |
| `ui.toast(text)` | Shows a short note for a few seconds |
| `ui.openView(id)` | Opens one of your pages, the first one without `id` |
| `ui.openSettings()` | Opens your plugin's settings |
| `ui.connectModels(kind)` | Opens the place where the user connects a voice model |

## On a phone

| Call | What it does |
| --- | --- |
| `layout` | Not a call: `{ phone, safeArea, keyboard, textSize }`, in pixels |
| `onLayout(handler)` | Calls `handler(layout)` at each change. Returns a function that stops it |
| `haptic(kind)` | A small tap: `'tick'`, `'confirm'`, `'success'` or `'warning'`. Does nothing outside the phone app |
| `sheet({ title, items })` | Offers up to 40 choices and answers the `id` of the chosen one, or `null`. An item has `id` and `label`, and can have `hint`, `icon`, `checked`, `danger` and `disabled`. Works only while the user is in your page or just selected your button |

Older versions of RMA don't have these four. Write `openremote.haptic?.('confirm')`.

Your page works on a phone without changes. To do more:

- `<html>` has the attribute `data-phone` on a phone. Make buttons 44 pixels high there.
- To use the whole screen, add `<meta name="viewport" content="width=device-width, viewport-fit=cover">`, and leave room with the CSS variables `--safe-top`, `--safe-right`, `--safe-bottom`, `--safe-left` and `--keyboard-height`.
- To handle a sideways swipe yourself, set `touch-action: pan-y` on the element. Otherwise RMA opens its menu.

## program

| Call | What it does |
| --- | --- |
| `program.request(name, params)` | Asks the plugin's program and answers what it answers, within a minute. Only in the pages of a [process plugin](/reference/process-plugins) |

In those pages, `chats`, `fetch` and `models` are refused. The program does that work.

## The frame

- **No storage.** `localStorage`, cookies and IndexedDB don't work. Use settings for what must last.
- **No remote files.** Scripts, styles and pictures come from your folder.
- **No `onclick="…"` attributes, `eval`, pop-ups, `alert` or downloads.** Use `addEventListener`.
- **One script file.** A module can't import your other files. Bundle them.
- **Pictures in stylesheets** have to be `data:` addresses. Pictures in `<img>` can be files in your folder.

Your page gets RMA's colors and type as CSS variables: `--bg-app`, `--bg-side`, `--bg-hover`, `--bg-active`, `--line`, `--text-1`, `--text-2`, `--text-3`, `--accent`, `--green`, `--dot-idle`, `--radius`, `--font-sans` and `--text-size`.

When the user turns on reduced motion in RMA, `<html>` has the attribute `data-reduce-motion`.

## Icons

`microphone`, `waveform`, `translate`, `sparkle`, `magicwand`, `notepencil`, `notebook`, `bookopen`, `listchecks`, `chatcircle`, `camera`, `image`, `paperclip`, `globe`, `code`, `terminal`, `robot`, `lightning`, `clock`, `calendar`, `chartbar`, `puzzlepiece`

Dashes and capitals don't matter: `list-checks` is `listchecks`. Any other name shows a puzzle piece.
