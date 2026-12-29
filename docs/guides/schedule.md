---
title: Run a prompt on a schedule
description: Let RMA start a chat every day, every week or every few minutes with a prompt you write once. Set it up, test it and see what each run did.
---

# Run a prompt on a schedule

RMA can start a chat by itself at the times you choose, for example a summary of the day's work every weekday at 18:00.

The computer has to be on and awake, with RMA open. If it isn't, that day's run is skipped. For runs that must not be missed, use a [Linux server](/start/linux-server).

## Make the rule

1. Open **Automations** in the sidebar and select **New rule**.
2. Describe it in your own words, for example "Every weekday at 18:00, sum up what changed today", and select **Review draft**. RMA fills in the form. To fill it in yourself, choose **Start from scratch**.
3. Check the times. They follow the computer's own clock.
4. Choose the App, the project and, if you have several, the account.
5. Choose the **Permission**. Nobody is there to answer requests, so a rule that has to ask waits. For a report, **Plan** is enough in most cases.
6. Read the **Task**. It is the whole message the agent gets, so say what to look at and what to write:

   ```text
   Read the Git log of the last 24 hours. Sum up what changed in five short points, and name anything that looks unfinished. Don't change any files.
   ```

7. Select **Create rule**.

## Try it

Open the rule and select **Run now**. It does the same as a scheduled run. Read the chat, and correct the task if the answer isn't what you wanted.

A rule set to **Once** has a single run, and **Run now** uses it up.

## See what ran

**Run activity** in **Automations** lists every run. **To review** shows the ones you haven't looked at. Select **Mark reviewed** when you are done with one.

## Pause or delete it

Open the rule and select **Pause rule**. **Enable rule** starts it again. Removing a rule removes its schedule.

To let RMA pause a rule by itself after three failures in a row, turn that on under **Advanced settings**.

## If it doesn't run

- **Nothing happened at the time:** the computer was off or asleep, or RMA was closed.
- **The last run still waits for an answer:** the next one can't start until you answer or stop that chat. After 2 hours without activity, RMA ends a run by itself. You can change that under **Advanced settings**, as **Stop when nothing happens for**.
- **The rule is paused:** open its last chats, fix the cause and select **Enable rule**.

## Next

- [Start a chat from a webhook](/guides/webhook)
- [Work that runs without you](/learn/work-without-you)
