import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { contactPath, createContactHandler } from './server/contact.js'

import { site } from './src/app/config/site.js'
import { defaultImageBase } from './src/shared/ui/imageUrl.js'

const metadata = { SITE_LANGUAGE: site.language, SITE_DESCRIPTION: site.description, SITE_NAME: site.name }
const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd())
  const configuredImageBase = env.VITE_R2_IMAGES_URL?.trim().replace(/\/+$/, '')
  const imageBase = configuredImageBase || defaultImageBase
  if (configuredImageBase && configuredImageBase !== '/images') {
    const url = URL.parse(imageBase)
    if (!url || url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || /[\s<>"'()\\]/.test(imageBase)) {
      throw new Error('VITE_R2_IMAGES_URL deve ser uma URL HTTPS pública sem credenciais, query ou fragmento.')
    }
  }
  const pageMetadata = { ...metadata, SITE_IMAGES_URL: imageBase }
  function mountContactApi(server) {
    const contact = createContactHandler(loadEnv(mode, process.cwd(), ['MAILTRAP_', 'CONTACT_EMAIL_']))
    server.middlewares.use((request, response, next) => {
      if (request.url?.split('?')[0] === contactPath) return contact(request, response)
      next()
    })
  }

  return {
    plugins: [
      { name: 'contact-api', configureServer: mountContactApi, configurePreviewServer: mountContactApi },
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
  }
})
