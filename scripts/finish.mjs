// Runs after `vitepress build`: Markdown copies, llms.txt, redirect pages and the
// script policy. GitHub Pages cannot send headers or answer with a 301, so the
// policy is a meta tag and a moved page leaves a small page that points on.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { sections, site } from '../docs/.vitepress/pages.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const docs = join(root, 'docs')
const dist = join(docs, '.vitepress', 'dist')
const release = JSON.parse(readFileSync(join(root, 'release.json'), 'utf8'))
const redirects = JSON.parse(readFileSync(join(root, 'redirects.json'), 'utf8'))
const write = (file, text) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text) }

const source = (link) => {
  const text = readFileSync(join(docs, link === '/' ? 'index.md' : `${link}.md`), 'utf8').replaceAll('\r\n', '\n')
  const [, front = '', body = text] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? []
  return { description: front.match(/^description: (.*)$/m)?.[1].replace(/^(["'])(.*)\1$/, '$2') ?? '', body: body.trim() }
}

// Links in a copy are full addresses, because a copy is read away from the site.
const copy = (body) => body.replace(/\]\((\/[^)\s]*)\)/g, (_, to) => `](${site}${to})`)

const front = ['# RMA documentation', '',
  '> RMA is a free, open-source app from moreweb that runs coding agents on your own computers and lets you follow them from any device.', '']
for (const { text, items } of sections) {
  front.push(`## ${text}`, '')
  for (const { text: title, link } of items) front.push(`- [${title}](${site}${link}): ${source(link).description}`)
  front.push('')
}
write(join(dist, 'index.md'), front.join('\n'))

const llms = ['# RMA Docs', '',
  '> How to install and use RMA, the free, open-source app from moreweb that runs coding agents such as Claude Code and Codex on your own computers.', '',
  `These pages describe RMA ${release.rma.slice(1)}. Every page is also Markdown: the links below end in .md.`, '']
for (const { text, items } of sections) {
  llms.push(`## ${text}`, '')
  for (const { text: title, link } of items) {
    const { description, body } = source(link)
    llms.push(`- [${title}](${site}${link}.md): ${description}`)
    write(join(dist, `${link}.md`), `${copy(body)}\n\n---\nSource: ${site}${link}. Describes RMA ${release.rma.slice(1)}.\n`)
  }
  llms.push('')
}
llms.push('## Elsewhere', '',
  '- [About RMA, prices and downloads](https://rma.sh/llms.txt)',
  '- [Source code](https://github.com/morewebs/RMA)',
  '- [Trust model](https://github.com/morewebs/RMA/blob/main/docs/cloud-trust-model.md): every request one device of an account can make to another', '')
write(join(dist, 'llms.txt'), llms.join('\n'))

for (const [from, to] of Object.entries(redirects)) {
  const url = site + to
  write(join(dist, `${from}.html`), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${url}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>This page has moved to <a href="${to}">${url}</a>.</p></body></html>\n`)
}

const pages = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.name.endsWith('.html')).map((f) => join(f.parentPath, f.name))
for (const file of pages) {
  const html = readFileSync(file, 'utf8')
  const hashes = new Set()
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=|application\/ld\+json/.test(attributes) || !code) continue
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  }
  const policy = ["default-src 'none'", `script-src 'self' ${[...hashes].join(' ')}`.trim(), "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "base-uri 'none'", "form-action 'none'"].join('; ')
  const next = html.replace(/<meta charset="utf-8">/i, `$&\n    <meta http-equiv="Content-Security-Policy" content="${policy}">`)
  if (next === html) throw new Error(`No place for the script policy in ${relative(dist, file)}`)
  writeFileSync(file, next)
}
console.log(`Finished ${pages.length} pages.`)
