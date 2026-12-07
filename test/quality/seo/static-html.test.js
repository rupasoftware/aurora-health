import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { loadEnv } from 'vite'
import { routes } from '../../../src/app/router/routes.js'
import { getSitePublication } from '../../../scripts/quality/static-site.js'

const env = loadEnv('production', process.cwd(), ['VITE_SITE_', 'MAILTRAP_'])
const { origin, indexable } = getSitePublication({ ...env, ...process.env })
const root = new URL('../../../dist/', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const readPage = (path) => read(path === '/' ? 'index.html' : path.slice(1) + '.html')
const publicPaths = new Set(routes.map(({ path }) => path))
const unique = (pattern, html, label) => {
  const tags = [...html.matchAll(pattern)]
  assert.equal(tags.length, 1, label)
  return tags[0][1]
}

test('cada rota pública tem conteúdo, navegação e metadados exclusivos no HTML', () => {
  const descriptions = new Set()
  const titles = new Set()
  const documents = new Map([...publicPaths].map(path => [path, readPage(path)]))
  for (const [path, html] of documents) {
    const title = unique(/<title>([^<]+)<\/title>/g, html, path)
    const description = unique(/<meta name="description" content="([^"]+)"/g, html, path)
    assert.ok(!descriptions.has(description) && !titles.has(title), `Metadados duplicados em ${path}`)
    titles.add(title)
    descriptions.add(description)
    assert.match(html, /<html[^>]*lang="pt-BR"/, path)
    assert.match(html, /<main\b[\s\S]+?<h1\b[^>]*>[^<]+<\/h1>/, path)
    unique(/<h1\b[^>]*>([^<]+)/g, html, path)
    assert.equal(unique(/<meta name="robots" content="([^"]+)"/g, html, path), indexable ? 'index, follow' : 'noindex, follow')
    unique(/<meta property="og:title" content="([^"]+)"/g, html, path)
    unique(/<meta name="twitter:card" content="([^"]+)"/g, html, path)
    for (const [link] of html.matchAll(/<img\b[^>]*>/g)) assert.match(link, /\balt(?:\s|=|>)/, path)

    if (origin) {
      const canonical = new URL(path, origin).href
      assert.equal(unique(/<link rel="canonical" href="([^"]+)"/g, html, path), canonical)
      for (const pattern of [/<meta property="og:image" content="([^"]+)"/g, /<meta name="twitter:image" content="([^"]+)"/g]) {
        assert.equal(new URL(unique(pattern, html, path)).protocol, 'https:')
      }
      assert.equal(unique(/<meta property="og:url" content="([^"]+)"/g, html, path), canonical)
      unique(/<meta name="twitter:title" content="([^"]+)"/g, html, path)
      unique(/<meta name="twitter:description" content="([^"]+)"/g, html, path)
      const schema = JSON.parse(unique(/<script type="application\/ld\+json"[^>]*>([^<]+)<\/script>/g, html, path))
      assert.ok(['WebPage', 'WebSite'].includes(schema['@type']))
      assert.equal(schema.url, canonical)
    } else {
      assert.doesNotMatch(html, /rel="canonical"/, path)
    }

    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="((?:\/(?!\/)|#)[^"]+)"/g)) {
      const link = new URL(href, 'https://aurora-health.example' + path)
      const target = documents.get(link.pathname)
      assert.ok(target, `Link inválido em ${path}: ${href}`)
      if (link.hash) {
        const id = decodeURIComponent(link.hash.slice(1))
        assert.ok(target.includes(`id="${id}"`), `Âncora inválida em ${path}: ${href}`)
      }
    }
  }
})

test('robots e sitemap refletem o ambiente e 404 tem noindex', () => {
  const sitemap = read('sitemap.xml')
  const robots = read('robots.txt')
  assert.match(read('404.html'), /content="noindex, follow"/)
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, location]) => location)
  assert.deepEqual(locations, indexable ? [...publicPaths].map(path => new URL(path, origin).href) : [])
  if (indexable) assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`))
  else assert.doesNotMatch(robots, /Sitemap:/)
})

test('o build público não inclui credenciais nem a implementação de e-mail', () => {
  const token = env.MAILTRAP_API_TOKEN
  for (const name of readdirSync(root, { recursive: true })) {
    assert.doesNotMatch(name, /(?:^|[\\/])(?:\.env(?:\.|$)|\.dev\.vars(?:\.|$)|server|node_modules)(?:[\\/]|$)/i)
    if (!/\.(html|js|json|map|css)$/.test(name)) continue
    const file = read(name.replaceAll('\\', '/'))
    assert.doesNotMatch(file, /MAILTRAP_API_TOKEN|CONTACT_API_ORIGIN|sandbox\.api\.mailtrap\.io/)
    if (token) assert.ok(!file.includes(token), 'Credencial de e-mail encontrada no build')
  }
  assert.ok(!existsSync(new URL('.vite/ssr-manifest.json', root)))
})

test('os endereços publicados anteriormente redirecionam para as rotas canônicas', () => {
  const expected = routes.flatMap(({ path, alias = [] }) =>
    alias.filter(from => from !== '/index.html').map(from => `${from} ${path} 301`),
  )
  assert.deepEqual(JSON.parse(readFileSync('.ssg/redirects.json', 'utf8')).map(([from, to]) => from + ' ' + to + ' 301'), expected)
})
