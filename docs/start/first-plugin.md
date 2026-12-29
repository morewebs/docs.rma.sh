---
title: Build your first plugin
description: Make a small RMA plugin from two files, install it from its folder and use it in a chat. It adds a button that writes a prompt for you.
---

# Build your first plugin

A plugin adds something to RMA. This one adds a button beside the message field. Select it, and RMA writes a prompt you would otherwise type every morning.

You need RMA on this computer and a text editor. There is nothing to compile.

## Make the plugin

A plugin is a folder. Make one called `standup`, with two files in it.

1. Save this as `openremote.json`. It says what the plugin is and what it adds:

   ```json
   {
     "api": 1,
     "name": "standup",
     "version": "0.1.0",
     "description": "A button that asks for a summary of the day.",
     "runtime": "js",
     "entry": "main.js",
     "contributes": {
       "composer_inputs": [
         { "id": "summary", "label": "Standup", "icon": "list-checks" }
       ]
     }
   }
   ```

   The file has to have this name.

2. Save this as `main.js`. It says what the button does:

   ```js
   openremote.composer.onClick(async ({ input, composer }) => {
     await openremote.composer.insert(
       'Read the Git log of the last 24 hours and sum up what changed in three short points.',
       { composer },
     )
     await openremote.composer.setState(input, { state: 'idle' }, { composer })
   })
   ```

   `insert` writes the text into the message field. `setState` tells RMA that the button is done.

## Install it

1. In the sidebar, open **Skills & Plugins** and select **Plugins**.
2. Select **Install a plugin**, then **Folder**.
3. Enter the path of the `standup` folder, or find it with **Browse**.
4. Select **Read the plugin**. RMA shows what the plugin is and what it asks for. This one says "No extra permissions declared."
5. Under **Install for**, choose **This computer**.
6. Select **Install plugin**.

## Use it

1. Open a new chat in a project that uses Git.
2. Select the **Standup** button beside the send button. The prompt appears in the message field.
3. Send it.

A plugin can write in the message field only after you select its button, and it can't send the message.

## Change it

RMA runs its own copy of the plugin, so an edit in your folder changes nothing yet. Edit the prompt in `main.js`, then install the folder again. The last button now says **Update plugin**.

## Remove it

Under **Plugins > Installed**, open the plugin's row and select **Remove**. Your `standup` folder stays where it is.

## If it doesn't work

- **RMA refuses the folder:** the message names the mistake, for example a missing `entry` or an unknown word in `contributes`. Correct it and select **Read the plugin** again.
- **The button doesn't appear:** check under **Plugins > Installed** that the plugin is turned on.
- **The button has a puzzle piece on it:** RMA doesn't know the `icon` name. See [the icons you can use](/reference/javascript-plugins#icons).
- **Nothing happens when you select it:** look for a mistake in `main.js`, then install the folder again.

## Next

- [Test a plugin before you release it](/guides/test-a-plugin)
- [What else a plugin can do](/learn/plugins)
- [Everything a JavaScript plugin can call](/reference/javascript-plugins)
- [Every field of `openremote.json`](/reference/plugin-manifest)
