---
title: Publish a plugin marketplace
description: Share your RMA plugins from a Git repository. Make the catalog file, check it, publish it and release updates that people receive.
---

# Publish a plugin marketplace

A marketplace is a Git repository with a list of plugins. People add it to RMA once, then install your plugins from **Discover** and get your updates.

You need Git, Node.js, and a plugin that [passes its tests](/guides/test-a-plugin).

## Make the catalog

1. Get the SDK, which has the tools below:

   ```sh
   git clone https://github.com/morewebs/rma-sdk
   ```

2. Make the marketplace beside it. The name can have lowercase letters, digits and dashes:

   ```sh
   node rma-sdk/cli/rma-sdk.mjs init marketplace acme-tools
   ```

3. Copy your plugin's folder into `acme-tools`.
4. Add the plugin to `acme-tools/.claude-plugin/marketplace.json`:

   ```json
   {
     "name": "acme-tools",
     "owner": { "name": "Acme" },
     "plugins": [
       {
         "name": "standup",
         "version": "0.1.0",
         "description": "A button that asks for a summary of the day.",
         "source": "./standup",
         "metadata": { "openremote": { "runtime": "js", "powers": [] } }
       }
     ]
   }
   ```

   List the same `powers` as in the plugin's own `openremote.json`. People see them before they install. The [manifest page](/reference/plugin-manifest#publish-in-a-marketplace) has the other fields, such as an icon and a lowest RMA version.

5. Check it:

   ```sh
   node rma-sdk/cli/rma-sdk.mjs validate-marketplace acme-tools/.claude-plugin/marketplace.json
   ```

   `[PASS]` means that it is ready. Otherwise it names each mistake.

RMA installs the folder as it is and builds nothing. If your plugin is a program, put the built files for each system in the repository.

## Publish it

1. Push the `acme-tools` folder to a repository of its own, for example `acme/acme-tools` on GitHub.
2. Add it in RMA as your users will: **Skills & Plugins > Plugins > Marketplaces > Add marketplace**, then `acme/acme-tools`.
3. Install your plugin from **Discover** and try it.
4. Give people the name `acme/acme-tools`. They follow [the same steps](/guides/install-plugin#from-somebody-else-s-catalog).

## Release an update

1. Change the plugin.
2. Raise its `version`, both in the plugin's `openremote.json` and in the catalog. **Without a higher version, nobody gets the update.**
3. Check the catalog again and push.

People review the update before RMA installs it.

## If it doesn't work

- **The name is refused:** some names are reserved, such as `local` and those of RMA's and Anthropic's own marketplaces. Choose another.
- **Your plugin isn't under Discover:** open **Marketplaces** and refresh yours.
- **The icon is missing:** it has to be a PNG of at most 128 KiB, with a path from the top of the repository.

## Next

- [Test a plugin before you release it](/guides/test-a-plugin)
- [Every field of a plugin](/reference/plugin-manifest)
