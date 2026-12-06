import { imageUrl } from '../../../shared/utils/imageUrl.js'

// Doctor directory. `featuredExpertise` indexes select the tags shown on cards.
export const doctorsHeader = {
  title: 'Nossa equipe médica',
  current: 'Médicos',
  description: 'Conheça os especialistas da Aurora Health, suas áreas de atuação e escolha o profissional ideal para o seu atendimento.',
}

export const doctors = [
  {
    id: '11',
    slug: 'carlos-eduardo-silva',
    portrait: imageUrl('doctors/portrait-11.webp'),
    label: 'Dr. Carlos Eduardo Silva',
    specialty: 'Ortopedia',
    experience: '12 anos de experiência',
    expertise: ['Dor nas articulações', 'Lesões esportivas', 'Cuidados com fraturas', 'Condições da coluna'],
    audience: 'Adultos e idosos',
    featuredExpertise: [0, 1],
  },
  {
    id: '12',
    slug: 'fernanda-oliveira-costa',
    portrait: imageUrl('doctors/portrait-12.webp'),
    label: 'Dra. Fernanda Oliveira Costa',
    specialty: 'Pediatria',
    experience: '8 anos de experiência',
    expertise: [
      'Cuidados preventivos',
      'Desenvolvimento infantil',
      'Acompanhamento do recém-nascido',
      'Saúde do adolescente',
    ],
    audience: 'Crianças e adolescentes',
    featuredExpertise: [1, 0],
  },
  {
    id: '13',
    slug: 'roberto-almeida-santos',
    portrait: imageUrl('doctors/portrait-13.webp'),
    label: 'Dr. Roberto Almeida Santos',
    specialty: 'Medicina da Família',
    experience: '10 anos de experiência',
    expertise: [
      'Preocupações gerais de saúde',
      'Visitas preventivas',
      'Acompanhamento do diabetes',
      'Coordenação de cuidados',
    ],
    audience: 'Adultos e idosos',
    featuredExpertise: [0, 2],
  },
  {
    id: '14',
    slug: 'juliana-mendes-pereira',
    portrait: imageUrl('doctors/portrait-14.webp'),
    label: 'Dra. Juliana Mendes Pereira',
    specialty: 'Dermatologia',
    experience: '9 anos de experiência',
    expertise: [
      'Doenças da pele',
      'Queda de cabelo e couro cabeludo',
      'Unhas e micoses',
      'Acompanhamento dermatológico',
    ],
    audience: 'Adolescentes e adultos',
    featuredExpertise: [0, 1],
  },
  {
    id: '18',
    slug: 'mariana-rocha-lima',
    portrait: imageUrl('doctors/directory-18.webp'),
    label: 'Dra. Mariana Rocha Lima',
    specialty: 'Ginecologia e Obstetrícia',
    experience: '11 anos de experiência',
    expertise: [
      'Consultas ginecológicas',
      'Saúde menstrual',
      'Acompanhamento pré-natal',
      'Menopausa e climatério',
    ],
    audience: 'Adolescentes e adultos',
    featuredExpertise: [1, 2],
  },
  {
    id: '19',
    slug: 'ricardo-nunes-ferreira',
    portrait: imageUrl('doctors/directory-19.webp'),
    label: 'Dr. Ricardo Nunes Ferreira',
    specialty: 'Psiquiatria',
    experience: '13 anos de experiência',
    expertise: [
      'Consultas iniciais',
      'Transtornos de humor',
      'Estresse e insônia',
      'Acompanhamento psiquiátrico',
    ],
    audience: 'Adultos e idosos',
    featuredExpertise: [1, 2],
  },
  {
    id: '20',
    slug: 'andre-barbosa-souza',
    portrait: imageUrl('doctors/directory-20.webp'),
    label: 'Dr. André Barbosa Souza',
    specialty: 'Cardiologia',
    experience: '14 anos de experiência',
    expertise: [
      'Consultas cardiovasculares',
      'Controle da pressão arterial',
      'Prevenção de doenças do coração',
      'Reavaliação de exames',
    ],
    audience: 'Adultos e idosos',
    featuredExpertise: [1, 2],
  },
  {
    id: '34',
    slug: 'luciana-alves-gomes',
    portrait: imageUrl('doctors/directory-34.webp'),
    label: 'Dra. Luciana Alves Gomes',
    specialty: 'Saúde Reprodutiva',
    experience: '10 anos de experiência',
    expertise: [
      'Saúde reprodutiva',
      'Fertilidade',
      'Planejamento familiar',
      'Acompanhamento pós-parto',
    ],
    audience: 'Adultos',
    featuredExpertise: [1, 2],
  },
]

// Doctor directory copy and calls to action.
export const doctorsDirectory = {
  title: 'Equipe médica',
  description: 'Escolha um perfil para aprender sobre sua especialidade.',
  note: 'Perfis fictícios com fotografias ilustrativas.',
}

// Labels shared by the compact and full doctor cards.
export const doctorCardContent = {
  expertiseLabel: 'Áreas de atuação',
  profileAction: 'Ver perfil completo',
  profileAriaPrefix: 'Ver perfil completo: ',
}

// Extended profile page labels, sidebar facts, and related sections.
export const doctorDetailsContent = {
  parentLabel: 'Médicos',
  example: 'Perfil fictício · Fotografia ilustrativa',
  languagesLabel: 'Idiomas',
  contactAction: 'Pergunte sobre este perfil',
  aboutTitle: 'Sobre o médico',
  expertiseTitle: 'Áreas de atuação',
  educationTitle: 'Formação e qualificações',
  educationMedical: 'Educação médica',
  educationMedicalText: 'Graduação em Medicina (exemplo)',
  educationSpecialized: 'Formação especializada',
  consultationTitle: 'Informações sobre a consulta',
  feedbackTitle: 'Relatos de pacientes',
  feedbackCaption: 'Relato ilustrativo de paciente',
  relatedNote: 'Saiba mais sobre esta especialidade no catálogo de serviços.',
  relatedTitle: 'Mais perfis médicos',
  relatedLabel: 'Explore a equipe',
  facts: {
    availability: 'Disponibilidade',
    duration: 'Duração',
    location: 'Localização',
    locationText: 'Unidade principal · São Paulo (SP)',
    format: 'Modalidade de atendimento',
    price: 'Valor da consulta',
    priceText: 'Fale com a clínica',
  },
}
