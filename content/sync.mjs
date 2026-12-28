// Fills data/ from the main repo's doc/ directory, following nav.json.
// usage: node content/sync.mjs <way-edges checkout> <git ref>
// BASE_PATH must match the one given to `next build`.
import { execFileSync } from 'child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs'
import path from 'path'

const [repo, ref] = process.argv.slice(2)
if (!repo || !ref) throw new Error('usage: sync.mjs <way-edges checkout> <git ref>')

const base = process.env.BASE_PATH ?? ''
const here = import.meta.dirname
const data = path.join(here, '../data')
const git = (...args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' })

const nav = JSON.parse(readFileSync(path.join(here, 'nav.json'), 'utf8'))
const flatten = (items) => items.flatMap((i) => [i, ...flatten(i.children ?? [])])
const pages = flatten(nav)
const urls = new Map(pages.filter((p) => p.source).map((p) => [p.source, p.url]))

// a new page in doc/ should not go missing silently
const ignored = /^(README|SUMMARY)\.md$|^notes\//
git('ls-tree', '-r', '--name-only', `${ref}:doc`)
  .split('\n')
  .filter((f) => f.endsWith('.md') && !ignored.test(f) && !urls.has(f))
  .forEach((f) => console.warn(`::warning::doc/${f} is not listed in content/nav.json`))

// relative links point to other pages of the site, or to the file on GitHub
function rewriteLinks(md, source) {
  return md.replace(/\]\((?![a-z]+:|#|\/)([^)#\s]+)(#[^)\s]*)?\)/gi, (_, link, hash = '') => {
    const target = path.posix.join(path.posix.dirname(source), link)
    return urls.has(target)
      ? `](${base}/${urls.get(target)}${hash})`
      : `](https://github.com/way-edges/way-edges/blob/${ref}/doc/${target}${hash})`
  })
}

rmSync(data, { recursive: true, force: true })
for (const page of pages) {
  const md = page.local
    ? readFileSync(path.join(here, page.local), 'utf8')
    : rewriteLinks(git('show', `${ref}:doc/${page.source}`), page.source)
  const out = path.join(data, 'doc', `${page.url}.md`)
  mkdirSync(path.dirname(out), { recursive: true })
  writeFileSync(out, md.replace(/^# .+$/m, () => `# ${page.title}`))
}

const toMeta = ({ title, url, children = [] }) => ({ title, name_path: url, children: children.map(toMeta) })
writeFileSync(path.join(data, 'meta.json'), JSON.stringify(nav.map(toMeta)))
