import { createRouter, createWebHistory } from 'vue-router'
import { site } from '../config/site.js'
import { routes } from './routes.js'

// Resolve a hash to the element that should receive focus/scroll.
// The contact form uses a translated anchor (#contact-message -> #mensagem).
function resolveHashTarget(hash) {
  const section = hash === '#contact-message' ? 'mensagem' : hash.slice(1)
  return section ? document.getElementById(section) : null
}

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...routes,
    {
      path: '/:pathMatch(.*)*',
      component: () => import('../../shared/ui/NotFound.vue'),
      meta: { title: 'Página não encontrada', bodyClass: 'demo-home demo-inner' },
    },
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
})

// Keep the document title and page-level class in sync with route metadata.
router.afterEach((to) => {
  document.title = to.meta.title === site.name ? site.name : to.meta.title + ' | ' + site.name
  document.body.className = to.meta.bodyClass
})
