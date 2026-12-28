---
title: Windows or macOS blocks RMA
description: Why Windows shows "Windows protected your PC" and macOS refuses to open RMA the first time, how to check the download, and how to open it.
---

# Windows or macOS blocks RMA

RMA's desktop installers aren't code-signed, so Windows and macOS can't tell who made them, and warn you the first time. You can check the file yourself, then open it.

## Check the download

Do this if you didn't download RMA from [rma.sh](https://rma.sh/#download) or [GitHub](https://github.com/morewebs/RMA/releases/latest), or if you want to be sure.

1. Get the file's checksum.

   On Windows, in PowerShell:

   ```powershell
   Get-FileHash .\RMA-Setup-x64.exe
   ```

   On macOS:

   ```sh
   shasum -a 256 RMA-universal.dmg
   ```

2. Open `SHA256SUMS` on the [release page](https://github.com/morewebs/RMA/releases/latest) and find the line for your file. The two values must be the same. Capital letters don't matter.

**Warning:** if the values differ, don't open the file. Delete it and download it again from GitHub.

## Windows

Windows shows **Windows protected your PC**.

1. Select **More info**.
2. Select **Run anyway**.

If there is no **Run anyway**, your computer is managed by an organization that blocks unsigned programs. Only its administrator can allow RMA.

## macOS

1. Try to open RMA once, and close the warning.
2. Open **System Settings > Privacy & Security** and scroll down to the message about RMA.
3. Select **Open Anyway**, and confirm.

## Linux

An AppImage that doesn't start isn't marked as runnable. Run:

```sh
chmod +x RMA-x86_64.AppImage
```

## Updates

You do this once. RMA updates itself, and checks a signature on each update before it installs it.
