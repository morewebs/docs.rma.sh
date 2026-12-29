---
title: Update RMA on your machines
description: Update RMA on servers and other computers from the app, choose what happens to running chats, and what RMA does when an update fails.
---

# Update RMA on your machines

You update every machine from one place, without signing in to it. RMA never updates a server by itself.

Needs RMA 0.6.29 or later on both devices. To update a Linux server that has RMA 0.6.28, [run one command on it](/start/linux-server#look-after-it).

1. Open **Machines**. If a machine is behind, a line above the list says so.
2. Select **Update**, or **Update all**.
3. If chats are working there, choose when:
   - **When its chats finish** waits. A chat that waits for your answer holds the update up.
   - **Now** stops them. You can go on with those chats after the update.

Terminals that are open on the machine end with the update.

## If an update fails

If the new version doesn't start, the machine goes back to the one it had, and its line says so. Open the machine and select **Try again**, or **Show log** to see why.

## A machine that says "Needs one update by hand"

Its RMA is from before updates worked this way. Open the machine, copy the command it shows, and run it there once. It keeps the machine on your account.

## Restart RMA on a machine

Open the machine, then its menu, and select **Restart RMA**. It says how many chats and terminals this stops, and asks before it does.

## Next

- [A machine shows as offline](/guides/machine-offline)
