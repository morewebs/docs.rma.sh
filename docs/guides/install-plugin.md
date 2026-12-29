---
title: Install a plugin
description: Find an RMA plugin, check what it asks for, install it for one computer or one project, and update or remove it later.
---

# Install a plugin

Plugins add buttons, pages, agent tools and Apps to RMA. Nothing is installed until you have seen what it asks for.

**Warning:** a plugin marked **Program** isn't sandboxed. It runs as you and can do everything you can. Install one only if you trust who made it. [Plugins](/learn/plugins#how-a-plugin-runs) explains the other kinds.

## From the list

1. In the sidebar, open **Skills & Plugins** and select **Plugins**.
2. Under **Discover**, select the plugin.
3. Select **Review install** and read what it asks for.
4. Under **Install for**, choose [who gets it](/learn/plugins#who-gets-it). **This computer** suits most plugins.
5. Select **Install plugin**.

Start a new chat to use tools that a plugin gives to agents. If the plugin has settings, they are under **Settings > Plugins**.

## From somebody else's catalog

1. Under **Plugins**, open **Marketplaces** and select **Add marketplace**.
2. Enter its GitHub repository as `owner/repo`, or a Git address, a folder or a link to a `marketplace.json`.
3. Its plugins appear under **Discover**. Install one as above.

## From a folder, repository or file

1. Under **Plugins**, select **Install a plugin**.
2. Choose **Folder**, **Git repo** or **Archive**, and say where it is. An archive is a `.zip` or `.tar.gz`, as a file or a link.
3. Select **Read the plugin**, and go on as above.

RMA works with its own copy. If you change the folder later, install it again.

## Update, turn off or remove it

Everything is under **Plugins > Installed**:

- **An update waits for you:** select **Review update**. RMA's own plugins update themselves unless they ask for more than before.
- **Turn it off** with its switch. Its settings stay.
- **Remove it** with **Remove**, then **Remove it**.

If you remove a marketplace, its plugins keep working and get no more updates.

## If you can't install it

- **"Needs a newer RMA":** update RMA first.
- **"Run this command?":** the catalog fetches this plugin with a command on your computer. Read the command, and go on only if you understand it.
- **"Waiting for your review":** the plugin came from another device or a shared project. Review it to turn it on.
- **RMA refuses the plugin:** the message names the mistake. Only its author can fix it.

## Next

- [What plugins can do](/learn/plugins)
- [Build your first plugin](/start/first-plugin)
