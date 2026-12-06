// Service catalog used by navigation, the directory, and the contact context.
export const servicesHeader = {
  title: 'Nossos serviços',
  current: 'Serviços',
  description: 'Conheça as especialidades médicas, exames diagnósticos e serviços de reabilitação oferecidos pela Aurora Health.',
}

export const services = [
  {
    id: '37',
    slug: 'cardiologia',
    label: 'Cardiologia',
    icon: 'fa-heartbeat',
    category: 'Atendimento especializado',
    summary: 'Consultas para avaliação da saúde do coração, hipertensão, prevenção de doenças cardiovasculares e acompanhamento cardiológico.',
    shortSummary: 'Saúde do coração e sistema circulatório',
  },
  {
    id: '38',
    slug: 'pediatria',
    label: 'Pediatria',
    icon: 'fa-child',
    category: 'Atendimento especializado',
    summary: 'Consultas de rotina, vacinação, acompanhamento do crescimento e desenvolvimento para crianças e adolescentes.',
    shortSummary: 'Cuidados com crianças e adolescentes',
  },
  {
    id: '35',
    slug: 'otorrinolaringologia',
    label: 'Otorrinolaringologia',
    icon: 'fa-headphones',
    category: 'Atendimento especializado',
    summary: 'Consultas para ouvido, nariz, garganta, problemas auditivos, sinusite e outras condições da região.',
    shortSummary: 'Ouvido, nariz e garganta',
  },
  {
    id: '36',
    slug: 'dermatologia',
    label: 'Dermatologia',
    icon: 'fa-hand-paper-o',
    category: 'Atendimento especializado',
    summary: 'Consultas para doenças da pele, cabelo, couro cabeludo e unhas, incluindo acne, eczema, psoríase e micoses.',
    shortSummary: 'Saúde da pele, cabelo e unhas',
  },
  {
    id: '39',
    slug: 'ortopedia',
    label: 'Ortopedia',
    icon: 'fa-plus-square-o',
    category: 'Atendimento especializado',
    summary: 'Consultas para ossos, articulações, lesões esportivas, fraturas, artroses e problemas de mobilidade e coluna.',
    shortSummary: 'Ossos, articulações e mobilidade',
  },
  {
    id: '40',
    slug: 'ginecologia-e-obstetricia',
    label: 'Ginecologia e Obstetrícia',
    icon: 'fa-heart-o',
    category: 'Atendimento especializado',
    summary: 'Saúde da mulher em todas as fases: consultas ginecológicas, planejamento familiar, pré-natal e menopausa.',
    shortSummary: 'Saúde da mulher em todas as fases',
  },
  {
    id: '41',
    slug: 'medicina-de-familia-e-diabetologia',
    label: 'Medicina de Família e Diabetologia',
    icon: 'fa-stethoscope',
    category: 'Atenção primária',
    summary: 'Consultas gerais de saúde, cuidados preventivos, check-ups e acompanhamento do diabetes e hipertensão.',
    shortSummary: 'Atenção primária e diabetes',
  },
  {
    id: '42',
    slug: 'cirurgia-geral',
    label: 'Cirurgia Geral',
    icon: 'fa-medkit',
    category: 'Atendimento especializado',
    summary: 'Consultas cirúrgicas, avaliação de encaminhamentos, cirurgias de pequeno porte e pós-operatório.',
    shortSummary: 'Cirurgias e procedimentos',
  },
  {
    id: '43',
    slug: 'laboratorio-e-diagnostico',
    label: 'Laboratório e Diagnóstico',
    icon: 'fa-flask',
    category: 'Diagnósticos',
    summary: 'Coleta de amostras, exames de sangue, urina, solicitação de testes e interpretação de resultados.',
    shortSummary: 'Exames laboratoriais',
  },
  {
    id: '46',
    slug: 'psiquiatria-e-neuropsiquiatria',
    label: 'Psiquiatria e Neuropsiquiatria',
    icon: 'fa-comments-o',
    category: 'Atendimento especializado',
    summary: 'Consultas de saúde mental para ansiedade, depressão, transtornos de humor, estresse e insônia.',
    shortSummary: 'Saúde mental e bem-estar',
  },
  {
    id: '47',
    slug: 'fisioterapia',
    label: 'Fisioterapia',
    icon: 'fa-wheelchair',
    category: 'Reabilitação',
    summary: 'Avaliação funcional, reabilitação ortopédica, neurológica e acompanhamento da mobilidade após lesões ou cirurgias.',
    shortSummary: 'Reabilitação e fisioterapia',
  },
  {
    id: 'geriatria',
    slug: 'geriatria',
    label: 'Geriatria',
    icon: 'fa-user-md',
    category: 'Atendimento especializado',
    summary: 'Acompanhamento da saúde de pessoas idosas, com atenção à autonomia, à mobilidade e à qualidade de vida.',
    shortSummary: 'Saúde e longevidade ativa',
  },
]

// Service directory copy and calls to action.
export const servicesDirectory = {
  title: 'Navegar nas especialidades',
  description: 'Veja o que cada serviço cobre e encontre a página certa para sua pergunta.',
}

// Action label shown on each service card.
export const serviceCardContent = {
  action: 'Explorar o serviço',
}

// Service detail page labels and sidebar copy.
export const serviceDetailsContent = {
  parentLabel: 'Serviços',
  contactAction: 'Envie uma pergunta',
  aboutTitle: 'Sobre este serviço',
  topicsTitle: 'Principais temas',
  factsTitle: 'Informações sobre o serviço',
  audienceLabel: 'Para quem é',
  enquiryLabel: 'Perguntas para a clínica',
  disclaimer: 'As informações de serviço são ilustrativas.',
  doctorsTitle: 'Médicos desta especialidade',
  doctorsLabel: 'Nossa equipe',
  relatedTitle: 'Serviços relacionados',
}
