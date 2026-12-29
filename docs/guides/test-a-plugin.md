---
title: Test a plugin before you release it
description: Check an RMA plugin's files, run its program without RMA, then install it from its folder and try it as your users will.
---

# Test a plugin before you release it

Test in three steps: check the files, run the program by itself, then use the plugin in RMA. Each step finds mistakes that the one before can't.

You need Git and Node.js. Get the SDK once, beside your plugin's folder:

```sh
git clone https://github.com/morewebs/rma-sdk
```

## Check the files

```sh
node rma-sdk/cli/rma-sdk.mjs validate ./ticket-tools
```

`[PASS]` means that RMA will accept the plugin. `[FAIL]` comes with the reason, for example:

```text
[FAIL] standup (js)
  ERROR: entry 'main.js' does not exist in the plugin folder
```

If you haven't built the program yet, add `--allow-missing-build`.

## Run the program

This is for `process` plugins and App plugins. Build the program first. For the others, go on to the next step.

Call one of its tools with the input an agent would send:

```sh
node rma-sdk/cli/rma-sdk.mjs smoke-process ./ticket-tools --tool find_ticket --args '{"query": "checkout"}'
```

To test hooks, use `--turn-start "Fix the checkout"` or `--turn-end "Done"`.

For an App plugin, send a prompt:

```sh
node rma-sdk/cli/rma-sdk.mjs smoke-harness ./my-agent --prompt "Say hello"
```

The program gets as few variables as it does in RMA. If it works in your terminal and fails here, it probably relies on a variable that [RMA doesn't pass on](/reference/process-plugins#how-it-runs).

## Use it in RMA

1. [Install the plugin from its folder](/guides/install-plugin#from-a-folder-repository-or-file). Read the list of what it asks for as a stranger would. Remove powers that you can't explain.
2. Start a new chat and use every button, page and tool once.
3. Do something wrong on purpose: enter a bad setting, or turn off the network. The plugin should say what happened.
4. Quit RMA and check that the plugin's program ends too.

RMA runs its own copy, so install the folder again after each change.

## Before you publish

- Test on each system you support. A program needs its own build for Windows, macOS and Linux.
- Look for private data. Built programs often contain the path of your home folder:

  ```sh
  grep -a -E 'Users|/home/' bin/*/*
  ```

- Raise the `version`.

## If it works here and not for others

- **An agent doesn't see the tool:** the tool's name is too long. With the plugin's name, it can have 64 characters at most.
- **A JavaScript plugin stays empty:** put all your code in one file. It can't load others.
- **The program stays open after RMA quits:** let it exit when its standard input closes.
- **Windows can't update an App plugin:** stop the chats that use it first.

## Next

- [Publish a plugin marketplace](/guides/publish-marketplace)
- [Plugin manifest and powers](/reference/plugin-manifest)
