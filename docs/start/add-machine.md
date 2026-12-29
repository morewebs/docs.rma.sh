---
title: Add a server or another computer
description: Run coding agents on a Linux server, a Mac mini or a Windows computer that stays on. RMA installs itself over SSH, or you paste one command.
---

# Add a server or another computer

Add a computer that stays on, and start chats on it from RMA on any device. The computer needs no screen, and you open no ports.

Needs RMA 0.6.29 or later. With RMA 0.6.28, you can [add a Linux server](/start/linux-server) with an x86_64 processor.

You need:

- RMA on another device, [signed in to your moreweb account](/start/phone-or-browser#with-an-account)
- a computer that RMA runs on:

| | Runs on | RMA starts |
| --- | --- | --- |
| Linux | x86_64 or ARM64, with systemd and `curl` | with the computer |
| Mac | Apple silicon or Intel | when you log in |
| Windows Server 2019 or later | 64-bit | with the computer |
| Windows 10 (1809) or later | 64-bit | when you sign in |

On a computer that you sit at, install the RMA app instead, and [keep it available](/start/phone-or-browser#with-an-account).

## Over SSH

Use this if you already reach the computer with an SSH key. You need the RMA desktop app.

1. Open **Machines** and select **Add a machine**.

2. Select **Show my SSH hosts**. Only then does RMA read the host names, users and ports in your SSH config. It never opens your keys, and it doesn't save the list. To add a computer that isn't in the list, type its address, such as `deploy@203.0.113.7`.

3. Tick the machines, choose the Apps to install with them, and select **Install**.

4. If RMA hasn't connected to a computer before, it shows the fingerprint of its key. Compare it with the computer's own, then select **Yes, connect**.

You can close the window. The installation goes on, and **Machines** shows it.

## With a command

Use this if the computer asks for a password, or if you have no SSH.

1. Open **Machines**, select **Add a machine**, and copy the command for **Linux or Mac** or for **Windows**. It holds a code that works once, for an hour. Keep it private: whoever runs it adds a computer to your account.

2. Run the command on the computer, as the user that the chats should run as. Agents can do whatever this user can do. The command looks like this, with your own code:

   ::: code-group

   ```sh [Linux or Mac]
   curl -fsSL https://rma.sh/install.sh | sh -s -- YOUR-CODE
   ```

   ```powershell [Windows]
   $env:RMA_CODE='YOUR-CODE'; irm https://rma.sh/install.ps1 | iex
   ```

   :::

   On Windows Server, run it in a PowerShell opened as administrator.

If you run it as root on Linux, chats don't run as root. They run as the user you came from with `sudo`, or as a new user called `rma`. That user can't read projects in `/root`.

## Sign in to its Apps

RMA says when the machine is ready. Install the Apps you want there and select **Sign in** beside each. Your sign-ins stay on the computer where you make them, so every machine needs its own. Then select **New chat**.

## What takes it offline

- **A Mac** that sleeps, or on which nobody is logged in. Turn off sleep in its settings. If FileVault is on, somebody has to enter the password after a restart.
- **A Windows computer** on which nobody has signed in since it started. Windows Server doesn't need this. There, chats can't use Git sign-ins saved in Windows or network drives.

## Remove RMA from it

Run this on the machine. Its chats stay on its disk:

::: code-group

```sh [Linux or Mac]
curl -fsSL https://rma.sh/install.sh | sh -s -- --uninstall
```

```powershell [Windows]
$env:RMA_UNINSTALL='1'; irm https://rma.sh/install.ps1 | iex
```

:::

**Warning:** adding `--purge` on Linux or a Mac, or using `purge` instead of `1` on Windows, also deletes the machine's chats and keys. They can't be brought back.

## If it doesn't work

| What you see | What to do |
| --- | --- |
| **It asks for a password, so RMA cannot sign in** | Select **Use a command** and run it on the computer. |
| **It refused your SSH key** | Check that `ssh` reaches it from a terminal on this computer. |
| **Its SSH key is not the one you saw before** | If you didn't reinstall the computer, find out why its key changed before you connect. |
| **It needs an administrator once** | Run the command that RMA shows, on the computer, and try again. |
| `could not join. A code works once, for an hour` | Copy a new command. |
| `RMA is installed, but this Linux runs no systemd` | Under WSL, turn on systemd in `/etc/wsl.conf` and run the command again. |
| The machine shows as offline | See [A machine shows as offline](/guides/machine-offline). |
| The App you want isn't listed | See [An App is missing or signed out](/guides/app-missing-or-signed-out). |

## Next

- [Work with its files](/guides/machine-files)
- [Open a terminal or a site on it](/guides/machine-terminal)
- [What your other devices can do on it](/learn/what-others-can-see)
