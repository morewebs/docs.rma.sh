// Runs after `npm run build` and fails when a page says something the released
// RMA does not, or when an address that people may have saved stopped working.
//   node scripts/check.mjs          check
//   node scripts/check.mjs --urls   add the present pages and anchors to urls.json
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { sections, site } from '../docs/.vitepress/pages.mjs'
import { theApp } from './app.mjs'
import { developer } from './developer.mjs'
import { apps, commands, tag } from './release.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const docs = join(root, 'docs')
const dist = join(docs, '.vitepress', 'dist')
const json = (name) => JSON.parse(readFileSync(join(root, name), 'utf8'))
const problems = []
const problem = (where, what) => problems.push(`${where}: ${what}`)

const links = ['/', ...sections.flatMap((s) => s.items.map((i) => i.link))]
const read = (link) => readFileSync(join(docs, link === '/' ? 'index.md' : `${link}.md`), 'utf8').replaceAll('\r\n', '\n')
const pages = new Map(links.map((link) => [link, read(link)]))

// Every Markdown file is in the sidebar.
for (const file of readdirSync(docs, { recursive: true })) {
  const link = `/${String(file).replaceAll('\\', '/')}`
  if (!link.endsWith('.md') || link.startsWith('/.vitepress') || link.startsWith('/public')) continue
  if (!pages.has(link.replace(/(index)?\.md$/, ''))) problem(link, 'is not in docs/.vitepress/pages.mjs')
}

// 1. Links and anchors in the built pages.
const built = new Map()
const html = (link) => {
  if (!built.has(link)) {
    const file = join(dist, link === '/' ? 'index.html' : `${link}.html`)
    built.set(link, existsSync(file) ? readFileSync(file, 'utf8') : null)
  }
  return built.get(link)
}
const ids = (link) => new Set([...(html(link) ?? '').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
for (const link of links) {
  if (!html(link)) { problem(link, 'was not built. Run npm run build first'); continue }
  for (const [, raw] of html(link).matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&'), site + link)
    if (url.origin !== site) continue
    const path = decodeURIComponent(url.pathname)
    const isPage = html(path)
    if (!isPage && !existsSync(join(dist, path))) problem(link, `links to ${path}, which does not exist`)
    else if (isPage && url.hash && !ids(path).has(decodeURIComponent(url.hash.slice(1)))) problem(link, `links to ${path}${url.hash}, and that heading does not exist`)
  }
  const image = html(link).match(/property="og:image" content="([^"]+)"/)?.[1]
  if (!image || !existsSync(join(dist, new URL(image).pathname))) problem(link, `has no social image. Run npm run social`)
}

// 2. The Apps are the ones in the release, spelled the same.
{
  const page = '/reference/apps'
  const text = pages.get(page)
  const listed = [...text.split('\n## ')[0].matchAll(/^\| \[([^\]]+)\]\(#[^)]+\)(, beta)? \| `([^`]+)` \|$/gm)].map(([, name, beta, id]) => ({ id, name, beta: !!beta }))
  const released = await apps()
  const say = (a) => `${a.name} (${a.id}${a.beta ? ', beta' : ''})`
  const [ours, theirs] = [listed.map(say), released.map(say)]
  for (const a of theirs) if (!ours.includes(a)) problem(page, `does not list ${a}, which is in ${tag}`)
  for (const a of ours) if (!theirs.includes(a)) problem(page, `lists ${a}, which is not in ${tag}`)
  for (const a of released) if (!text.includes(`\n## ${a.name}\n`)) problem(page, `has no section for ${a.name}`)
}

// 3. rma-cli: every command and option is on its page, and no page uses one that does not exist.
{
  const page = '/reference/rma-cli'
  const tree = await commands()
  const everywhere = new Set([...tree.flags, 'version'])
  const find = (words) => {
    let node = tree
    const path = []
    for (const word of words) {
      const name = node.commands[word] ? word : node.aliases[word]
      if (!name) break
      node = node.commands[name]
      path.push(name)
    }
    return { node, rest: words.slice(path.length) }
  }
  const flagsIn = (text) => [...text.matchAll(/(?<![\w-])--([a-z][a-z0-9-]*)/g)].map((m) => m[1])

  // What the page says about each command: its own row, or the table that names it.
  const said = new Map()
  const add = (path, text) => said.set(path, `${said.get(path) ?? ''}\n${text}`)
  let table = null
  for (const line of pages.get(page).split('\n')) {
    const heading = line.match(/^## rma-cli (.+)$/)
    const options = line.match(/^Options of `rma-cli ([^`]+)`:$/)
    if (heading) table = heading[1]
    else if (/^#/.test(line)) table = null
    else if (options) table = options[1]
    const row = line.match(/^\| `rma-cli ([^`]+)`/)
    if (row) add(find(row[1].split(' ')).node.path, line)
    else if (table && /^\| `--/.test(line)) add(table, line)
  }
  const visit = (node) => {
    const children = Object.values(node.commands)
    if (children.length) return children.forEach(visit)
    const text = said.get(node.path)
    if (!text) return problem(page, `does not describe rma-cli ${node.path}`)
    const own = node.flags.filter((f) => !everywhere.has(f))
    const json = /[Tt]akes JSON/.test(text)
    const written = flagsIn(text)
    for (const flag of own) {
      if (written.includes(flag)) continue
      if (json && (flag === 'json-body' || flag === 'file')) continue
      if (node.path.startsWith('team ') && flag === 'chat') continue // Said once, above the table.
      problem(page, `does not mention --${flag} of rma-cli ${node.path}`)
    }
    if (json && !own.includes('json-body') && !own.includes('file')) problem(page, `says that rma-cli ${node.path} takes JSON, and it does not`)
    for (const flag of written) if (!node.flags.includes(flag) && !everywhere.has(flag)) problem(page, `gives rma-cli ${node.path} the option --${flag}, which it does not have`)
  }
  visit(tree)
  for (const flag of tree.flags) if (!flagsIn(pages.get(page)).includes(flag)) problem(page, `does not mention --${flag}`)

  for (const [link, text] of pages) {
    const code = [...text.matchAll(/^ *```[^\n]*\n([\s\S]*?)^ *```/gm)].flatMap((m) => m[1].split('\n'))
    const inline = [...text.replace(/^ *```[\s\S]*?^ *```/gm, '').matchAll(/`([^`\n]+)`/g)].map((m) => m[1])
    for (const line of [...code, ...inline]) {
      for (const [, call] of line.matchAll(/(?:^|[\s(|;&])rma-cli(?:\.exe)?((?: +(?:"[^"]*"|'[^']*'|[^\s|;&)]+))*)/g)) {
        const bare = call.replace(/"[^"]*"|'[^']*'/g, 'TEXT').trim()
        const words = bare.split(/ +/).filter(Boolean)
        const start = words.findIndex((w) => !w.startsWith('-'))
        const { node, rest } = find(start < 0 ? [] : words.slice(start))
        const next = rest.find((w) => !w.startsWith('-'))
        if (Object.keys(node.commands).length && next && /^[a-z][\w-]*$/.test(next)) problem(link, `uses rma-cli ${node.path} ${next}, which does not exist`.replace('  ', ' '))
        for (const flag of flagsIn(bare)) if (!node.flags.includes(flag) && flag !== 'version') problem(link, `uses --${flag} with rma-cli ${node.path}, which does not have it`)
      }
    }
  }
}

// The pages for developers: rma-mcp, the HTTP API, the SDK and plugins.
await developer(pages, problem)

// The pages about the window: settings, keyboard shortcuts and slash commands.
await theApp(pages, problem)

// 4. No address that was ever published stops working.
{
  const redirects = json('redirects.json')
  const known = existsSync(join(root, 'urls.json')) ? json('urls.json') : {}
  const headings = (link) => [...html(link).matchAll(/<h[2-6] id="([^"]+)"/g)].map((m) => m[1])
  if (process.argv.includes('--urls')) {
    for (const link of links) known[link] = [...new Set([...(known[link] ?? []), ...headings(link)])]
    writeFileSync(join(root, 'urls.json'), `${JSON.stringify(known, null, 1)}\n`)
  }
  for (const [link, anchors] of Object.entries(known)) {
    if (!pages.has(link)) {
      if (!redirects[link]) problem('urls.json', `${link} is gone. Name its new address in redirects.json`)
      continue
    }
    for (const id of anchors) if (!ids(link).has(id)) problem(link, `the heading #${id} is gone. Keep it with <a id="${id}"></a>`)
  }
  for (const link of links) {
    if (!known[link] || headings(link).some((id) => !known[link].includes(id))) problem(link, 'has an address that urls.json does not. Run npm run urls')
  }
  for (const [from, to] of Object.entries(redirects)) {
    const [path, id] = to.split('#')
    if (!pages.has(path) || (id && !ids(path).has(id))) problem('redirects.json', `${from} points to ${to}, which does not exist`)
    if (pages.has(from)) problem('redirects.json', `${from} is a page and a redirect`)
  }
}

// 5. The old name appears only where a file, service, package or variable still has it.
const STILL = [/~\/\.openremote\b/g, /\bopenremote\.service\b/g, /\bspace\.moreweb\.openremote\b/g, /\bOPENREMOTE_[A-Z_]+\b/g,
  /`openremote`, RMA's earlier name/g,
  // Names that programs written for RMA have to use.
  /\bopenremote\.json\b/g, /\bwindow\.openremote\b/g, /\bopenremote\.(?:version|plugin|place|view|program|composer|settings|fetch|haptic)\b/g,
  /\.openremote\/plugin(?:s|-data)\b/g, /\bmcp__openremote__/g, /\bmetadata\.openremote\b/g, /"metadata": \{ "openremote":/g, /"openremote": "\d/g,
  /\bX-OpenRemote-Webhook-Key\b/g, /\bOpenRemote(?:Client|Error)\b/g, /the module `openremote`/g, /`openremote` is the version/g, /\\\.openremote\\/g,
  // Where npx keeps the programs it downloads.
  /[\\/]moreweb[\\/]openremote`/g]
for (const [link, text] of pages) {
  const rest = STILL.reduce((t, name) => t.replace(name, ''), text)
  for (const [found] of rest.matchAll(/open ?remote\w*/gi)) problem(link, `says ${found}. The product is called RMA`)
}

if (problems.length) {
  console.error(`${problems.join('\n')}\n\n${problems.length} problem${problems.length === 1 ? '' : 's'}`)
  process.exit(1)
}
console.log(`${links.length} pages agree with RMA ${tag}.`)
