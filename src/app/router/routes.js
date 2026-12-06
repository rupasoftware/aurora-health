// Route table for the Aurora Health single-page application.
import { services } from '../../domains/services/content.js'
import { doctors } from '../../domains/doctors/content.js'
import { articles } from '../../domains/blog/content.js'
import { policies } from '../../domains/policies/content.js'

const Policy = () => import('../../domains/policies/Policy.vue')

// Policy pages share one component and layout; only the content object differs.
function policyRoute(path, alias, policy) {
  return {
    path,
    alias: [alias],
    component: Policy,
    props: { policy },
    meta: { title: policy.title, bodyClass: 'demo-home demo-inner demo-editorial' },
  }
}

export const routes = [
  {
    path: '/sobre',
    alias: ['/aboutus', '/about'],
    component: () => import('../../domains/about/About.vue'),
    meta: { title: 'Sobre', bodyClass: 'demo-home demo-inner demo-aboutus' },
  },
  // Detailed article pages, generated from the blog catalog.
  ...articles.map(({ id, title }) => ({
    path: '/blog/detalhes/' + id,
    alias: ['/blog/details/' + id],
    component: () => import('../../domains/blog/Article.vue'),
    props: { id },
    meta: { title: title, bodyClass: 'demo-home demo-inner demo-editorial' },
  })),
  {
    path: '/blog',
    alias: ['/blog/details/index.html', '/blog/detalhes/index.html'],
    component: () => import('../../domains/blog/Blog.vue'),
    meta: { title: 'Blog', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  policyRoute('/politica-de-cancelamento', '/cancellation-policy', policies.cancellation),
  {
    path: '/contato',
    alias: ['/contactus', '/contact'],
    component: () => import('../../domains/contact/ContactPage.vue'),
    meta: { title: 'Contato', bodyClass: 'demo-home demo-inner demo-contactus' },
  },
  policyRoute('/aviso-legal', '/disclaimer-policy', policies.disclaimer),
  // Detailed doctor pages, generated from the doctor catalog.
  ...doctors.map(({ id, label }) => ({
    path: '/medicos/detalhes/' + id,
    alias: ['/doctors/details/' + id],
    component: () => import('../../domains/doctors/Details.vue'),
    props: { id },
    meta: { title: label, bodyClass: 'demo-home demo-inner demo-directory' },
  })),
  {
    path: '/medicos',
    alias: ['/doctors', '/doctors/details/index.html', '/medicos/detalhes/index.html'],
    component: () => import('../../domains/doctors/Doctors.vue'),
    meta: { title: 'Médicos', bodyClass: 'demo-home demo-inner demo-directory' },
  },
  {
    path: '/perguntas-frequentes',
    alias: ['/faq'],
    component: () => import('../../domains/faq/Faq.vue'),
    meta: { title: 'Perguntas frequentes', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/',
    alias: ['/home', '/index.html', '/inicio'],
    component: () => import('../../domains/home/Home.vue'),
    meta: { title: 'Aurora Health', bodyClass: 'demo-home home-reference' },
  },
  policyRoute('/precos-e-pagamentos', '/pricing-payment-flow', policies.pricing),
  policyRoute('/politica-de-privacidade', '/privacy-policy', policies.privacy),
  policyRoute('/politica-de-reembolso', '/refund-policy', policies.refund),
  // Detailed service pages, generated from the service catalog.
  ...services.map(({ id, label }) => ({
    path: '/servicos/detalhes/' + id,
    alias: ['/services/details/' + id],
    component: () => import('../../domains/services/Details.vue'),
    props: { id },
    meta: { title: label, bodyClass: 'demo-home demo-inner demo-directory' },
  })),
  {
    path: '/servicos',
    alias: ['/services', '/services/details/index.html', '/servicos/detalhes/index.html'],
    component: () => import('../../domains/services/Services.vue'),
    meta: { title: 'Serviços', bodyClass: 'demo-home demo-inner demo-directory' },
  },
  policyRoute('/termos-e-condicoes', '/terms-conditions', policies.terms),
]
