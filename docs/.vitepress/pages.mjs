// The page map. The sidebar, the breadcrumb data and llms.txt all come from here,
// so a page is added in one place.
export const sections = [
  { text: 'Start', items: [
    { text: 'Run your first chat', link: '/start/first-chat' },
    { text: 'Use RMA from your phone or browser', link: '/start/phone-or-browser' },
    { text: 'Add a Linux server', link: '/start/linux-server' },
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

export const site = 'https://docs.rma.sh'

export const sectionOf = (link) => sections.find((s) => s.items.some((i) => i.link === link))
