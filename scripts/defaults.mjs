// Compares every default on the Settings page with the line of the release that
// sets it. A line that changed or moved stops the build, so that a person reads
// it again and corrects the page, this list, or both.
import { readFileSync } from 'node:fs'
import { source, tag } from './release.mjs'

const TEAM = ['daemon/crates/openremote-daemon/src/supervisor/team.rs', 'impl Default for TeamSettings']
const PREFS = ['src/settings.js', 'export function loadPrefs()']
const BROWSER = ['src/browser-prefs.js', 'export const BROWSER_DEFAULTS']
const ISLAND = ['src/features/island/island-ipc.js', 'export const DEFAULT_PREFS']
const FOCUS = ['src-tauri/src/features/focus/session.rs', 'impl Default for Preferences']
const MACHINE = 'daemon/crates/openremote-daemon/src/features/machine_mcp/settings.rs'
const BLOCKING = 'daemon/crates/openremote-daemon/src/browser/store.rs'

// Tab, setting, the default as the page says it, and where the release sets it:
// a file, where to start reading in it, and the code. Reading stops at the end
// of that function or list.
const DEFAULTS = [
  ['Appearance', 'Color theme', 'dark', ...PREFS, "? raw.appearance : 'dark'"],
  ['Appearance', 'Density', 'comfortable', ...PREFS, "? raw.density : 'comfortable'"],
  ['Appearance', 'Reduce motion', 'off', ...PREFS, 'reduce_motion: reduce === true'],
  ['Appearance', 'Privacy mode', 'off', ...PREFS, 'privacy_mode: raw.privacy_mode === true'],
  ['Sidebar', 'Use inline sidebar search', 'off', ...PREFS, "raw.sidebar_search === 'inline' ? 'inline' : 'palette'"],
  ['Sidebar', 'Sidebar shortcuts', 'Bots, Board, Automations, Skills & Plugins, Machines', 'src/sidebar-tools.js', 'export const DEFAULT_SHORTCUTS', "['bots', 'board', 'automations', 'skills', 'machines']"],
  ['Startup & window', 'New chats start with', 'what you used last', 'src/new-chat-start.js', 'export function migrateStart', "mode: star || changed ? 'same' : 'last'"],
  ['Startup & window', 'Keep running in the tray', 'on if the computer hosts chats for your other devices', 'src-tauri/src/tray.rs', 'pub fn effective', 'self.keep_running.unwrap_or(self.machine)'],
  ['Startup & window', 'Keep above other windows', 'off', 'src-tauri/src/window_prefs.rs', 'Default, Deserialize, Serialize)]', 'pub struct WindowPrefs { #[serde(default)] pub keep_above: bool'],
  ['Notifications', 'Volume', '60%', 'src/features/sounds/store.js', 'export const DEFAULT_VOLUME', 'DEFAULT_VOLUME = 0.12 export const MAX_VOLUME = 0.2'],
  ['Notifications', 'Use quiet hours', 'off', 'src/features/notify/prefs.js', 'export const QUIET_DEFAULT', 'on: false'],
  ['Notifications', 'Quiet between', '22:00 to 08:00', 'src/features/notify/prefs.js', 'export const QUIET_DEFAULT', 'from: 22 * 60, to: 8 * 60'],
  ['Island', 'Show the island', 'off', ...ISLAND, 'enabled: false'],
  ['Island', 'Position', 'top centre', ...ISLAND, "position: 'top'"],
  ['Island', 'Show on', 'the main display', ...ISLAND, "display: 'primary'"],
  ['Island', 'Main App', 'Claude Code', ...ISLAND, "mainApp: 'app:claude'"],
  ['Island', 'Open on hover', 'off', ...ISLAND, 'openOnHover: false'],
  ['Island', 'Clicking a chat opens it', 'off', ...ISLAND, 'clickOpens: false'],
  ['Island', 'When folded, show', 'companion', ...ISLAND, "foldedStyle: 'companion'"],
  ['Island', 'Show the clock in the compact island', 'off', ...ISLAND, 'compactClock: false'],
  ['Island', 'Fold away after', '3', ...ISLAND, 'foldAwayMinutes: 3,'],
  ['Island', 'Auto-fold after', '15', ...ISLAND, 'autoFoldSeconds: 15,'],
  ['Island', 'Shortcut to open the island', 'none', 'src/shortcuts.js', "id: 'island-toggle'", "label: 'Open or close the island', keys: null"],
  ['Island', 'Shortcut to start a new chat', 'none', 'src/shortcuts.js', "id: 'island-new'", "label: 'New chat in the island', keys: null"],
  ['Island', 'App usage in the compact island', 'off', ...ISLAND, 'usageCompact: false'],
  ['Island', 'Gauge and folded line show', 'Claude Code', ...ISLAND, "usageApp: 'claude'"],
  ['Island', 'App usage in the tray menu', 'off', ...ISLAND, 'usageTray: false'],
  ['Focus timer', 'Work length', '25', ...FOCUS, 'work_minutes: 25,'],
  ['Focus timer', 'Rest length', '5', ...FOCUS, 'rest_minutes: 5,'],
  ['Chats & projects', 'Ask before moving a chat', 'on', ...PREFS, 'ask_move_chat: raw.ask_move_chat !== false'],
  ['Apps', "Use Apps without RMA's tools", 'off', 'daemon/crates/openremote-core/src/model.rs', 'pub enum IntegrationLevel', '#[default] #[serde(alias = "ultra")] Standard'],
  ['Apps', 'Open sign-in pages automatically', 'off', ...PREFS, 'open_sign_in_pages: raw.open_sign_in_pages === true'],
  ['Worker chats', 'Let chats start worker chats', 'on', ...TEAM, 'tools: true,'],
  ['Worker chats', 'Worker levels', '2', ...TEAM, 'max_depth: 2,'],
  ['Worker chats', 'Workers per agent', '4', ...TEAM, 'max_children: 4,'],
  ['Worker chats', 'Workers per team', '8', ...TEAM, 'max_live: 8,'],
  ['Worker chats', 'Default worker workspace', 'shared folder', TEAM[0], 'fn default_workspace_mode', '"inherit".to_string()'],
  ['Worker chats', 'Stop workers with their lead', 'on', ...TEAM, 'stop_with_lead: true,'],
  ['Worker chats', 'Allow messages between workers', 'off', ...TEAM, 'sideways: false,'],
  ['Worker chats', 'Compact agent tools', 'on', ...TEAM, 'compact_tools: true,'],
  ['Worker chats', 'Apps workers may use', 'every installed App', ...TEAM, 'harnesses: Vec::new(),'],
  ['Worker chats', 'Worker permissions', 'the same as the main chat', ...TEAM, 'permissions: BTreeMap::new(),'],
  ['Browser', 'Open links in', 'the default browser', ...PREFS, "? raw.open_links_in : 'external'"],
  ['Browser', 'Search engine', 'Google', ...BROWSER, "search: 'google'"],
  ['Browser', 'On startup', 'continue', ...BROWSER, "startup: 'continue'"],
  ['Browser', 'Show bookmarks bar', 'every page', ...BROWSER, 'bookmarks_bar: true'],
  ['Browser', 'Give every chat my tabs and browser tools', 'off', ...BROWSER, 'agent_tabs: false'],
  ['Browser', 'Block ads and trackers', 'off', BLOCKING, 'pub fn adblock_on', 'and_then(Value::as_bool) == Some(true)'],
  ['Browser', 'Filter lists', 'none', BLOCKING, 'pub fn adblock_lists', '.unwrap_or_default()'],
  ['Other assistants', 'Let other assistants use this computer', 'off', MACHINE, 'impl Default for Settings', 'enabled: false,'],
  ['Other assistants', 'Access', 'everything', MACHINE, 'fn everything()', 'Access::Full'],
  ['Week in review', 'Keep a weekly history', 'on', 'daemon/crates/openremote-recap/src/model.rs', 'impl Default for Prefs', 'enabled: true,'],
]

// What the page says in words, outside the tables.
const SENTENCES = [
  ['every switch starts on', 'src/features/notify/prefs.js', 'export const CHANNEL_DEFAULTS', 'toast: true, os: true'],
  ['every switch starts on', 'src/features/sounds/store.js', 'return Object.freeze({', 'on: stored?.on !== false'],
  ['this starts with full access', MACHINE, 'impl Default for Settings', 'access: everything(),'],
]

const plain = (text) => text.replace(/\s+/g, ' ')

async function sets(path, start, code) {
  const text = readFileSync(await source(path), 'utf8').replaceAll('\r\n', '\n')
  const at = text.indexOf(start)
  if (at < 0) return false
  const rest = text.slice(at)
  const end = rest.search(/\n(?: {4})?\}/) // The end of a function, or of one inside an impl.
  return plain(rest.slice(0, end < 0 ? undefined : end)).includes(code)
}

export async function defaults(page, tabs, problem) {
  const text = [...tabs.values()].join('\n')
  const said = []
  for (const [tab, part] of tabs) {
    for (const line of part.split('\n')) {
      const value = line.match(/Default: (.*?)(?:\. [A-Z].*)? \|$/)?.[1]
      if (value) said.push([tab, line.slice(2).split(' | ')[0], value])
      else if (line.includes('Default:')) problem(page, `has a default that can't be read: ${line}`)
    }
  }
  for (const [tab, name, value] of said) {
    const known = DEFAULTS.find(([t, n]) => t === tab && n === name)
    if (!known) problem(page, `gives a default for ${name} that scripts/defaults.mjs doesn't check`)
    else if (known[2] !== value) problem(page, `says that ${name} starts as "${value}", and scripts/defaults.mjs says "${known[2]}"`)
  }
  await Promise.all(DEFAULTS.map(async ([tab, name, value, ...where]) => {
    if (!said.some(([t, n]) => t === tab && n === name)) problem(page, `gives no default for ${name}, which starts as "${value}"`)
    if (!await sets(...where)) problem(page, `may have an old default for ${name}: ${where[0]} in ${tag} no longer has ${where[2]}`)
  }))
  await Promise.all(SENTENCES.map(async ([sentence, ...where]) => {
    if (!text.includes(sentence)) problem(page, `no longer says "${sentence}": correct scripts/defaults.mjs`)
    if (!await sets(...where)) problem(page, `may be wrong where it says "${sentence}": ${where[0]} in ${tag} no longer has ${where[2]}`)
  }))
}
