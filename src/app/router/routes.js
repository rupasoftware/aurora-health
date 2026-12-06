// Route table for the Aurora Health single-page application.
import { services } from '../../domains/services/data/services.js'
import { doctors } from '../../domains/doctors/data/doctors.js'
import { articles } from '../../domains/blog/data/articles.js'
import { policies } from '../../domains/policies/data/policies.js'

const Policy = () => import('../../domains/policies/pages/PolicyPage.vue')

// Policy pages share one component and layout; only the content object differs.
function policyRoute(path, alias, policy, description) {
  return {
    path,
    alias: [alias],
    component: Policy,
    props: { policy },
    meta: { title: policy.title, description, bodyClass: 'demo-home demo-inner demo-editorial' },
  }
}

export const routes = [
  {
    path: '/sobre',
    alias: ['/aboutus', '/about'],
    component: () => import('../../domains/about/pages/AboutPage.vue'),
    meta: { title: 'Sobre', description: 'Conheça a proposta, os valores e os espaços ilustrativos da Aurora Health, um site demonstrativo de clínica multidisciplinar.', bodyClass: 'demo-home demo-inner demo-aboutus' },
  },
  // Detailed article pages, generated from the blog catalog.
  ...articles.map(({ id, slug, title, summary, cover }) => ({
    path: '/blog/detalhes/' + slug,
    alias: ['/blog/details/' + id, ...(id === slug ? [] : ['/blog/detalhes/' + id])],
    sensitive: true,
    component: () => import('../../domains/blog/pages/ArticlePage.vue'),
    props: { slug },
    meta: { title, description: summary, image: cover, article: true, bodyClass: 'demo-home demo-inner demo-editorial' },
  })),
  {
    path: '/blog',
    alias: ['/blog/details/index.html', '/blog/detalhes/index.html'],
    component: () => import('../../domains/blog/pages/BlogPage.vue'),
    meta: { title: 'Blog', description: 'Explore guias ilustrativos sobre prevenção, especialidades médicas e preparação para uma visita no blog demonstrativo da Aurora Health.', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  policyRoute('/politica-de-cancelamento', '/cancellation-policy', policies.cancellation, 'Consulte as orientações de exemplo da Aurora Health sobre remarcação e cancelamento de visitas no site demonstrativo.'),
  {
    path: '/contato',
    alias: ['/contactus', '/contact'],
    component: () => import('../../domains/contact/pages/ContactPage.vue'),
    meta: { title: 'Contato', description: 'Experimente o formulário de contato da Aurora Health e veja como selecionar o assunto, a especialidade e o canal de retorno neste site demonstrativo.', bodyClass: 'demo-home demo-inner demo-contactus' },
  },
  policyRoute('/aviso-legal', '/disclaimer-policy', policies.disclaimer, 'Entenda a finalidade demonstrativa da Aurora Health e os limites do conteúdo informativo apresentado no site.'),
  // Detailed doctor pages, generated from the doctor catalog.
  ...doctors.map(({ id, slug, label, specialty, expertise, portrait }) => ({
    path: '/medicos/detalhes/' + slug,
    alias: ['/doctors/details/' + id, ...(id === slug ? [] : ['/medicos/detalhes/' + id])],
    sensitive: true,
    component: () => import('../../domains/doctors/pages/DoctorDetailsPage.vue'),
    props: { slug },
    meta: { title: label, description: `Perfil fictício de ${label} em ${specialty}. Conheça as áreas ilustrativas de atuação, como ${expertise.slice(0, 2).join(' e ')}.`, image: portrait, bodyClass: 'demo-home demo-inner demo-directory' },
  })),
  {
    path: '/medicos',
    alias: ['/doctors', '/doctors/details/index.html', '/medicos/detalhes/index.html'],
    component: () => import('../../domains/doctors/pages/DoctorsPage.vue'),
    meta: { title: 'Médicos', description: 'Explore os perfis fictícios da equipe médica, filtre por especialidade e conheça as áreas de atuação ilustradas na Aurora Health.', bodyClass: 'demo-home demo-inner demo-directory' },
  },
  {
    path: '/perguntas-frequentes',
    alias: ['/faq'],
    component: () => import('../../domains/faq/pages/FaqPage.vue'),
    meta: { title: 'Perguntas frequentes', description: 'Encontre respostas sobre navegação, preparação para visitas e uso do formulário de contato no site demonstrativo da Aurora Health.', bodyClass: 'demo-home demo-inner demo-editorial' },
  },
  {
    path: '/',
    alias: ['/home', '/index.html', '/inicio'],
    component: () => import('../../domains/home/pages/HomePage.vue'),
    meta: { title: 'Aurora Health', description: 'Explore a Aurora Health, uma demonstração de site para clínica multidisciplinar com catálogo de especialidades, equipe fictícia e guias em português.', bodyClass: 'demo-home home-reference' },
  },
  policyRoute('/precos-e-pagamentos', '/pricing-payment-flow', policies.pricing, 'Veja as orientações demonstrativas sobre preços e formas de pagamento e saiba como encaminhar dúvidas pelo formulário de contato.'),
  policyRoute('/politica-de-privacidade', '/privacy-policy', policies.privacy, 'Saiba quais dados o formulário da Aurora Health solicita, como a mensagem de teste é encaminhada e quais informações sensíveis devem ser evitadas.'),
  policyRoute('/politica-de-reembolso', '/refund-policy', policies.refund, 'Conheça as orientações de exemplo da Aurora Health para perguntas sobre reembolso neste site demonstrativo.'),
  // Detailed service pages, generated from the service catalog.
  ...services.map(({ id, slug, label, summary }) => ({
    path: '/servicos/detalhes/' + slug,
    alias: ['/services/details/' + id, ...(id === slug ? [] : ['/servicos/detalhes/' + id])],
    sensitive: true,
    component: () => import('../../domains/services/pages/ServiceDetailsPage.vue'),
    props: { slug },
    meta: { title: label, description: summary, bodyClass: 'demo-home demo-inner demo-directory' },
  })),
  {
    path: '/servicos',
    alias: ['/services', '/services/details/index.html', '/servicos/detalhes/index.html'],
    component: () => import('../../domains/services/pages/ServicesPage.vue'),
    meta: { title: 'Serviços', description: 'Explore o catálogo demonstrativo de especialidades, exames e reabilitação da Aurora Health e veja como cada serviço é apresentado.', bodyClass: 'demo-home demo-inner demo-directory' },
  },
  policyRoute('/termos-e-condicoes', '/terms-conditions', policies.terms, 'Leia os termos de uso da Aurora Health, incluindo a finalidade demonstrativa do site e as orientações para usar o formulário de contato.'),
]
