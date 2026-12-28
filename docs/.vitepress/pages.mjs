// The page map. The sidebar, the breadcrumb data and llms.txt all come from here,
// so a page is added in one place.
export const sections = [
  { text: 'Start', items: [
    { text: 'Run your first chat', link: '/start/first-chat' },
    { text: 'Use RMA from your phone or browser', link: '/start/phone-or-browser' },
    { text: 'Add a Linux server', link: '/start/linux-server' },
    { text: 'Control RMA from the terminal', link: '/start/terminal' },
  ] },
  { text: 'Learn', items: [
    { text: 'Why RMA', link: '/learn/why-rma' },
    { text: 'Machines, Apps and chats', link: '/learn/machines-apps-chats' },
    { text: 'Approvals', link: '/learn/approvals' },
    { text: 'Worktrees and changes', link: '/learn/worktrees-and-changes' },
    { text: 'Agent teams', link: '/learn/agent-teams' },
    { text: 'Local and Cloud', link: '/learn/local-and-cloud' },
    { text: 'What others can see and do', link: '/learn/what-others-can-see' },
    { text: 'Work that runs without you', link: '/learn/work-without-you' },
  ] },
  { text: 'Fix a problem', items: [
    { text: 'Windows or macOS blocks RMA', link: '/guides/first-open-blocked' },
    { text: 'An App is missing or signed out', link: '/guides/app-missing-or-signed-out' },
    { text: 'A machine shows as offline', link: '/guides/machine-offline' },
    { text: 'A chat stopped', link: '/guides/chat-stopped' },
  ] },
  { text: 'Reference', items: [
    { text: 'Apps', link: '/reference/apps' },
    { text: 'rma-cli', link: '/reference/rma-cli' },
  ] },
]

export const site = 'https://docs.rma.sh'

export const sectionOf = (link) => sections.find((s) => s.items.some((i) => i.link === link))
