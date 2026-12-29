// The page map. The sidebar, the breadcrumb data and llms.txt all come from here,
// so a page is added in one place.
export const sections = [
  { text: 'Start', items: [
    { text: 'Run your first chat', link: '/start/first-chat' },
    { text: 'Use RMA from your phone or browser', link: '/start/phone-or-browser' },
    { text: 'Add a Linux server', link: '/start/linux-server' },
    { text: 'Add a server or another computer', link: '/start/add-machine' },
    { text: 'Control RMA from the terminal', link: '/start/terminal' },
    { text: 'Build your first plugin', link: '/start/first-plugin' },
  ] },
  { text: 'Learn', items: [
    { text: 'Why RMA', link: '/learn/why-rma' },
    { text: 'Machines, Apps and chats', link: '/learn/machines-apps-chats' },
    { text: 'Approvals', link: '/learn/approvals' },
    { text: 'Worktrees and changes', link: '/learn/worktrees-and-changes' },
    { text: 'Agent teams', link: '/learn/agent-teams' },
    { text: 'Local and Cloud', link: '/learn/local-and-cloud' },
    { text: 'Teams and shared chats', link: '/learn/teams' },
    { text: 'What others can see and do', link: '/learn/what-others-can-see' },
    { text: 'Work that runs without you', link: '/learn/work-without-you' },
    { text: 'Plugins', link: '/learn/plugins' },
  ] },
  { text: 'Guides', items: [
    { text: 'Switch to another App in a chat', link: '/guides/switch-app', group: 'Chats' },
    { text: 'Send one prompt to several Apps', link: '/guides/compare-apps', group: 'Chats' },
    { text: 'Undo what an agent changed', link: '/guides/undo-changes', group: 'Chats' },
    { text: 'Turn a chat into a pull request', link: '/guides/pull-request', group: 'Chats' },
    { text: 'Start a Codex worker from Claude Code', link: '/guides/codex-worker', group: 'Teams of agents' },
    { text: 'Stop or clean up a worker', link: '/guides/stop-workers', group: 'Teams of agents' },
    { text: 'Use a work and a personal account', link: '/guides/two-accounts', group: 'Accounts and models' },
    { text: 'Use a local model or your own server', link: '/guides/own-models', group: 'Accounts and models' },
    { text: 'Add an agent that isn\'t built in', link: '/guides/add-acp-agent', group: 'Accounts and models' },
    { text: 'Work with files on any machine', link: '/guides/machine-files', group: 'Devices' },
    { text: 'Open a terminal or a site on a machine', link: '/guides/machine-terminal', group: 'Devices' },
    { text: 'Move a chat to another machine', link: '/guides/move-chat', group: 'Devices' },
    { text: 'Update RMA on your machines', link: '/guides/update-machines', group: 'Devices' },
    { text: 'Pair a phone without an account', link: '/guides/pair-phone', group: 'Devices' },
    { text: 'Remove a lost or old device', link: '/guides/remove-device', group: 'Devices' },
    { text: 'Let Claude or ChatGPT use your computer', link: '/guides/assistant-on-your-computer', group: 'Assistants' },
    { text: 'Connect an assistant to your RMA chats', link: '/guides/assistant-for-your-chats', group: 'Assistants' },
    { text: 'Run a prompt on a schedule', link: '/guides/schedule', group: 'Automation' },
    { text: 'Start a chat from a webhook', link: '/guides/webhook', group: 'Automation' },
    { text: 'Set up a bot', link: '/guides/set-up-a-bot', group: 'Automation' },
    { text: 'Install a plugin', link: '/guides/install-plugin', group: 'Plugins' },
    { text: 'Test a plugin before you release it', link: '/guides/test-a-plugin', group: 'Plugins' },
    { text: 'Publish a plugin marketplace', link: '/guides/publish-marketplace', group: 'Plugins' },
  ] },
  { text: 'Fix a problem', items: [
    { text: 'Windows or macOS blocks RMA', link: '/guides/first-open-blocked' },
    { text: 'An App is missing or signed out', link: '/guides/app-missing-or-signed-out' },
    { text: 'A machine shows as offline', link: '/guides/machine-offline' },
    { text: 'A chat stopped', link: '/guides/chat-stopped' },
  ] },
  { text: 'Reference', items: [
    { text: 'Apps', link: '/reference/apps' },
    { text: 'Settings', link: '/reference/settings' },
    { text: 'Keyboard shortcuts', link: '/reference/shortcuts' },
    { text: 'Slash commands', link: '/reference/slash-commands' },
    { text: 'rma-cli', link: '/reference/rma-cli' },
    { text: 'rma-mcp', link: '/reference/rma-mcp' },
    { text: 'JavaScript SDK', link: '/reference/sdk' },
    { text: 'HTTP API', link: '/reference/http-api' },
    { text: 'Plugin manifest and powers', link: '/reference/plugin-manifest' },
    { text: 'JavaScript plugins', link: '/reference/javascript-plugins' },
    { text: 'Process plugins', link: '/reference/process-plugins' },
    { text: 'WebAssembly plugins', link: '/reference/webassembly-plugins' },
    { text: 'App plugins', link: '/reference/app-plugins' },
  ] },
]

// The sidebar folds pages that name a group. The group of the open page is unfolded.
export const sidebar = sections.map(({ text, items }) => {
  const groups = [...new Set(items.map((i) => i.group).filter(Boolean))]
  if (!groups.length) return { text, items }
  return { text, items: groups.map((group) => ({ text: group, collapsed: true, items: items.filter((i) => i.group === group) })) }
})

export const site = 'https://docs.rma.sh'

export const sectionOf = (link) => sections.find((s) => s.items.some((i) => i.link === link))
