import { services } from '../../domains/services/content.js'
import { doctors } from '../../domains/doctors/content.js'
import { articles } from '../../domains/blog/content.js'
import { policies } from '../../domains/policies/content.js'

const Policy = () => import('../../domains/policies/Policy.vue')

export const routes = [
  {
    path: '/sobre',
    alias: ['/aboutus', '/about'],
    component: () => import('../../domains/about/About.vue'),
    meta: { title: 'Sobre', bodyClass: 'demo-home demo-inner demo-aboutus' },
  },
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
  {
    path: '/politica-de-cancelamento',
    alias: ['/cancellation-policy'],
    component: Policy,
    props: { policy: policies.cancellation },
    meta: { title: policies.cancellation.title, bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/contato',
    alias: ['/contactus', '/contact'],
    component: () => import('../../domains/contact/Contact.vue'),
    meta: { title: 'Contato', bodyClass: 'demo-home demo-inner demo-contactus' },
  },
  {
    path: '/aviso-legal',
    alias: ['/disclaimer-policy'],
    component: Policy,
    props: { policy: policies.disclaimer },
    meta: { title: policies.disclaimer.title, bodyClass: 'demo-home demo-inner demo-editorial' },
  },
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
  {
    path: '/precos-e-pagamentos',
    alias: ['/pricing-payment-flow'],
    component: Policy,
    props: { policy: policies.pricing },
    meta: { title: policies.pricing.title, bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/politica-de-privacidade',
    alias: ['/privacy-policy'],
    component: Policy,
    props: { policy: policies.privacy },
    meta: { title: policies.privacy.title, bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/politica-de-reembolso',
    alias: ['/refund-policy'],
    component: Policy,
    props: { policy: policies.refund },
    meta: { title: policies.refund.title, bodyClass: 'demo-home demo-inner demo-editorial' },
  },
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
  {
    path: '/termos-e-condicoes',
    alias: ['/terms-conditions'],
    component: Policy,
    props: { policy: policies.terms },
    meta: { title: policies.terms.title, bodyClass: 'demo-home demo-inner demo-editorial' },
  },
]
