import { services } from '../../domains/services/domain/services.js'
import { doctors } from '../../domains/doctors/domain/doctors.js'
import { articles } from '../../domains/blog/domain/articles.js'

export const routes = [
  {
    path: '/sobre',
    alias: ['/aboutus', '/about'],
    component: () => import('../../domains/about/ui/About.vue'),
    meta: { title: 'Sobre', bodyClass: 'demo-home demo-inner demo-aboutus' },
  },
  ...articles.map(({ id, title }) => ({
    path: '/blog/detalhes/' + id,
    alias: ['/blog/details/' + id],
    component: () => import('../../domains/blog/ui/Article.vue'),
    props: { id },
    meta: { title: title, bodyClass: 'demo-home demo-inner demo-editorial' },
  })),
  {
    path: '/blog',
    alias: ['/blog/details/index.html', '/blog/detalhes/index.html'],
    component: () => import('../../domains/blog/ui/Blog.vue'),
    meta: { title: 'Blog', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/politica-de-cancelamento',
    alias: ['/cancellation-policy'],
    component: () => import('../../domains/policies/ui/Cancellation.vue'),
    meta: { title: 'Política de cancelamento', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/contato',
    alias: ['/contactus', '/contact'],
    component: () => import('../../domains/contact/ui/Contact.vue'),
    meta: { title: 'Contato', bodyClass: 'demo-home demo-inner demo-contactus' },
  },
  {
    path: '/aviso-legal',
    alias: ['/disclaimer-policy'],
    component: () => import('../../domains/policies/ui/Disclaimer.vue'),
    meta: { title: 'Aviso legal', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  ...doctors.map(({ id, label }) => ({
    path: '/medicos/detalhes/' + id,
    alias: ['/doctors/details/' + id],
    component: () => import('../../domains/doctors/ui/Details.vue'),
    props: { id },
    meta: { title: label, bodyClass: 'demo-home demo-inner demo-directory' },
  })),
  {
    path: '/medicos',
    alias: ['/doctors', '/doctors/details/index.html', '/medicos/detalhes/index.html'],
    component: () => import('../../domains/doctors/ui/Doctors.vue'),
    meta: { title: 'Médicos', bodyClass: 'demo-home demo-inner demo-directory' },
  },
  {
    path: '/perguntas-frequentes',
    alias: ['/faq'],
    component: () => import('../../domains/faq/ui/Faq.vue'),
    meta: { title: 'Perguntas frequentes', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/',
    alias: ['/home', '/index.html', '/inicio'],
    component: () => import('../../domains/home/ui/Home.vue'),
    meta: { title: 'Aurora Health', bodyClass: 'demo-home home-reference' },
  },
  {
    path: '/precos-e-pagamentos',
    alias: ['/pricing-payment-flow'],
    component: () => import('../../domains/policies/ui/Pricing.vue'),
    meta: { title: 'Preços e formas de pagamento', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/politica-de-privacidade',
    alias: ['/privacy-policy'],
    component: () => import('../../domains/policies/ui/Privacy.vue'),
    meta: { title: 'Política de privacidade', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/politica-de-reembolso',
    alias: ['/refund-policy'],
    component: () => import('../../domains/policies/ui/Refund.vue'),
    meta: { title: 'Política de reembolso', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  ...services.map(({ id, label }) => ({
    path: '/servicos/detalhes/' + id,
    alias: ['/services/details/' + id],
    component: () => import('../../domains/services/ui/Details.vue'),
    props: { id },
    meta: { title: label, bodyClass: 'demo-home demo-inner demo-directory' },
  })),
  {
    path: '/servicos',
    alias: ['/services', '/services/details/index.html', '/servicos/detalhes/index.html'],
    component: () => import('../../domains/services/ui/Services.vue'),
    meta: { title: 'Serviços', bodyClass: 'demo-home demo-inner demo-directory' },
  },
  {
    path: '/termos-e-condicoes',
    alias: ['/terms-conditions'],
    component: () => import('../../domains/policies/ui/Terms.vue'),
    meta: { title: 'Termos e condições', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
]
