// The released RMA that the pages describe: its source, read at the tag in
// release.json, and what its programs say about themselves. The programs'
// checksums are verified. Downloads are kept in .tools/<tag>/.
import { execFile, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const root = fileURLToPath(new URL('..', import.meta.url))
export const { rma: tag, sdk, client } = JSON.parse(readFileSync(join(root, 'release.json'), 'utf8'))
const tools = join(root, '.tools', tag)

async function get(url) {
  const answer = await fetch(url)
  if (!answer.ok) throw new Error(`${url} answered ${answer.status}`)
  return Buffer.from(await answer.arrayBuffer())
}

// A file at the tag, or at the pinned commit of rma-sdk. Returns where it is kept.
export async function source(path, repository = 'RMA') {
  const at = repository === 'RMA' ? tag : sdk
  const file = join(tools, repository === 'RMA' ? 'source' : `sdk-${sdk}`, path)
  if (!existsSync(file)) {
    const body = await get(`https://raw.githubusercontent.com/morewebs/${repository}/${at}/${path}`)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, body)
  }
  return file
}

// The types of @morewebs/rma-sdk, as npm serves the version in release.json.
let types
export const clientTypes = () => types ??= (async () => {
  const folder = join(root, '.tools', `client-${client}`)
  if (!existsSync(folder)) {
    const part = `${folder}.part`
    rmSync(part, { recursive: true, force: true })
    mkdirSync(part, { recursive: true })
    writeFileSync(join(part, 'client.tgz'), await get(`https://registry.npmjs.org/@morewebs/rma-sdk/-/rma-sdk-${client}.tgz`))
    await run('tar', ['-xzf', 'client.tgz', '--strip-components=1'], { cwd: part })
    renameSync(part, folder)
  }
  return readFileSync(join(folder, 'index.d.ts'), 'utf8').replaceAll('\r\n', '\n')
})()

// How the release spells each kind of computer.
const [system, exe] = { linux: ['linux-x86_64', ''], darwin: ['macos-universal', ''], win32: ['windows-x64', '.exe'] }[process.platform]

async function binary(program) {
  const name = `${program}-${system}${exe}`
  const file = join(tools, name)
  if (existsSync(file)) return file
  const from = `https://github.com/morewebs/RMA/releases/download/${tag}`
  const [body, list] = await Promise.all([get(`${from}/${name}`), get(`${from}/SHA256SUMS-cli-${system}`)])
  const wanted = list.toString().split('\n').map((l) => l.trim().split(/\s+\*?/)).find(([, n]) => n === name)?.[0]
  const found = createHash('sha256').update(body).digest('hex')
  if (wanted !== found) throw new Error(`${name} has the checksum ${found}, and the release says ${wanted}`)
  mkdirSync(tools, { recursive: true })
  writeFileSync(`${file}.part`, body)
  chmodSync(`${file}.part`, 0o755)
  renameSync(`${file}.part`, file)
  return file
}

// A release never changes, so what a program says is asked once and kept.
async function once(name, ask) {
  const kept = join(tools, name)
  if (existsSync(kept)) return JSON.parse(readFileSync(kept, 'utf8'))
  const answer = await ask()
  writeFileSync(kept, JSON.stringify(answer))
  return answer
}

// The programs run on an empty data folder and never see an RMA of this computer.
function apart() {
  const folder = mkdtempSync(join(tmpdir(), 'rma-docs-'))
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^(RMA|OPENREMOTE)_/.test(name)))
  return { folder, env: { ...env, RMA_DATA_DIR: folder, OPENREMOTE_DATA_DIR: folder } }
}

// { tools, core, flags }: every tool of rma-mcp, the names of the ones it offers
// by itself, and its options.
export const mcp = () => once('mcp.json', async () => {
  const file = await binary('rma-mcp')
  const { folder, env } = apart()
  const list = (toolsets) => new Promise((resolve, reject) => {
    const child = spawn(file, ['--no-autostart', '--data-dir', folder, '--toolsets', toolsets], { env, stdio: ['pipe', 'pipe', 'ignore'] })
    const say = (message) => child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', ...message })}\n`)
    const timer = setTimeout(() => { child.kill(); reject(new Error('rma-mcp did not list its tools within 30 seconds')) }, 30_000)
    let rest = ''
    child.on('error', reject)
    child.stdout.on('data', (chunk) => {
      const lines = (rest + chunk).split('\n')
      rest = lines.pop()
      for (const line of lines) {
        const message = JSON.parse(line)
        if (message.id === 1) {
          say({ method: 'notifications/initialized' })
          say({ id: 2, method: 'tools/list' })
        } else if (message.id === 2) {
          clearTimeout(timer)
          child.kill()
          resolve(message.result.tools)
        }
      }
    })
    say({ id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'docs', version: '1' } } })
  })
  const [all, core, { stdout }] = await Promise.all([list('all'), list('core'), run(file, ['--help'], { env })])
  return {
    tools: all.map((t) => ({ name: t.name, inputs: Object.keys(t.inputSchema.properties ?? {}), required: t.inputSchema.required ?? [] })),
    core: core.map((t) => t.name),
    flags: [...stdout.matchAll(/^\s+(?:-\w, )?--([a-z][a-z0-9-]*)/gm)].map((m) => m[1]),
  }
})

// { described, all }: the addresses in the service's own description, and those
// together with the ones in its source, as 'GET /sessions'.
export const api = async () => {
  const described = await once('api.json', async () => {
    const file = await binary('openremote-daemon')
    const { folder, env } = apart()
    const child = spawn(file, ['serve'], { env, stdio: ['pipe', 'pipe', 'ignore'] })
    try {
      const [port, key] = ['mcp-port', 'token'].map((name) => join(folder, name))
      for (let i = 0; ; i++) {
        if (i === 150) throw new Error('The background service did not start within 30 seconds')
        await new Promise((r) => setTimeout(r, 200))
        if (!existsSync(port) || !existsSync(key)) continue
        const answer = await fetch(`http://127.0.0.1:${readFileSync(port, 'utf8').trim()}/openapi.json`, { headers: { authorization: `Bearer ${readFileSync(key, 'utf8').trim()}` } }).catch(() => null)
        if (!answer?.ok) continue
        const { paths } = await answer.json()
        return Object.entries(paths).flatMap(([path, methods]) => Object.keys(methods).filter((m) => m !== 'parameters').map((m) => `${m.toUpperCase()} ${path}`))
      }
    } finally {
      child.kill()
    }
  })
  const rust = readFileSync(await source('daemon/crates/openremote-daemon/src/http.rs'), 'utf8')
  return { described, all: new Set([...described, ...[...rust.matchAll(/\("([A-Z]+)", "([^"]+)", Tier::/g)].map(([, m, path]) => `${m} ${path}`)]) }
}

// The checker that rma-sdk gives to plugin authors.
export const checker = async () => import(pathToFileURL(await source('cli/validate.mjs', 'rma-sdk')))

// { path, flags, positionals, commands }, from what each --help prints.
export async function commands() {
  // A release never changes, so its help is read from the program once.
  const kept = join(tools, 'help.json')
  const helps = existsSync(kept) ? JSON.parse(readFileSync(kept, 'utf8')) : {}
  const complete = Object.keys(helps).length > 0
  const file = complete ? null : await binary('rma-cli')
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
  // Read as text and never run: it is a file from another repository.
  const text = readFileSync(await source('src/harness-names.js'), 'utf8')
  const names = text.match(/const NAMES = \{([\s\S]*?)\n\}/)[1]
  const beta = text.match(/const BETA = new Set\(\[([^\]]*)\]\)/)[1]
  return [...names.matchAll(/^\s*'?([\w-]+)'?: '([^']+)'/gm)].map(([, id, name]) => ({ id, name, beta: beta.includes(`'${id}'`) }))
}

// What the RMA window itself says about its settings, shortcuts and commands.
// Its lists read other files of src/, so the whole folder is kept.
export async function app() {
  const folder = join(tools, 'app')
  if (!existsSync(folder)) {
    const part = `${folder}.part`
    rmSync(part, { recursive: true, force: true })
    mkdirSync(part, { recursive: true })
    writeFileSync(join(part, 'rma.tar.gz'), await get(`https://codeload.github.com/morewebs/RMA/tar.gz/refs/tags/${tag}`))
    const top = `RMA-${tag.slice(1)}`
    await run('tar', ['-xzf', 'rma.tar.gz', '--strip-components=1', `${top}/src`, `${top}/package.json`], { cwd: part })
    rmSync(join(part, 'rma.tar.gz'))
    renameSync(part, folder)
  }
  const load = (name) => import(pathToFileURL(join(folder, 'src', name)))
  const [settings, shortcuts, menus, own] = await Promise.all(['settings-search.js', 'shortcuts.js', 'composer-menus.js', 'app-settings-pages.js'].map(load))
  return { folder, settings, shortcuts, commands: menus.OPENREMOTE_COMMANDS, appPages: own.APP_PAGES }
}
