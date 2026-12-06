import { mkdir, rm, writeFile } from 'node:fs/promises'

export function getSitePublication({ VITE_SITE_URL, VITE_SITE_INDEXABLE, CF_PAGES_BRANCH, CF_PAGES_URL, CF_PAGES_PRODUCTION_BRANCH }) {
  const url = VITE_SITE_URL?.trim()
  const productionBranch = CF_PAGES_PRODUCTION_BRANCH || 'main'
  const preview = Boolean(CF_PAGES_URL && CF_PAGES_BRANCH !== productionBranch)
  const parsed = url ? URL.parse(url) : null
  if (url && (!parsed || parsed.protocol !== 'https:' || parsed.pathname !== '/' || parsed.username || parsed.password || parsed.search || parsed.hash)) {
    throw new Error('VITE_SITE_URL deve ser uma origem HTTPS pública, sem caminho ou credenciais.')
  }
  if (VITE_SITE_INDEXABLE && !['true', 'false'].includes(VITE_SITE_INDEXABLE)) {
    throw new Error('VITE_SITE_INDEXABLE deve ser true ou false.')
  }
  if (VITE_SITE_INDEXABLE === 'true' && !parsed) {
    throw new Error('Configure VITE_SITE_URL antes de habilitar a indexação.')
  }
  return { origin: parsed?.origin, indexable: Boolean(parsed && !preview && VITE_SITE_INDEXABLE !== 'false') }
}

export async function writeStaticFiles({ origin, indexable }, routes) {
  const publicPaths = routes.map(({ path }) => path)
  const legacyRedirects = routes.flatMap(({ path, legacyAliases = [] }) =>
    legacyAliases.filter((entry) => entry !== '/index.html').map((entry) => [entry, path]),
  )
  const location = (path) => new URL(path, origin).href
  const sitemap = (indexable ? publicPaths.map((path) => `  <url><loc>${location(path)}</loc></url>`) : []).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`
  const robots = 'User-agent: *\nDisallow:\n' + (indexable ? `Sitemap: ${location('/sitemap.xml')}\n` : '')
  const redirects = legacyRedirects.map(([from, to]) => `${from} ${to} 301`).join('\n')
  const nginx = ['map $uri $legacy_redirect {', '    default "";', ...legacyRedirects.map(([from, to]) => `    ${from} ${to};`), '}', ''].join('\n')

  await mkdir('.ssg', { recursive: true })
  await Promise.all([
    writeFile('dist/sitemap.xml', xml),
    writeFile('dist/robots.txt', robots),
    writeFile('dist/_redirects', redirects + '\n'),
    writeFile('.ssg/nginx-redirects.conf', nginx),
    rm('dist/.vite/ssr-manifest.json', { force: true }),
  ])
}
