// Compares the pages about the RMA window with the released app: every tab and
// row of Settings, every keyboard shortcut and every slash command of RMA.
//   node scripts/app.mjs   print the shortcut tables of the release
import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defaults } from './defaults.mjs'
import { app, tag } from './release.mjs'

// Where the search in Settings calls a row something else than its page does.
const SHOWN = {
  'notify-cards': 'Card',
  'notify-system': 'Desktop',
  'notify-quiet-from': 'Quiet between',
  'notify-quiet-to': 'Quiet between',
  'sounds-on': 'Sound',
  'models-manage': 'Added by you',
  'voice-servers': 'Voice',
  'browser-downloads-open': 'Show the last one',
  'install-version': 'RMA',
  'install-updates-play': 'Updates',
  'daemon-connection': 'Connected',
  'recap-clear': 'Clear history',
  'keyboard-stale': 'Saved',
}

const NAMES = { Alt: { mac: 'Option' }, Mod: { mac: 'Command', other: 'Ctrl' } }
const keys = (combo, system) => combo?.replace(/(Mod|Alt)(?=\+)/g, (m) => NAMES[m][system] ?? m) ?? 'None'

// The rows of a group, as the page has them. Actions numbered 1 to 9 are one row.
export function rows(shortcuts, group) {
  const out = []
  for (const { id, label } of shortcuts.CATALOG.filter((a) => a.group === group)) {
    const nth = label.match(/ (\d)$/)?.[1]
    if (nth && nth !== '1') { out.at(-1).last = nth; continue }
    out.push({ label, other: keys(shortcuts.defaultKey(id, false), 'other'), mac: keys(shortcuts.defaultKey(id, true), 'mac') })
  }
  return out.map(({ label, other, mac, last }) => `| ${[label, other, mac].map((c) => (last ? `${c} to ${last}` : c)).join(' | ')} |`)
}

// The text under each heading of a level, up to the next heading of that level or a higher one.
const parts = (text, level) => new Map(text.split(new RegExp(`\\n(?=#{1,${level}} )`)).filter((p) => p.startsWith(`${'#'.repeat(level)} `)).map((p) => {
  const [first, ...rest] = p.split('\n')
  return [first.slice(level + 1), rest.join('\n')]
}))
const table = (text) => text.split('\n').filter((l) => /^\| /.test(l) && !/^\| ---/.test(l)).slice(1)
const missing = (a, b) => a.filter((x) => !b.includes(x))

export async function theApp(pages, problem) {
  const { settings, shortcuts, commands, appPages, folder } = await app()

  {
    const page = '/reference/shortcuts'
    const groups = parts(pages.get(page), 2)
    for (const { id, label } of shortcuts.GROUPS) {
      const [ours, theirs] = [table(groups.get(label) ?? ''), rows(shortcuts, id)]
      for (const row of missing(theirs, ours)) problem(page, `does not have this row under ${label}, which is in ${tag}: ${row}`)
      for (const row of missing(ours, theirs)) problem(page, `has this row under ${label}, which is not in ${tag}: ${row}`)
    }
  }

  {
    const page = '/reference/slash-commands'
    const ours = [...(parts(pages.get(page), 2).get('RMA\'s commands') ?? '').matchAll(/^\| `\/(\w+)/gm)].map((m) => m[1])
    const theirs = commands.map((c) => c.name)
    for (const name of missing(theirs, ours)) problem(page, `does not describe /${name}, which is in ${tag}`)
    for (const name of missing(ours, theirs)) problem(page, `describes /${name}, which is not in ${tag}`)
  }

  const page = '/reference/settings'
  const text = pages.get(page)
  const tabs = parts(text, 2)
  const labels = settings.SETTING_GROUPS.map((g) => g.label)
  for (const label of missing(labels, [...tabs.keys()])) problem(page, `does not have the tab ${label}, which is in ${tag}`)
  for (const label of missing([...tabs.keys()], [...labels, 'Week in review'])) problem(page, `has the tab ${label}, which is not in ${tag}`)
  const shortcutsPage = pages.get('/reference/shortcuts')
  for (const { key, section, view, label } of settings.SETTINGS_ENTRIES) {
    if (key === section) continue // A page itself, found by its name.
    const name = (SHOWN[key] ?? label).replaceAll('’', '\'')
    let where = shortcutsPage
    if (view) where = tabs.get('Week in review')
    else if (section !== 'keyboard') {
      const at = settings.SECTIONS.find((s) => s.id === section)
      const tab = tabs.get(settings.SETTING_GROUPS.find((g) => g.id === at.group)?.label) ?? ''
      // A row with another name can also stand in another part of its tab.
      where = SHOWN[key] ? tab : parts(`\n${tab}`, 3).get(at.label) ?? tab.split('\n### ')[0]
    }
    if (section === 'keyboard' && !['keyboard-stale', 'keyboard-reset'].includes(key)) continue // Compared above, with their keys.
    if (!where?.includes(`| ${name} |`) && !where?.includes(`**${name}**`)) problem(where === shortcutsPage ? '/reference/shortcuts' : page, `does not describe ${name}, which is in ${tag}`)
  }
  // The options of an App, by group. A fold counts as one, and is named without what is in it.
  const options = tabs.get('Apps') ?? ''
  for (const [id, groups] of Object.entries(appPages)) {
    const line = options.split('\n').find((l) => l.toLowerCase().startsWith(`| ${id === 'pi' ? 'pi agent' : id} |`)) ?? ''
    const ours = [...line.matchAll(/\*\*([^*]+?)[:.]\*\*([^*]*)/g)].map(([, title, rows]) => [title, rows.trim().replace(/(\.| \|)$/, '')].join(': '))
    const theirs = groups.map((g) => (g.kind === 'providers' ? 'Providers: ' : `${g.title}: ${g.rows.map((r) => r.label).join(', ')}`))
    for (const group of missing(theirs, ours)) problem(page, `does not have these options for the App ${id}, which are in ${tag}: ${group}`)
    for (const group of missing(ours, theirs)) problem(page, `has these options for the App ${id}, which are not in ${tag}: ${group}`)
  }

  await defaults(page, tabs, problem)

  // Each row the page names is written on a screen of the release.
  const screens = readdirSync(join(folder, 'src'), { recursive: true }).map(String)
    .filter((f) => /\.jsx?$/.test(f) && !/\.test\./.test(f))
    .map((f) => readFileSync(join(folder, 'src', f), 'utf8')).join('\n').replaceAll('&apos;', '\'').replaceAll('’', '\'')
  for (const part of tabs.values()) {
    for (const row of part.split('\n| App | Options |')[0].split('\n').filter((l) => /^\| (?!---|Setting \|)/.test(l))) {
      const name = row.slice(2).split(' | ')[0].replaceAll('’', '\'')
      if (!screens.includes(name)) problem(page, `describes ${name}, which is not in ${tag}`)
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { shortcuts } = await app()
  for (const { id, label } of shortcuts.GROUPS) console.log(`## ${label}\n\n| Action | Windows and Linux | Mac |\n| --- | --- | --- |\n${rows(shortcuts, id).join('\n')}\n`)
}
