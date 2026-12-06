import { routes } from './routes.js'

const notFound = {
  component: () => import('@/shared/pages/NotFoundPage.vue'),
  meta: {
    title: 'Página não encontrada',
    description: 'A página solicitada não está disponível. Volte ao início para explorar a demonstração da Aurora Health.',
    bodyClass: 'demo-home demo-inner',
    notFound: true,
  },
}

// Resolve a hash to the element that should receive focus/scroll.
// The contact form uses a translated anchor (#contact-message -> #mensagem).
function resolveHashTarget(hash) {
  const section = hash === '#contact-message' ? 'mensagem' : hash.slice(1)
  return section ? document.getElementById(section) : null
}

export const routerOptions = {
  routes: [
    ...routes.flatMap(({ alias = [], ...route }) => [
      { ...route, legacyAliases: alias },
      ...alias.map((path) => ({ path, redirect: route.path, sensitive: route.sensitive })),
    ]),
    { path: '/404', ...notFound },
    { path: '/:pathMatch(.*)*', ...notFound },
  ],
  scrollBehavior(to, from, savedPosition) {
    // Restore the previous position on back/forward navigation.
    if (savedPosition) return savedPosition

    // Scroll to the requested section, offset by the sticky header height.
    const target = resolveHashTarget(to.hash)
    if (target) {
      const header = document.querySelector('.mainmenu-area')
      return { el: target, top: header?.offsetHeight ?? 0 }
    }

    // Start new pages at the top.
    if (to.path !== from.path) return { top: 0 }
  },
}
