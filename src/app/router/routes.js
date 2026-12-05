import { services } from '../../domains/services/domain/services.js'
import { doctors } from '../../domains/doctors/domain/doctors.js'
import { articles } from '../../domains/blog/domain/articles.js'

export const routes = [
  {
    path: '/sobre',
    alias: ['/aboutus', '/about'],
    component: () => import('../../domains/about/ui/AboutPage.vue'),
    meta: { title: 'Sobre', bodyClass: 'demo-home demo-inner demo-aboutus' },
  },
  ...articles.map(({ id, title }) => ({
    path: '/blog/detalhes/' + id,
    alias: ['/blog/details/' + id],
    component: () => import('../../domains/blog/ui/ArticlePage.vue'),
    props: { id },
    meta: { title: title, bodyClass: 'demo-home demo-inner demo-editorial' },
  })),
  {
    path: '/blog',
    alias: ['/blog/details/index.html', '/blog/detalhes/index.html'],
    component: () => import('../../domains/blog/ui/BlogPage.vue'),
    meta: { title: 'Blog', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/politica-de-cancelamento',
    alias: ['/cancellation-policy'],
    component: () => import('../../domains/policies/ui/CancellationPolicyPage.vue'),
    meta: { title: 'Política de cancelamento', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/contato',
    alias: ['/contactus', '/contact'],
    component: () => import('../../domains/contact/ui/ContactPage.vue'),
    meta: { title: 'Contato', bodyClass: 'demo-home demo-inner demo-contactus' },
  },
  {
    path: '/aviso-legal',
    alias: ['/disclaimer-policy'],
    component: () => import('../../domains/policies/ui/DisclaimerPolicyPage.vue'),
    meta: { title: 'Aviso legal', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  ...doctors.map(({ id, label }) => ({
    path: '/medicos/detalhes/' + id,
    alias: ['/doctors/details/' + id],
    component: () => import('../../domains/doctors/ui/DoctorDetailsPage.vue'),
    props: { id },
    meta: { title: label, bodyClass: 'demo-home demo-inner demo-directory' },
  })),
  {
    path: '/medicos',
    alias: ['/doctors', '/doctors/details/index.html', '/medicos/detalhes/index.html'],
    component: () => import('../../domains/doctors/ui/DoctorsPage.vue'),
    meta: { title: 'Médicos', bodyClass: 'demo-home demo-inner demo-directory' },
  },
  {
    path: '/perguntas-frequentes',
    alias: ['/faq'],
    component: () => import('../../domains/faq/ui/FaqPage.vue'),
    meta: { title: 'Perguntas frequentes', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/',
    alias: ['/home', '/index.html', '/inicio'],
    component: () => import('../../domains/home/ui/HomePage.vue'),
    meta: { title: 'Aurora Health', bodyClass: 'demo-home home-reference' },
  },
  {
    path: '/precos-e-pagamentos',
    alias: ['/pricing-payment-flow'],
    component: () => import('../../domains/policies/ui/PricingPaymentFlowPage.vue'),
    meta: { title: 'Preços e formas de pagamento', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/politica-de-privacidade',
    alias: ['/privacy-policy'],
    component: () => import('../../domains/policies/ui/PrivacyPolicyPage.vue'),
    meta: { title: 'Política de privacidade', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/politica-de-reembolso',
    alias: ['/refund-policy'],
    component: () => import('../../domains/policies/ui/RefundPolicyPage.vue'),
    meta: { title: 'Política de reembolso', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  ...services.map(({ id, label }) => ({
    path: '/servicos/detalhes/' + id,
    alias: ['/services/details/' + id],
    component: () => import('../../domains/services/ui/ServiceDetailsPage.vue'),
    props: { id },
    meta: { title: label, bodyClass: 'demo-home demo-inner demo-directory' },
  })),
  {
    path: '/servicos',
    alias: ['/services', '/services/details/index.html', '/servicos/detalhes/index.html'],
    component: () => import('../../domains/services/ui/ServicesPage.vue'),
    meta: { title: 'Serviços', bodyClass: 'demo-home demo-inner demo-directory' },
  },
  {
    path: '/termos-e-condicoes',
    alias: ['/terms-conditions'],
    component: () => import('../../domains/policies/ui/TermsConditionsPage.vue'),
    meta: { title: 'Termos e condições', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
]
