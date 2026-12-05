// Static content for the home page (all copy is pt-BR).
export const homeHero = {
  title: 'Cuidado integral para toda a família',
  description: 'Consultas médicas, exames diagnósticos e fisioterapia em um só lugar, com atendimento humanizado da pediatria à geriatria na Avenida Paulista.',
  careTypes: [
    'Consultas médicas',
    'Exames laboratoriais',
    'Fisioterapia',
  ],
}

export const homeAbout = {
  title: 'Uma clínica para cada etapa da vida',
  description: 'A Aurora Health é uma clínica multidisciplinar localizada na Avenida Paulista, em São Paulo. Oferecemos atendimento integrado desde a pediatria até a geriatria, unindo acolhimento humano, diagnósticos ágeis e rigor clínico.',
  features: [
    { label: 'Equipe qualificada', description: 'Corpo clínico experiente' },
    { label: '+10 especialidades', description: 'Cuidado no mesmo lugar' },
    { label: 'Agendamento ágil', description: 'Horários flexíveis' },
  ],
}

export const homeServices = {
  title: 'Saúde completa em um só lugar',
  description: 'Conheça as especialidades médicas, exames diagnósticos e serviços de reabilitação da Aurora Health.',
}

export const visitSteps = [
  { icon: 'fa-calendar-o', title: 'Escolha a especialidade', description: 'Encontre o médico certo para a sua necessidade.' },
  { icon: 'fa-comment-o', title: 'Tire suas dúvidas', description: 'Envie uma mensagem ou ligue para a clínica.' },
  { icon: 'fa-user-md', title: 'Realize sua consulta', description: 'Compareça ao consultório no dia e horário marcados.' },
  { icon: 'fa-heartbeat', title: 'Acompanhe seu tratamento', description: 'Siga as orientações e retorne para reavaliação.' },
]

export const reviews = [
  {
    quote: '“Fui muito bem atendido na ortopedia. O Dr. Carlos explicou tudo com clareza e me passou muita segurança no tratamento.”',
    author: 'Marcos Vinícius S.',
  },
  {
    quote: '“A Dra. Fernanda é ótima com crianças. Meu filho saiu da consulta tranquilo.”',
    author: 'Patrícia L. M.',
  },
  {
    quote: '“Excelente atendimento em cardiologia. Recomendo a todos.”',
    author: 'Roberto A. C.',
  },
]

// Section copy, calls to action, and accessibility labels for the home page.
export const homeSections = {
  hero: {
    careTypesLabel: 'Tipos de cuidados',
    questionAction: 'Envie uma pergunta',
    servicesAction: 'Explorar serviços',
    aboutAction: 'Saiba mais sobre nós',
    servicesContactAction: 'Consultar disponibilidade',
  },
  visit: {
    label: 'Seu atendimento',
    title: 'Como funciona o atendimento',
    description: 'Do primeiro contato ao acompanhamento.',
  },
  faq: {
    label: 'Dúvidas comuns',
    title: 'Perguntas frequentes',
    description: 'Confira as principais dúvidas sobre os serviços e o funcionamento da clínica.',
    action: 'Ver todas as perguntas',
  },
  team: {
    label: 'A nossa equipe',
    title: 'Conheçam nossos médicos',
    description: 'Escolha o médico ideal para a sua necessidade.',
    action: 'Ver todos os médicos',
    trackLabel: 'Perfis médicos ilustrativos',
    controlsLabel: 'Perfis médicos de rolagem',
    previousLabel: 'Perfis anteriores',
    nextLabel: 'Próximos perfis',
  },
  reviews: {
    title: 'Relatos ilustrativos de pacientes',
    controlsLabel: 'Escolher avaliação de exemplo',
    itemLabel: 'Mostrar avaliação de exemplo',
  },
}
