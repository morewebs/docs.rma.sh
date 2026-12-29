---
title: A machine shows as offline
description: Why a computer or server shows as offline in RMA, and how to bring it back, step by step.
---

# A machine shows as offline

Your other devices can reach a machine only while it is on, awake, connected to the internet and running RMA. Go through these in order.

## A desktop or laptop

1. **Wake it.** A sleeping computer is offline. To keep it reachable, change its power settings so that it doesn't sleep while plugged in.
2. **Open RMA on it.** If you didn't choose **Keep it available**, others can reach it only while RMA is open. If you did, sign in to the computer.
3. **Check the account.** Open **Cloud** on that computer. If it asks you to sign in, its sign-in has ended. Sign in with the same account as on your other device.
4. **Check that others may use it.** Open **Machines** and select **This computer**. It must say **Used by your other devices**. If not, select **Keep it available**. In RMA 0.6.28 it must say **Hosting on**. If not, select **Start hosting**.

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

## A Mac or Windows computer without a screen

RMA 0.6.29 or later can run on these [without its window](/start/add-machine).

- **Mac:** RMA starts when somebody logs in. After a restart, log in once. If FileVault is on, the Mac first waits for a password. Turn off sleep in its settings.
- **Windows:** sign in once after a restart. Windows Server doesn't need this.

## A phone paired by QR code

It reaches one computer, and only while RMA is open there. If the computer is on and the phone still can't connect, the pairing may have been removed. [Pair it again](/guides/pair-phone).

## Your chats in the meantime

You can read synced chats while their machine is offline. From RMA 0.6.29, a message you send waits on your device and goes out when the machine is back and RMA is open. Until then you can cancel it. In RMA 0.6.28 you can't send to them. A chat can't [move](/guides/move-chat) while its machine is offline. To go on elsewhere at once, start a new chat on a machine that is online.
