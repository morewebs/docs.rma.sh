---
title: Settings
description: Every page of RMA's Settings and what each setting does, with its default. Appearance, notifications, projects, Apps, worker chats, models, the browser and updates.
---

# Settings

To open Settings, select the gear at the bottom of the sidebar, or press Ctrl and the comma key (Command and comma on a Mac). Type in **Search settings** to find a setting by name.

A change counts at once. The few that wait for **Save**, such as an App's config file, show the button.

Projects, Apps, worker chats, models, MCP servers and diagnostics belong to the computer that runs the chats. The rest belongs to the device in front of you. A phone and a browser show fewer pages than the desktop app.

## Account

| Setting | What it does |
| --- | --- |
| Account | Signs you in to your moreweb account, or out of it |
| Teams | **Open Teams**: read shared chats, join a team or invite people. [Teams](/learn/teams) are about people. For agents, see [Worker chats](#worker-chats) |
| App sign-ins | **Open Apps**: your accounts with Claude Code, Codex and the others are kept with each App |
| Devices | This device, and how many of yours are online |
| Privacy policy | Opens the policy |
| Terms of service | Opens the terms for RMA Cloud |
| Request account deletion | Asks for your moreweb account to be deleted, not only your use of RMA |

## Appearance

| Setting | What it does |
| --- | --- |
| Color theme | System, light or dark. Default: dark |
| Density | How close rows sit in lists. Default: comfortable |
| Reduce motion | Turns off decorative motion. Default: off |
| App lock | Android app: asks for your fingerprint, face or screen lock when you open RMA, and again after a minute away |
| Privacy mode | Blurs titles, projects, paths, device names, your email and the messages, for a recording or a shared screen. It doesn't blur what you type. Default: off |

## Sidebar

| Setting | What it does |
| --- | --- |
| Use inline sidebar search | Filters the sidebar as you type, instead of opening a search over the whole app. Default: off |
| Sidebar shortcuts | Which tools stand above your projects, and in which order. Default: Bots, Board, Automations, Skills & Plugins, Machines |

## Startup & window

### Startup

| Setting | What it does |
| --- | --- |
| New chats start with | **What I used last**, or **Always the same** App, model, effort and permission. Default: what you used last |
| Launch at login | Desktop app: starts RMA when you sign in to the computer |

### Window

Desktop app only.

| Setting | What it does |
| --- | --- |
| Keep running in the tray | Closing the window leaves RMA running, so chats go on. To end RMA, quit it from the tray icon. On a Linux desktop that shows no tray icons, closing the window always ends RMA. Default: on if the computer hosts chats for your other devices |
| Keep above other windows | Keeps RMA in front of other apps. Default: off |

## Notifications

For each event you choose how RMA tells you. The events are **Approvals**, **Questions**, **Apps that want to use RMA**, **Finished turns**, **Failures**, **Rate limits** and **Focus timer**. The row **Everything** turns a whole column on or off.

| Setting | What it does |
| --- | --- |
| Card | A card in the corner of the RMA window |
| Desktop | A notification of your system, while RMA isn't in front. On a phone the column is called **Phone** |
| Sound | A short sound. A phone doesn't have this column |
| Try a desktop notification | **Send a test** shows one. If you see nothing, your system blocks RMA or has Do Not Disturb on |

Under **What to tell you about**, every switch starts on.

### Sounds

| Setting | What it does |
| --- | --- |
| Volume | How loud RMA's sounds are. Default: 60% |
| Each sound | Plays a sound, turns it off, or replaces it with a WAV, MP3 or OGG file of your own, up to 8 MB and 30 seconds |

### Quiet hours

| Setting | What it does |
| --- | --- |
| Use quiet hours | Plays no sounds in these hours, except for approvals, questions and apps that want to use RMA. Default: off |
| Quiet between | The hours, in this device's time. Default: 22:00 to 08:00 |

## Island

The island is a small window at the top of your screen that shows which chats work and which wait for you. Desktop app only.

| Setting | What it does |
| --- | --- |
| Show the island | Default: off |
| Position | Top centre, or one of the four corners. Default: top centre |
| Show on | The display it appears on. Default: the main display |
| Main App | The App that is always in the island. Default: Claude Code |
| In the island | Up to four more Apps and bots. Others appear while they are busy |
| Open on hover | Opens the island when the pointer rests on it. Default: off |
| Clicking a chat opens it | Also opens the chat in RMA. Shift and click opens it in its own window. Default: off |
| When folded, show | Companion, time, date and time, App usage, an empty shape or nothing. Default: companion. With **Nothing**, point at the top edge of the screen to bring the island back |
| Show the clock in the compact island | Shows the date and time beside the chats. Default: off |
| Fold away after | Minutes until the compact island folds, 1 to 1440. Default: 3 |
| Auto-fold after | Seconds until the open island closes after the pointer leaves it, 5 to 120. Default: 15 |
| Shortcut to open the island | Works from any app. Default: none |
| Shortcut to start a new chat | Opens the island on a new chat, from any app. Default: none |
| App usage in the open island | What each App you choose has left of its limits |
| App usage in the compact island | A gauge for one App. Default: off |
| Gauge and folded line show | The App that the gauge is about. Default: Claude Code |
| App usage in the tray menu | A line for each signed-in App, while the island is on. Default: off |

## Focus timer

Desktop app only. To remove the timer, turn it off under **Skills & Plugins > Installed**.

| Setting | What it does |
| --- | --- |
| Work length | 1 to 60 minutes. Default: 25 |
| Rest length | 1 to 60 minutes. Default: 5 |

## Keyboard shortcuts

Every action and its key. [Keyboard shortcuts](/reference/shortcuts) lists the defaults and says how to change them. A phone doesn't have this page.

## Chats & projects

### Projects

| Setting | What it does |
| --- | --- |
| Project folders | **Remove** takes a project out of RMA. Its chats move to **Chats**, and the folder on your disk stays as it is |
| Ask before moving a chat | Asks before a chat moves to another project, and says what changes. Default: on |

### Chats outside RMA

Desktop app only. **Show Claude Code history**, and the same for other Apps, adds the chats you had in a terminal or an editor to your sidebar. The history stays on this device.

### Archived chats

An archived chat is hidden on this device only. It goes on running and syncing. **Open** shows it, **Restore** puts it back in the sidebar.

**Warning:** **Delete** also removes a synced chat from your other devices.

## Apps

Select an App to install or update it, sign in, add an account and see your limits. [Apps](/reference/apps) says what each can do.

| Setting | What it does |
| --- | --- |
| Use Apps without RMA's tools | Runs each App as it comes. Turns off worker chats, plugins, MCP servers, browser tools and changing the App in a chat, and hides Board, Bots, Automations and Skills. Nothing you set up is lost. Default: off |
| Open sign-in pages automatically | Opens your default browser when you add an account. When it is off, you can open the page or copy its link. Default: off |
| Add another App | [Adds an agent that isn't built in](/reference/apps#add-another-agent) |
| Suggest your next message | On the page of Claude Code: [offers a next message](/reference/apps#suggested-messages) after each reply. Starts the way you have it in Claude Code |

### Options of OpenCode, Pi Agent and Freehand

These three also have options of their own here. RMA writes them to the App's config file, so they count outside RMA too.

A switch or a choice is saved at once, and **Undo** takes it back for a few seconds. A provider you fill in and the config file itself wait for **Save**. If the file has a mistake in it, RMA says so and changes nothing until you agree to replace it.

| App | Options |
| --- | --- |
| OpenCode | **Models:** Default model, Planning, Chat titles, Subagents. **Providers.** **Chats:** Compact long conversations, Start chats in, Search the web, Allow undoing file changes, Sharing, Compaction, Instructions and plugins, Code and commands. **Permissions:** Before it acts, Each tool. **OpenCode:** Updates, Config file |
| Pi Agent | **Models:** Default model, Thinking, Models to offer. **Providers.** **Chats:** Compact long conversations, Hide thinking, Retry after a passing error, Messages sent while it works, Follow-ups, Compaction, Thinking budgets, Retries and transport, Shell, Add-ons. **Pi Agent:** Config file |
| Freehand | **Models:** Default model, Reasoning, Without a connection. **Providers.** **Chats:** Compact long conversations, Take messages while it works, Name chats automatically, Timeouts and retries, Shell environment. **Freehand:** Config file |

OpenCode's **Permissions** are for OpenCode in a terminal. A chat in RMA uses the [permission](/learn/approvals#permission-modes) you pick in the chat.

## Worker chats

What an agent may do with other chats. RMA enforces these limits, whatever the agent says. [Agent teams](/learn/agent-teams) explains leads and workers.

| Setting | What it does |
| --- | --- |
| Let chats start worker chats | Turns teams on or off. Default: on |
| Worker levels | Whether workers can start workers of their own, up to 4 levels deep. Default: 2 |
| Workers per agent | How many workers one agent can run at a time, up to 8. Default: 4 |
| Workers per team | How many can run in the whole team, up to 16. Default: 8 |
| Default worker workspace | **Shared folder**, or **Isolated Git worktree** for a [worktree](/learn/worktrees-and-changes#worktree) each. Default: shared folder |
| Stop workers with their lead | Default: on |
| Allow messages between workers | Lets workers of the same lead write to each other. Default: off |
| Compact agent tools | Gives agents two tools for teams instead of many, which leaves more room for the chat. Default: on |
| Apps workers may use | Default: every installed App |
| Worker permissions | The [permission](/learn/approvals#permission-modes) of workers, for each App. Default: the same as the main chat |

## Models

**New chats run on** sets the model each App starts with. You can pick another in any chat.

| Setting | What it does |
| --- | --- |
| Add models | Adds models from your ChatGPT plan, or from a server of your own such as Ollama or LM Studio. You can add them only on the computer that will use them |
| Added by you | The models you added. Select one to test it, rename it, replace its key, choose the Apps that show it, or remove it |
| Voice | The models for **Speech to text** and **Text to speech**, which plugins such as Dictation use |

## MCP servers

An MCP server gives your chats more tools. Turn each one on or off here, or remove it. To give RMA itself to another agent, see [rma-mcp](/reference/rma-mcp).

| Setting | What it does |
| --- | --- |
| Add a server | Runs a local command, or connects to an address over HTTP or SSE. It can serve all projects, one project privately, or one project for everyone who uses its Git repository |

**Warning:** a local command runs as you, with your user account's full rights. Add only servers that you trust.

## Plugins

The settings of each installed plugin. A page appears here when you install a plugin that has settings. A saved secret is never shown again: you can only replace it or clear it. [Plugins](/learn/plugins) says how to choose them.

## Browser

RMA has a browser of its own, which agents can use too. Desktop app only.

### Browsing & privacy

| Setting | What it does |
| --- | --- |
| Open links in | Where links in chats open: **Default browser** or **Built-in browser**. Default: the default browser |
| Search engine | Google, DuckDuckGo, Bing, Brave Search or Startpage. Default: Google |
| On startup | **Continue where you left off**, or **Open the new tab page**. Private tabs never come back. Default: continue |
| Show bookmarks bar | On every page, or only on the new tab page. Default: every page |
| Import from another browser | Copies bookmarks and history from Chrome, Edge, Brave, Firefox or Safari. It never reads passwords, sign-ins or site data |
| Give every chat my tabs and browser tools | Lets every chat see your open tabs and use the browser. When it is off, only chats that already used the browser can. Default: off |
| Block ads and trackers | Works once you also pick a filter list. Default: off |
| Filter lists | The lists to block with. Default: none |
| Sites allowed to show ads | Nothing is blocked on these sites |
| Site permissions | What you allowed or refused each site, such as the camera. **Reset** makes the site ask again |

### Data & downloads

| Setting | What it does |
| --- | --- |
| Bookmarks | **Clear bookmarks** removes them all. With Cloud, bookmarks follow your account to your other devices |
| History | **Clear history** empties it. It stays on this computer, and private tabs are never recorded |
| Cookies and site data | Shared by every tab. To clear one site, use the browser's own menu |
| Downloads | **Show the last one** opens the folder of the last download |
| Clear browsing data | Clears history over a time you choose, and the cookies, site data and cached files of every site. It signs you out of those sites |

## Other assistants

Lets an assistant such as Claude or ChatGPT work on this computer through a link. Desktop app only. Read [what that opens](/learn/what-others-can-see#assistants-from-outside-cloud-mcp-and-machine-mcp) first.

**Warning:** this starts with full access. An assistant can then run any command that you could run yourself. Lower **Access** if you don't want that.

| Setting | What it does |
| --- | --- |
| Let other assistants use this computer | Makes the link. The computer has to be on, with RMA open. Default: off |
| Access | **Read files**, **Read and edit files**, or **Everything, including commands**. Default: everything |
| Start folder | Where assistants begin. It isn't a limit: they can open other folders |
| Connected assistants | Who has signed in. **Disconnect** stops an assistant and its commands |
| Running commands | What runs at this moment, with a way to stop it |
| Recent activity | What assistants did, with file changes that you can undo |
| New link | Replaces the link. The old one stops at once, and every assistant needs the new one |

## Connected apps

Programs on your computers that use RMA through `rma-mcp`, such as Cursor or Claude Code in a terminal. One can do nothing until you [allow it](/reference/rma-mcp#allow-it-in-rma). The list also shows your other computers that are online.

| Setting | What it does |
| --- | --- |
| Apps that use RMA | Every app that asked, what you allowed it and when it last used RMA. **Review** answers one that waits. **Change** turns single permissions on or off. **Remove** takes an app off the list, so that it has to ask again |

## About

| Setting | What it does |
| --- | --- |
| RMA | The version of RMA and of its background service |
| Updates | **Check now** looks for a newer version. RMA installs it when you say so. If you got RMA from Google Play, the store updates it |
| Look for updates automatically | Looks when RMA starts and every 2 hours. Installing still waits for you |
| First-run steps | Shows the first steps again. Your chats stay |

### Diagnostics

| Setting | What it does |
| --- | --- |
| Connected | Whether this window reaches the background service that runs your chats. **Forget** drops the saved address and key, and keeps your chats |
| Connect by address | Connects to an RMA service that you run yourself, by its address and access key |
| Restart the background service | Stops running chats and starts the service again. You can resume the chats |
| Chats on record | How many chats the service keeps |
| Service address | The local address of the service, and its data folder |
| Support diagnostics | **Copy** or **Download JSON** for a bug report. It holds versions, the state of your Apps and counts, and no keys, paths or chats |
| State backup | **Back up** saves a copy of RMA's state file in the data folder |

## Week in review

These two are in **Metrics**, not in Settings. The search in Settings finds them.

| Setting | What it does |
| --- | --- |
| Keep a weekly history | Counts your turns and keeps the names of your project folders for 12 weeks, on this computer. It keeps no prompts, commands or files. Default: on |
| Clear history | Removes what was kept |
