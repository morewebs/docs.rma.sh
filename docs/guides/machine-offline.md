---
title: A machine shows as offline
description: Why a computer or Linux server shows as offline in RMA, and how to bring it back, step by step.
---

# A machine shows as offline

Your other devices can reach a machine only while it is on, awake, connected to the internet and running RMA. Go through these in order.

## A desktop or laptop

1. **Wake it.** A sleeping computer is offline. To keep it reachable, change its power settings so that it doesn't sleep while plugged in.
2. **Open RMA on it.** Hosting works while RMA is open.
3. **Check the account.** Open **Cloud** on that computer. If it asks you to sign in, its sign-in has ended. Sign in with the same account as on your other device.
4. **Check hosting.** Open **Machines**. Under **This computer** it must say **Hosting on**. If not, select **Start hosting**.

If it says **This computer was removed**, somebody took it out of your account. Sign in to add it again.

## A Linux server

Sign in to the server as the user that runs RMA.

1. See whether the service runs:

   ```sh
   systemctl --user status openremote.service
   ```

2. If it doesn't, start it and read what it says:

   ```sh
   systemctl --user restart openremote.service
   journalctl --user -u openremote.service -n 50
   ```

3. If it stops whenever you log out, allow it to stay:

   ```sh
   sudo loginctl enable-linger $USER
   ```

4. If the log says that the server isn't enrolled, it was removed from your account. [Join it again](/start/linux-server#join-it-to-your-account) with a new command.

RMA only connects out, over HTTPS. If the server's firewall blocks outgoing connections, allow port 443.

## A phone paired by QR code

It reaches one computer, and only while RMA is open there. If the computer is on and the phone still can't connect, the pairing may have been removed. [Pair it again](/start/phone-or-browser#with-a-qr-code).

## Your chats in the meantime

You can read synced chats while their machine is offline. You can't send to them or move them to another machine. To go on elsewhere, start a new chat on a machine that is online.
