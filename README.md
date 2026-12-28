# docs.rma.sh

The documentation of [RMA](https://github.com/morewebs/RMA), the open-source app for running coding agents on your own computers. Read it at [docs.rma.sh](https://docs.rma.sh).

Found a mistake? Select **Edit this page** at the end of a page, or [open an issue](https://github.com/morewebs/docs.rma.sh/issues).

## Work on the site

You need Node.js 22 or later.

```sh
npm ci
npm run dev
```

Before you push:

```sh
npm run build
npm run check
```

`npm run check` downloads the released `rma-cli`, verifies its checksum and compares the pages with it. It fails when:

- a link or an anchor leads nowhere
- the Apps page differs from the Apps in the release
- the `rma-cli` page misses or invents a command or an option, or an example uses one that doesn't exist
- a page or heading that was once published is gone without a redirect
- a page uses RMA's earlier name

A push to `main` publishes the site when these checks pass.

## Common changes

- **Add a page:** write it in `docs/`, add it to `docs/.vitepress/pages.mjs`, then run `npm run social` and `npm run urls`.
- **Move a page:** add its old and new address to `redirects.json`. Leave the old one in `urls.json`.
- **Describe a later RMA:** change the tag in `release.json`, then run `npm run check` to see what no longer matches.

## License

[MIT](LICENSE). The font RMA Sans is under the [SIL Open Font License](docs/public/licenses/OFL-hubot-sans.txt).
