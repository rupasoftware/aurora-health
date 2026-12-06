import { fileURLToPath } from 'node:url'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { PurgeCSS } from 'purgecss'
import { serverEnvPrefixes } from './server/config/env.js'
import { contactPath, createContactHandler } from './server/routes/contact.routes.js'
import { getSitePublication, writeStaticFiles } from './scripts/quality/static-site.js'

import { site } from './src/app/config/site.js'
import { defaultImageBase } from './src/shared/utils/imageUrl.js'

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const legacyStyles = [
  '/legacy/medics/css/imp.css',
  '/vendors/bootstrap/bootstrap.min.css',
  '/vendors/font-awesome/font-awesome.min.css',
  '/legacy/medics/css/style.css',
  '/legacy/medics/css/responsive.css',
]
const legacyBundle = 'legacy/medics/css/site.css'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd())
  const configuredImageBase = env.VITE_R2_IMAGES_URL?.trim().replace(/\/+$/, '')
  const imageBase = configuredImageBase || '/images'
  if (configuredImageBase && configuredImageBase !== '/images') {
    const url = URL.parse(imageBase)
    if (!url || url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || /[\s<>"'()\\]/.test(imageBase)) {
      throw new Error('VITE_R2_IMAGES_URL deve ser uma URL HTTPS pÃºblica sem credenciais, query ou fragmento.')
    }
  }
  const publication = getSitePublication({ ...env, ...process.env })
  let publicRoutes = []
  const lobbyFolder = imageBase === defaultImageBase ? 'clinic' : 'facilities'
  const pageMetadata = {
    SITE_LANGUAGE: site.language,
    SITE_LOBBY_IMAGE: `${imageBase}/${lobbyFolder}/clinic-lobby.webp`,
  }
  function mountContactApi(server) {
    const contact = createContactHandler(loadEnv(mode, process.cwd(), serverEnvPrefixes))
    server.middlewares.use((request, response, next) => {
      if (request.url?.split('?')[0] === contactPath) return contact(request, response)
      next()
    })
  }

  function mountStaticPreview(server) {
    mountContactApi(server)
    const output = resolve(server.config.root, server.config.build.outDir)
    const redirects = new Map(readFileSync(join(output, '_redirects'), 'utf8')
      .trim().split('\n').map((line) => line.split(' ', 2)))
    server.middlewares.use((request, response, next) => {
      if (!['GET', 'HEAD'].includes(request.method) || !request.headers.accept?.includes('text/html')) return next()
      const url = new URL(request.url, 'http://localhost')
      if (/%2f|%5c/i.test(url.pathname)) return response.writeHead(400).end()
      const path = url.pathname.replace(/\/$/, '') || '/'
      const redirect = redirects.get(path)
      if (redirect) return response.writeHead(301, { Location: redirect + url.search }).end()
      const file = path === '/' ? '/index.html' : path + (path.endsWith('.html') ? '' : '.html')
      if (path !== '/404' && file !== '/404.html' && existsSync(join(output, file))) {
        request.url = file + url.search
        return next()
      }
      if (/^\/(assets|images|fonts|vendors|legacy|licenses)\//.test(path)) return next()
      const html = readFileSync(join(output, '404.html'))
      response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      response.end(request.method === 'HEAD' ? undefined : html)
    })
  }

  return {
    plugins: [
      { name: 'contact-api', configureServer: mountContactApi, configurePreviewServer: mountStaticPreview },
      {
        name: 'bundle-legacy-styles',
        apply: 'build',
        transformIndexHtml: {
          order: 'pre',
          handler(html) {
            for (const [index, path] of legacyStyles.entries()) {
              html = html.replace(`<link rel="stylesheet" href="${path}">`, index ? '' : `<link rel="stylesheet" href="/${legacyBundle}">`)
            }
            return html
          },
        },
        async generateBundle() {
          const raw = legacyStyles.map((path) =>
            readFileSync(new URL('./public' + path, import.meta.url), 'utf8'),
          ).join('\n')
          const [asset] = await new PurgeCSS().purge({
            content: ['index.html', 'src/**/*.{vue,js,scss}'],
            css: [{ raw, name: legacyBundle }],
          })
          this.emitFile({ type: 'asset', fileName: legacyBundle, source: asset.css })
        },
      },
      {
        name: 'site-metadata',
        transformIndexHtml: {
          order: 'pre',
          handler: (html) => html.replace(/%(SITE_[A-Z_]+)%/g, (token, key) =>
            pageMetadata[key]?.replace(/[&<>"']/g, (character) => htmlEntities[character]) ?? token),
        },
      },
      vue({ template: { transformAssetUrls: { includeAbsolute: false } } }),
      ...(command === 'serve' ? [vueDevTools()] : []),
    ],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(publication.origin ?? ''),
      'import.meta.env.VITE_SITE_INDEXABLE': JSON.stringify(String(publication.indexable)),
    },
    ssgOptions: {
      includedRoutes: (_, routes) => {
        publicRoutes = routes.filter(({ meta, redirect }) => !meta?.notFound && !redirect)
        return [...publicRoutes.map(({ path }) => path), '/404']
      },
      mode: 'production',
      beastiesOptions: false,
      onPageRendered: (_, html) => html
        .replaceAll('<link rel="modulepreload"', '<link rel="modulepreload" fetchpriority="low"')
        .replaceAll('<script type="module"', '<script type="module" fetchpriority="low"'),
      onFinished: () => writeStaticFiles(publication, publicRoutes),
    },
  }
})
