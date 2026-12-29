---
title: Open a terminal or a site on a machine
description: Use a shell on any of your machines from RMA, also on a phone, and open a site that runs on a server's localhost.
---

# Open a terminal or a site on a machine

Run a command on a server, or look at the site an agent started there, without setting up SSH.

Needs RMA 0.6.29 or later on both devices.

## Open a terminal

- **In a chat,** select **Terminal** in the header, or press Ctrl+\` (Command+\` on a Mac). It opens in the folder the chat works in.
- **For a machine,** open it under **Machines** and select **Terminal**.

It is the shell of the user that RMA runs as there. The line at the top names the machine and the folder.

On a phone, a row above the keyboard has Esc, Tab, Ctrl and the arrows. Pinch to change the size of the text, and press and hold to select.

## What happens when you leave

The shell keeps running when you close RMA or lose the connection. Open **Terminal** again to go on. If RMA on the machine restarts or is updated, its terminals end.

While the connection is gone, RMA says **Reconnecting**. What you typed last may not have arrived, so look before you type it again.

## Open a site that runs on a machine

When an agent starts a site on a server, its address, such as `localhost:3000`, is of no use on your own computer. RMA makes it work:

1. Select the address in the chat, or **Open** beside a port on the machine's page.
2. The site opens beside the chat. RMA uses the same port on your computer if it is free, and asks you if it isn't.

Only your own computer or phone can open that address, and it works until you close the site.

This needs the RMA app on a computer or phone. In a browser, RMA tells you where the site runs.

## If it doesn't open

| What you see | What to do |
| --- | --- |
| **Nothing answers on port 3000** | The site has stopped. Ask the agent to start it again. |
| **The machine needs a newer RMA** | [Update it](/guides/update-machines). |
| **It does not answer** | See [A machine shows as offline](/guides/machine-offline). |

## Next

- [Work with files on any machine](/guides/machine-files)
