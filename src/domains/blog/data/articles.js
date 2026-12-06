import { imageUrl } from '../../../shared/utils/imageUrl.js'

// Static content for the blog listing (all copy is pt-BR).
export const blogHeader = {
  title: 'Blog da clínica',
  description: 'Guias práticos para encontrar informações clínicas, comparar especialidades e tirar dúvidas antes da sua visita.',
}

export const featuredArticle = {
  "id": "check-up-anual",
  "slug": "check-up-anual",
  "title": "Check-up anual: quais exames acompanhar em cada fase da vida",
  "summary": "Entenda como o acompanhamento preventivo regular com clínica médica, cardiologia e exames laboratoriais ajuda a identificar alterações precocemente e cuidar da saúde de toda a família.",
  "cover": imageUrl('services/family-consultation.webp'),
  "author": "Dr. Roberto Almeida Santos",
  "authorSpecialty": "Medicina da Família",
  "category": "Saúde e prevenção",
  "date": "12 Nov 2026",
  "readingTime": "5 min de leitura"
}

export const articles = [
  featuredArticle,
  {
    id: '7',
    slug: 'planejar-primeira-visita',
    category: 'Guia do paciente',
    cover: imageUrl('facilities/clinic-lobby.webp'),
    title: 'Como planejar sua primeira visita',
    summary:
      'Use uma lista de verificação curta para organizar documentos, anotar sintomas e escrever perguntas antes de chegar à clínica.',
  },
  {
    id: '9',
    slug: 'informacoes-da-aurora-health',
    category: 'Especialidades',
    cover: imageUrl('blog/blog-pediatrics.webp'),
    title: 'Onde encontrar informações da Aurora Health',
    summary: 'Confira o horário de atendimento, endereço, telefones e respostas rápidas na seção de perguntas frequentes.',
  },
  {
    id: '12',
    slug: 'preencher-formulario-de-contato',
    category: 'Guia do paciente',
    cover: imageUrl('blog/blog-contact.webp'),
    title: 'Como preencher o formulário de contato',
    summary: 'Escolha o assunto, adicione contexto e envie sua pergunta à equipe da clínica.',
  },
  {
    id: '10',
    slug: 'navegar-pelos-servicos',
    category: 'Especialidades',
    cover: imageUrl('blog/blog-specialty.webp'),
    title: 'Como navegar pelos serviços da clínica',
    summary: 'Entenda a relação entre cada especialidade, os médicos responsáveis e os exames relacionados.',
  },
  {
    id: '11',
    slug: 'escolher-especialidade-certa',
    category: 'Saúde e prevenção',
    cover: imageUrl('blog/blog-orthopedics.webp'),
    title: 'Como escolher a especialidade certa',
    summary: 'Saiba qual médico procurar de acordo com seu sintoma, idade e histórico de saúde.',
  },
  {
    id: '14',
    slug: 'o-que-esperar-do-site',
    category: 'Equipe',
    cover: imageUrl('blog/blog-team.webp'),
    title: 'O que esperar do site da Aurora Health',
    summary: 'Conheça as páginas principais, como funciona o agendamento de dúvidas e quais informações estão disponíveis.',
  },
]

// Listing page groups, byline, and calls to action.
export const blogSections = {
  parentLabel: 'Blog',
  bylinePrefix: 'Por ',
  visitTitle: 'Visita e contato',
  servicesTitle: 'Conheça os serviços e os perfis médicos',
  readAction: 'Ler artigo',
}
