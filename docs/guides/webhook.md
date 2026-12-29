---
title: Start a chat from a webhook
description: Let a script or program on your computer start an RMA chat, for example when tests fail. Make the rule, call it with rma-cli and read the answer.
---

# Start a chat from a webhook

A program can start an RMA chat by calling an address, called a webhook. For example, a script can start an agent when your tests fail.

**The address works only on the computer that holds the rule.** GitHub or another website can't call it. For those, let a [bot](/guides/set-up-a-bot#give-it-routines) watch your repository, or call the webhook from a script of your own.

**What the caller sends isn't passed on.** The agent gets the task you wrote in the rule, and nothing from the call. If it needs details, let your script write them to a file, and name that file in the task.

## Make the rule

1. Open **Automations** in the sidebar, select **New rule**, then **Start from scratch**.
2. Choose **Webhook**.
3. Choose the App, project and **Permission**. Nobody is there to answer requests, so choose the lowest one that lets it finish.
4. Write the **Task**, for example:

   ```text
   The tests failed. Read test-output.txt in this project, find the cause and suggest a fix. Don't change any files.
   ```

5. Select **Create rule**.
6. Open the rule and select **Show webhook URL**. It looks like this:

   ```text
   http://127.0.0.1:52011/hooks/4f0c2a9e-7d1b-4c58-9a36-1be0d7f25c83?key=b7c1e09d
   ```

The part after `/hooks/` is the rule's ID, and the part after `key=` is its key.

**Warning:** the key is a password. Anyone who can run programs on this computer and knows it can start the rule. Keep it out of your repository.

## Call it

The number after `127.0.0.1:` changes when RMA restarts. [`rma-cli`](/start/terminal) finds the right one by itself, so use it in scripts, with the ID and key of your rule. In Bash:

```sh
rma-cli automation webhook 4f0c2a9e-7d1b-4c58-9a36-1be0d7f25c83 \
  --key b7c1e09d --json-body "{\"at\": \"$(date +%s)\"}"
```

`--json-body` holds the time, so that every call is different. RMA takes two equal calls within five minutes for a mistake and ignores the second.

To start a chat when tests fail:

```sh
npm test > test-output.txt 2>&1 ||
  rma-cli automation webhook 4f0c2a9e-7d1b-4c58-9a36-1be0d7f25c83 \
    --key b7c1e09d --json-body "{\"at\": \"$(date +%s)\"}"
```

From a program, send a `POST` request to the whole address, with the key in it.

## Read the answer

`"fired": true` means that a chat started, and `chat` is its ID. `"fired": false` comes with a reason:

| Reason | What to do |
| --- | --- |
| `this delivery already fired` | Send something different each time, as above |
| `the rule is cooling down` | Wait a second between calls |
| The rule is already running | Wait for that chat, or answer it if it asks something |

These are errors:

- **The rule isn't enabled:** open it and select **Enable rule**.
- **The key doesn't match:** copy the address again.
- **No connection:** RMA is closed, or the number in the address has changed.

## Next

- [Run a prompt on a schedule](/guides/schedule)
- [Make a rule from a program](/reference/http-api)
