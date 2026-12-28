import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'
import { sections, sectionOf, site } from './pages.mjs'

const release = JSON.parse(readFileSync(new URL('../../release.json', import.meta.url), 'utf8'))

export default defineConfig({
  lang: 'en',
  title: 'RMA Docs',
  titleTemplate: ':title | RMA Docs',
  description: 'How to install and use RMA, the open-source app for running coding agents on your own computers.',
  cleanUrls: true,
  lastUpdated: true,
  // Page data goes in a file of its own, so the script policy needs fewer hashes.
  metaChunk: true,
  sitemap: { hostname: site },
  // The pinned esbuild no longer rewrites code for browsers older than this.
  vite: { build: { target: 'es2022' } },
  head: [
    ['link', { rel: 'icon', href: '/rma.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '48x48' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'preload', href: '/rma-sans.woff2', as: 'font', type: 'font/woff2', crossorigin: '' }],
    ['meta', { name: 'theme-color', content: '#fefbf7', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#12121c', media: '(prefers-color-scheme: dark)' }],
  ],
  markdown: {
    theme: { light: 'github-light-default', dark: 'github-dark-default' },
    config(md) {
      // Wide tables scroll by themselves and never the page. The wrapper takes
      // focus, so the keyboard can scroll it too.
      md.renderer.rules.table_open = () => '<div class="table" tabindex="0"><table role="table">\n'
      md.renderer.rules.table_close = () => '</table></div>\n'
      // On a phone each row is stacked (see the theme), so a cell carries the
      // heading of its column, and the roles keep it a table for screen readers.
      const plain = ['What it does', 'Meaning']
      md.core.ruler.push('stacked_tables', ({ tokens }) => {
        let heads = [], column = 0
        tokens.forEach((token, i) => {
          if (token.type === 'table_open') heads = []
          if (token.type === 'tr_open') { column = 0; token.attrSet('role', 'row') }
          if (token.type === 'th_open') { heads.push(tokens[i + 1].content.replaceAll('`', '')); token.attrSet('role', 'columnheader') }
          if (token.type === 'td_open') {
            token.attrSet('role', 'cell')
            if (column && heads.length > 2 && tokens[i + 1].content && !plain.includes(heads[column])) token.attrSet('data-label', heads[column])
            column += 1
          }
        })
      })
    },
  },
  themeConfig: {
    logo: { light: '/mark.svg', dark: '/mark-dark.svg', alt: '' },
    siteTitle: 'RMA Docs',
    nav: [
      { text: 'rma.sh', link: 'https://rma.sh/', target: '_self', noIcon: true },
      { text: 'Download', link: 'https://rma.sh/#download', target: '_self', noIcon: true },
      { text: 'GitHub', link: 'https://github.com/morewebs/RMA', target: '_self', noIcon: true },
    ],
    sidebar: sections,
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous', next: 'Next' },
    editLink: { pattern: 'https://github.com/morewebs/docs.rma.sh/edit/main/docs/:path', text: 'Edit this page' },
    lastUpdated: { text: 'Updated', formatOptions: { dateStyle: 'long' } },
    externalLinkIcon: false,
    search: {
      provider: 'local',
      options: {
        translations: { button: { buttonText: 'Search', buttonAriaLabel: 'Search the docs' } },
        miniSearch: { searchOptions: { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } } },
      },
    },
    release: release.rma.replace(/^v/, ''),
  },
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound) return [['meta', { name: 'robots', content: 'noindex' }]]
    const path = '/' + pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const url = site + path
    const section = sectionOf(path)
    const name = path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')
    const tags = [
      ['link', { rel: 'canonical', href: url }],
      ['link', { rel: 'alternate', type: 'text/markdown', href: path === '/' ? '/index.md' : `${path}.md` }],
      ['meta', { property: 'og:type', content: path === '/' ? 'website' : 'article' }],
      ['meta', { property: 'og:site_name', content: 'RMA Docs' }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: pageData.title || title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:image', content: `${site}/social/${name}.png` }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ]
    if (section) {
      const crumbs = [['RMA Docs', `${site}/`], [section.text, site + section.items[0].link], [pageData.title, url]]
      tags.push(['script', { type: 'application/ld+json' }, JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) },
          { '@type': 'TechArticle', headline: pageData.title, description, url, inLanguage: 'en',
            about: { '@type': 'SoftwareApplication', name: 'RMA', softwareVersion: release.rma.slice(1), url: 'https://rma.sh/' },
            publisher: { '@type': 'Organization', name: 'moreweb', url: 'https://moreweb.space/' } },
        ],
      })])
    }
    return tags
  },
})
