---
title: Run your first chat
description: Install RMA on Windows, macOS or Linux, choose a coding App, open your project and get a first answer. No RMA account needed.
---

# Run your first chat

Install RMA, pick a coding App you already use, and ask it something about your project. You don't need an RMA account for this.

You need:

- a computer with Windows (x64), macOS or Linux (x86_64). On Linux: Ubuntu 22.04, Linux Mint 21, Debian 12 or anything newer
- an account or API key for one coding App, such as Claude Code or Codex

## Install RMA

1. Download RMA for your computer:

   | Computer | Download |
   | --- | --- |
   | Windows | [RMA-Setup-x64.exe](https://github.com/morewebs/RMA/releases/latest/download/RMA-Setup-x64.exe) |
   | macOS | [RMA-universal.dmg](https://github.com/morewebs/RMA/releases/latest/download/RMA-universal.dmg) |
   | Debian or Ubuntu | [RMA-amd64.deb](https://github.com/morewebs/RMA/releases/latest/download/RMA-amd64.deb) |
   | Other Linux | [RMA-x86_64.AppImage](https://github.com/morewebs/RMA/releases/latest/download/RMA-x86_64.AppImage) |

2. Open the download and install RMA. Windows and macOS warn you, because the installers aren't code-signed. [Get past the warning](/guides/first-open-blocked).

   An AppImage has no installer. Make it runnable, then start it:

   ```sh
   chmod +x RMA-x86_64.AppImage
   ./RMA-x86_64.AppImage
   ```

3. Open RMA and select **Open RMA**. RMA looks for the coding Apps on your computer.

4. If it finds none, select **Install an App** and choose one. RMA runs that App's own installer.

5. On **You're all set**, select **Open RMA**.

## Start the chat

New chat is open. The choices for the chat are around the message box.

1. Select **Home folder**, then **Add project…**, and choose your project's folder.

2. Select the App's name below the message box and pick the App you want. If RMA shows **Sign in**, sign in with your account for that App.

3. Set the permission beside it to **Manual**. Claude Code, Codex and OpenCode then ask before they change anything. [Other Apps differ](/reference/apps#permissions).

4. Type a question about the project and press Enter:

   ```text
   In one short sentence, what does this project do?
   ```

The App reads your files and answers in the chat. Type a follow-up in the same box to go on. When the App wants to do something that needs your permission, a request appears in the chat, and you choose whether to allow it.

## If you don't get an answer

- **The App isn't in the list, or it asks you to sign in:** see [An App is missing or signed out](/guides/app-missing-or-signed-out).
- **RMA stays on "Getting RMA ready":** the first start can take a minute or two. If nothing happens after that, close RMA and open it again.
- **The chat stops with a message:** see [A chat stopped](/guides/chat-stopped).

## Next

- [Follow this chat from your phone](/start/phone-or-browser)
- [Decide how often the App asks](/learn/approvals)
- [Learn the words RMA uses](/learn/machines-apps-chats)
