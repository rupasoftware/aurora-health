import { createRouter, createWebHistory } from 'vue-router'
import { site } from '../config/site.js'
import { routes } from './routes.js'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...routes,
    {
      path: '/:pathMatch(.*)*',
      component: () => import('../../shared/ui/NotFoundPage.vue'),
      meta: { title: 'Página não encontrada', bodyClass: 'demo-home demo-inner' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    const section = to.hash === '#contact-message' ? 'mensagem' : to.hash.slice(1)
    const target = section && document.getElementById(section)
    if (target) {
      const header = document.querySelector('.mainmenu-area')
      return { el: target, top: header?.offsetHeight ?? 0 }
    }
    if (to.path !== from.path) return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title === site.name ? site.name : to.meta.title + ' | ' + site.name
  document.body.className = to.meta.bodyClass
})
