import { useHead, useSeoMeta } from '@unhead/vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '../config/site.js'
import { imageUrl } from '../../shared/utils/imageUrl.js'

export function usePageMetadata() {
  const route = useRoute()
  const origin = import.meta.env.VITE_SITE_URL
  const canonical = computed(() => {
    if (!origin || route.meta.notFound) return
    return new URL(route.matched[0]?.aliasOf?.path ?? route.path, origin).href
  })
  const title = computed(() => route.meta.title === site.name ? site.name : `${route.meta.title} | ${site.name}`)
  const socialImage = computed(() => {
    const image = route.meta.image ?? imageUrl('brand/logo.png')
    return origin ? new URL(image, origin).href : image.startsWith('https:') ? image : undefined
  })

  useSeoMeta({
    title,
    description: () => route.meta.description,
    robots: () => canonical.value && import.meta.env.VITE_SITE_INDEXABLE === 'true' ? 'index, follow' : 'noindex, follow',
    ogTitle: title,
    ogDescription: () => route.meta.description,
    ogUrl: canonical,
    ogSiteName: site.name,
    ogLocale: 'pt_BR',
    ogType: () => route.meta.article ? 'article' : 'website',
    ogImage: socialImage,
    ogImageAlt: () => route.meta.image ? `Imagem ilustrativa de ${route.meta.title}` : `Logotipo da ${site.name}`,
    twitterCard: () => route.meta.image ? 'summary_large_image' : 'summary',
    twitterTitle: title,
    twitterDescription: () => route.meta.description,
    twitterImage: socialImage,
  })

  useHead(() => ({
    htmlAttrs: { lang: site.language },
    bodyAttrs: { class: route.meta.bodyClass },
    link: [
      ...(canonical.value ? [{ rel: 'canonical', href: canonical.value }] : []),
      ...(!route.meta.notFound && route.path !== '/' ? [{
        rel: 'preload', as: 'image', href: imageUrl('facilities/clinic-lobby.webp'), fetchpriority: 'high',
      }] : []),
    ],
    script: canonical.value ? [{
      key: 'page-schema',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': route.path === '/' ? 'WebSite' : 'WebPage',
        name: route.meta.title,
        url: canonical.value,
        description: route.meta.description,
        inLanguage: site.language,
      }).replace(/</g, '\\u003c'),
    }] : [],
  }))
}
