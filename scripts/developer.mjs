// Compares the pages for developers with the released rma-mcp, background
// service and SDK, and with the plugin checker and types of rma-sdk.
import { execFile } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { api, checker, client, clientTypes, mcp, source, tag } from './release.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const missing = (a, b) => [...new Set(a)].filter((x) => !new Set(b).has(x))
// The first cell of each table row under a heading, up to the next heading.
const under = (text, heading) => text.split(`\n${heading}\n`)[1]?.split(/\n#{1,6} /)[0]
const cells = (text) => [...(text ?? '').matchAll(/^\| (`.*?) \|/gm)].map((m) => m[1])
const words = (text) => [...text.replace(/^ *```[\s\S]*?^ *```/gm, '').matchAll(/`([^`\n]+)`/g)].map((m) => m[1])
const blocks = (text, languages) => [...text.matchAll(/^( *)```(\w+)\n([\s\S]*?)^ *```/gm)]
  .filter((m) => languages.includes(m[2]))
  .map((m) => m[3].split('\n').map((l) => l.slice(m[1].length)).join('\n'))

// The members of an interface or class in a .d.ts: 'chats.list', 'health'.
function members(text, start) {
  const body = text.slice(text.indexOf(start)).split('\n}')[0]
  const found = []
  let group = null
  for (const line of body.split('\n').slice(1)) {
    const open = line.match(/^ {2}readonly (\w+)\??: \{$/)
    if (open) group = open[1]
    else if (/^ {2}\};?$/.test(line)) group = null
    const own = line.match(group ? /^ {4}(\w+)\??[(<]/ : /^ {2}(?:readonly )?(\w+)\??[(<:]/)
    if (own && !open && own[1] !== 'constructor') found.push(group ? `${group}.${own[1]}` : own[1])
  }
  return found
}

export async function developer(pages, problem) {
  const compare = (page, what, ours, theirs, where = tag) => {
    for (const x of missing(theirs, ours)) problem(page, `does not describe ${what} ${x}, which is in ${where}`)
    for (const x of missing(ours, theirs)) problem(page, `describes ${what} ${x}, which is not in ${where}`)
  }
  await Promise.all([
    (async () => {
      const page = '/reference/rma-mcp'
      const text = pages.get(page)
      const released = await mcp()
      const names = (part) => [...part.matchAll(/^### (rma_\w+)$/gm)].map((m) => m[1])
      const [first, others] = [text.split('\n## Core tools\n')[1].split('\n## ')[0], text.split('\n## Other tools\n')[1]]
      compare(page, 'the core tool', names(first), released.core)
      compare(page, 'the tool', names(first + others), released.tools.map((t) => t.name))
      compare(page, 'the option', cells(under(text, '## Options')).flatMap(words).filter((w) => w.startsWith('--')).map((w) => w.slice(2)), released.flags)
      for (const tool of released.tools) {
        const part = under(text, `### ${tool.name}`) ?? ''
        const rows = part.split('\n').filter((l) => l.startsWith('| `'))
        compare(page, `for ${tool.name} the input`, rows.flatMap((r) => words(r.split(' | ')[0])), tool.inputs)
        const required = rows.filter((r) => /\| Required\b/.test(r)).flatMap((r) => words(r.split(' | ')[0]))
        for (const x of missing(tool.required, required)) problem(page, `does not say that ${tool.name} requires ${x}`)
        for (const x of missing(required, tool.required)) problem(page, `says that ${tool.name} requires ${x}, and it does not`)
      }
    })(),
    (async () => {
      const page = '/reference/http-api'
      const { described, all } = await api()
      const address = /^(?:GET|POST|PUT|PATCH|DELETE) \/\S*$/
      const listed = cells(pages.get(page)).flatMap(words).filter((w) => address.test(w))
      for (const x of missing(described, listed)) problem(page, `does not describe ${x}, which is in ${tag}`)
      for (const x of listed.filter((x, i) => listed.indexOf(x) !== i)) problem(page, `describes ${x} twice`)
      for (const [link, text] of pages) for (const x of missing(words(text).filter((w) => address.test(w)).map((w) => w.split('?')[0]), all)) problem(link, `names ${x}, which is not in ${tag}`)
    })(),
    (async () => {
      const page = '/reference/sdk'
      const types = await clientTypes()
      if (!pages.get(page).includes(`version ${client}.`)) problem(page, `does not say that it describes version ${client}`)
      const said = [...pages.get(page).matchAll(/^\| (`.*?`) \| /gm)].flatMap((m) => words(m[1])).map((w) => w.match(/^([\w.]+)\(/)?.[1]).filter(Boolean)
      compare(page, 'the call', said.filter((w) => w !== 'RmaClient.connect'), members(types, 'export class OpenRemoteClient {').filter((m) => m !== 'connect'), `rma-sdk ${client}`)
      for (const [, name] of types.matchAll(/^export (?:declare )?(?:async )?(?:class|function|const) (\w+)/gm)) if (!pages.get(page).includes(name)) problem(page, `does not mention the export ${name}`)
    })(),
    (async () => {
      const page = '/reference/javascript-plugins'
      const types = readFileSync(await source('packages/plugin-js/index.d.ts', 'rma-sdk'), 'utf8')
      const said = cells(pages.get(page)).flatMap(words).map((w) => w.replace(/^openremote\./, '').match(/^([a-z][\w.]*)(?:\(|$)/)?.[1]).filter(Boolean)
      const real = members(types, 'export interface OpenRemoteBridge {')
      compare(page, 'the call', [...said, 'fetch'], real, 'rma-sdk')
      const icons = [...types.match(/PluginIconName =([\s\S]*?);/)[1].matchAll(/'(\w+)'/g)].map((m) => m[1])
      compare(page, 'the icon', words(under(pages.get(page), '## Icons').split('\n\n')[0] || under(pages.get(page), '## Icons').split('\n\n')[1]), icons, 'rma-sdk')
      const powers = [...types.match(/PluginPower =([\s\S]*?);/)[1].matchAll(/'(\w+)'/g)].map((m) => m[1])
      compare('/reference/plugin-manifest', 'the power', cells(under(pages.get('/reference/plugin-manifest'), '## Powers')).flatMap(words), powers, 'rma-sdk')
      compare('/learn/plugins', 'the power', under(pages.get('/learn/plugins'), '## Powers').split('\n').map((l) => l.match(/\| `(\w+)` \|$/)?.[1]).filter(Boolean), powers, 'rma-sdk')
    })(),
    manifests(pages, problem),
    types(pages, problem),
  ])
}

// Each manifest on a page passes the plugin checker, with empty files where it names some.
async function manifests(pages, problem) {
  const { validatePluginDir } = await checker()
  mkdirSync(join(root, '.tools'), { recursive: true })
  for (const [link, text] of pages) {
    for (const block of blocks(text, ['json'])) {
      let manifest
      try { manifest = JSON.parse(block) } catch (e) { problem(link, `has JSON that does not parse: ${e.message}`); continue }
      if (manifest.api !== 1 || !manifest.runtime) continue
      const folder = mkdtempSync(join(root, '.tools', 'plugin-'))
      const files = JSON.stringify(manifest).match(/"[\w./-]+\.(?:m?js|html|svg|png|exe)"/g) ?? []
      for (const file of files.map((f) => JSON.parse(f))) {
        mkdirSync(dirname(join(folder, file)), { recursive: true })
        writeFileSync(join(folder, file), file.endsWith('.svg') ? '<svg xmlns="http://www.w3.org/2000/svg"/>' : '')
      }
      writeFileSync(join(folder, 'openremote.json'), block)
      const answer = await validatePluginDir(folder, { allowMissingBuild: true })
      for (const error of answer.errors) problem(link, `the manifest of ${manifest.name} is refused: ${error}`)
      rmSync(folder, { recursive: true })
    }
  }
}

// Each JavaScript example uses functions that exist, with arguments that fit.
async function types(pages, problem) {
  mkdirSync(join(root, '.tools'), { recursive: true })
  const folder = mkdtempSync(join(root, '.tools', 'examples-'))
  // An example in JavaScript does not say what the events of a stream hold.
  const sdkTypes = (await clientTypes()).replaceAll('= unknown>', '= any>')
  writeFileSync(join(folder, 'client.d.ts'), sdkTypes)
  writeFileSync(join(folder, 'bridge.d.ts'), readFileSync(await source('packages/plugin-js/index.d.ts', 'rma-sdk')))
  writeFileSync(join(folder, 'frame.d.ts'), "import type { OpenRemoteBridge } from './bridge'\ndeclare global { const openremote: OpenRemoteBridge }\n")
  const from = new Map()
  for (const [link, text] of pages) {
    for (const block of blocks(text, ['js', 'ts'])) {
      const name = `example-${from.size + 1}.js`
      from.set(name, link)
      writeFileSync(join(folder, name), `${block}\nexport {}\n`)
    }
  }
  writeFileSync(join(folder, 'tsconfig.json'), JSON.stringify({
    compilerOptions: {
      allowJs: true, checkJs: true, noEmit: true, strict: true, noImplicitAny: false, skipLibCheck: true, target: 'es2023', lib: ['es2023', 'dom', 'dom.iterable'],
      module: 'preserve', moduleResolution: 'bundler', types: ['node'], paths: { '@morewebs/rma-sdk': ['./client.d.ts'] },
    },
    include: ['*.js', '*.d.ts'],
  }))
  const tsc = join(root, 'node_modules', 'typescript', 'bin', 'tsc')
  const { stdout } = await promisify(execFile)(process.execPath, [tsc, '-p', folder]).catch((e) => e)
  for (const [, name, what] of (stdout ?? '').matchAll(/(example-\d+\.js)\(\d+,\d+\): error TS\d+: (.*)/g)) problem(from.get(name), `has an example that does not fit: ${what}`)
  if (/error TS/.test(stdout ?? '') && !/example-\d+\.js/.test(stdout)) problem('examples', stdout.trim())
  rmSync(folder, { recursive: true })
}
