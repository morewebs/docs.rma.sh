// The released RMA that the pages describe: its App names, read at the tag in
// release.json, and the command tree of its rma-cli, whose checksum is verified.
// Downloads are kept in .tools/<tag>/.
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const root = fileURLToPath(new URL('..', import.meta.url))
export const tag = JSON.parse(readFileSync(join(root, 'release.json'), 'utf8')).rma
const tools = join(root, '.tools', tag)

async function get(url) {
  const answer = await fetch(url)
  if (!answer.ok) throw new Error(`${url} answered ${answer.status}`)
  return Buffer.from(await answer.arrayBuffer())
}

// One file name per kind of computer, as the release spells it.
const FILES = {
  linux: ['rma-cli-linux-x86_64', 'SHA256SUMS-cli-linux-x86_64'],
  darwin: ['rma-cli-macos-universal', 'SHA256SUMS-cli-macos-universal'],
  win32: ['rma-cli-windows-x64.exe', 'SHA256SUMS-cli-windows-x64'],
}

async function binary() {
  const [name, sums] = FILES[process.platform]
  const file = join(tools, name)
  if (existsSync(file)) return file
  const from = `https://github.com/morewebs/RMA/releases/download/${tag}`
  const [body, list] = await Promise.all([get(`${from}/${name}`), get(`${from}/${sums}`)])
  const wanted = list.toString().split('\n').map((l) => l.trim().split(/\s+\*?/)).find(([, n]) => n === name)?.[0]
  const found = createHash('sha256').update(body).digest('hex')
  if (wanted !== found) throw new Error(`${name} has the checksum ${found}, and the release says ${wanted}`)
  mkdirSync(tools, { recursive: true })
  writeFileSync(`${file}.part`, body)
  chmodSync(`${file}.part`, 0o755)
  renameSync(`${file}.part`, file)
  return file
}

// { path, flags, positionals, commands }, from what each --help prints.
export async function commands() {
  // A release never changes, so its help is read from the program once.
  const kept = join(tools, 'help.json')
  const helps = existsSync(kept) ? JSON.parse(readFileSync(kept, 'utf8')) : {}
  const complete = Object.keys(helps).length > 0
  const file = complete ? null : await binary()
  const walk = async (path) => {
    if (!complete) {
      const { stdout } = await run(file, [...path, '--help'], { env: { ...process.env, RMA_DATA_DIR: join(tools, 'unused') } })
      helps[path.join(' ')] = stdout.replaceAll('\r\n', '\n')
    }
    const help = helps[path.join(' ')]
    const block = help.match(/\nCommands:\n([\s\S]*?)(?:\n\n|$)/)?.[1] ?? ''
    const names = [...block.matchAll(/^ {2}([a-z][\w-]*)/gm)].map((m) => m[1]).filter((n) => n !== 'help')
    const lines = block.replace(/\n {3,}/g, ' ') // A long description goes on in the next line.
    const aliases = Object.fromEntries([...lines.matchAll(/^ {2}([a-z][\w-]*).*\[alias(?:es)?: ([^\]]+)\]/gm)].flatMap(([, n, a]) => a.split(/, */).map((x) => [x, n])))
    return {
      path: path.join(' '),
      flags: [...help.matchAll(/^\s+(?:-\w, )?--([a-z][a-z0-9-]*)/gm)].map((m) => m[1]),
      aliases,
      commands: Object.fromEntries(await Promise.all(names.map(async (n) => [n, await walk([...path, n])]))),
    }
  }
  const tree = await walk([])
  if (!complete) writeFileSync(kept, JSON.stringify(helps))
  return tree
}

export async function apps() {
  const file = join(tools, 'harness-names.js')
  if (!existsSync(file)) {
    mkdirSync(tools, { recursive: true })
    writeFileSync(file, await get(`https://raw.githubusercontent.com/morewebs/RMA/${tag}/src/harness-names.js`))
  }
  // Read as text and never run: it is a file from another repository.
  const text = readFileSync(file, 'utf8')
  const names = text.match(/const NAMES = \{([\s\S]*?)\n\}/)[1]
  const beta = text.match(/const BETA = new Set\(\[([^\]]*)\]\)/)[1]
  return [...names.matchAll(/^\s*'?([\w-]+)'?: '([^']+)'/gm)].map(([, id, name]) => ({ id, name, beta: beta.includes(`'${id}'`) }))
}
