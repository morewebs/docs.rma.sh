// Draws the picture that a shared link shows, one per page, into docs/public/social/.
// Run it after a title changes, and commit the pictures. It needs Chrome:
// set CHROME to its path if it is not found.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { sections } from '../docs/.vitepress/pages.mjs'

const pub = fileURLToPath(new URL('../docs/public/', import.meta.url))
const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p))
if (!chrome) throw new Error('Chrome was not found. Set CHROME to its path')

const data = (file, type) => `data:${type};base64,${readFileSync(join(pub, file)).toString('base64')}`
const font = data('rma-sans.woff2', 'font/woff2')
const mark = data('mark.svg', 'image/svg+xml')
const page = (title, line) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family:R; src:url(${font}); font-weight:400 700 }
* { margin:0; box-sizing:border-box }
body { width:1200px; height:630px; padding:72px 80px; background:#fefbf7; color:#12121c; font-family:R; position:relative; overflow:hidden }
header { display:flex; align-items:center; gap:18px; font-size:36px; font-weight:700; letter-spacing:-.015em }
header img { height:36px }
h1 { position:absolute; left:80px; right:80px; bottom:140px; font-size:${title.length > 26 ? 92 : 112}px; line-height:1; font-weight:700; letter-spacing:-.035em; text-wrap:balance }
p { position:absolute; left:80px; right:80px; bottom:70px; font-size:32px; color:#4f3afc; font-weight:600 }
</style><header><img src="${mark}" alt="">RMA Docs</header><h1>${title}</h1><p>${line}</p>`

const work = mkdtempSync(join(tmpdir(), 'rma-social-'))
mkdirSync(join(pub, 'social'), { recursive: true })
const pages = [['home', 'Learn to use RMA', 'docs.rma.sh'],
  ...sections.flatMap((s) => s.items.map((i) => [i.link.slice(1).replaceAll('/', '-'), i.text, s.text]))]
for (const [name, title, line] of pages) {
  const file = join(work, `${name}.html`)
  writeFileSync(file, page(title, line))
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--no-first-run',
    `--user-data-dir=${join(work, 'profile')}`, '--window-size=1200,630', '--virtual-time-budget=2000',
    `--screenshot=${join(pub, 'social', `${name}.png`)}`, `file:///${file.replaceAll('\\', '/')}`], { stdio: 'ignore' })
}
try { rmSync(work, { recursive: true, force: true, maxRetries: 5 }) } catch { /* Chrome may hold its folder a little longer. */ }
console.log(`Drew ${pages.length} pictures.`)
