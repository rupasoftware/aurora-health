// Static content for the home page (all copy is pt-BR).
export const homeHero = {
  label: 'Clínica multidisciplinar em São Paulo',
  title: 'Cuidado integral',
  emphasis: 'para toda a família',
  description: 'Consultas médicas, exames diagnósticos e fisioterapia em um só lugar, com atendimento humanizado.',
  careTypes: [
    { icon: 'fa-stethoscope', label: 'Consultas médicas' },
    { icon: 'fa-flask', label: 'Exames laboratoriais' },
    { icon: 'fa-plus-square-o', label: 'Fisioterapia' },
  ],
}

export const homeAbout = {
  label: 'Sobre a Aurora Health',
  title: 'Uma clínica para cada etapa da vida',
  description: 'A Aurora Health é uma clínica multidisciplinar localizada na Avenida Paulista, em São Paulo. Oferece atendimento desde pediatria até geriatria, com foco em acolhimento e qualidade.',
  features: [
    { icon: 'fa-users', label: 'Equipe médica qualificada' },
    { icon: 'fa-medkit', label: '+10 especialidades' },
    { icon: 'fa-calendar-o', label: 'Agendamento facilitado' },
  ],
}

export const homeServices = {
  label: 'Nossos serviços',
  title: 'Saúde completa em um só lugar',
  description: 'Conheça as especialidades médicas, exames e serviços de reabilitação da Aurora Health.',
}

export const visitSteps = [
  { icon: 'fa-calendar-o', title: 'Escolha a especialidade', description: 'Encontre o médico certo para a sua necessidade.' },
  { icon: 'fa-comment-o', title: 'Tire suas dúvidas', description: 'Envie uma mensagem ou ligue para a clínica.' },
  { icon: 'fa-user-md', title: 'Realize sua consulta', description: 'Compareça ao consultório no dia e horário marcados.' },
  { icon: 'fa-heartbeat', title: 'Acompanhe seu tratamento', description: 'Siga as orientações e retorne para reavaliação.' },
]

export const reviews = [
  {
    quote: '“Fui muito bem atendido na ortopedia. O Dr. Carlos explicou tudo com clareza.”',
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
    allServicesAction: 'Ver todos os serviços',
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
  banner: {
    title: 'Perguntas sobre a sua visita?',
    description: 'Encontre os dados de contato da amostra da clínica e horário de atendimento.',
    action: 'Ver horário de atendimento',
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
