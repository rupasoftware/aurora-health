import { imageUrl } from '../../shared/ui/imageUrl.js'

// Static content for the About page (all copy is pt-BR).
export const clinicImage = imageUrl('consultations/family-consultation.webp')

export const aboutHeader = {
  title: 'Sobre a Aurora Health',
  current: 'Sobre nós',
  description: 'Conheça nossa história, missão e a equipe multidisciplinar dedicada a cuidar da saúde da sua família.',
}

export const aboutStory = {
  label: 'Quem somos',
  title: 'Saúde de qualidade, perto de você',
  paragraphs: [
    'A Aurora Health é uma clínica multidisciplinar localizada na Avenida Paulista, em São Paulo. Unimos diferentes especialidades médicas em um só lugar para atender pacientes de todas as idades, desde crianças até idosos.',
    'Nosso objetivo é oferecer atendimento acolhedor, exames diagnósticos precisos e acompanhamento contínuo, sempre com foco no bem-estar e na qualidade de vida de cada paciente.',
  ],
}

export const guideLinks = [
  {
    to: '/servicos',
    icon: 'fa-heartbeat',
    title: 'Conheça nossas especialidades',
    description: 'Veja todas as áreas médicas atendidas pela clínica, de cardiologia a fisioterapia.',
    action: 'Ver especialidades',
  },
  {
    to: '/medicos',
    icon: 'fa-user-md',
    title: 'Conheça nossa equipe',
    description: 'Confira os perfis dos médicos, formações e áreas de atuação de cada profissional.',
    action: 'Ver equipe',
  },
  {
    to: '/contato',
    icon: 'fa-envelope-o',
    title: 'Entre em contato',
    description: 'Tire dúvidas, solicite informações ou marque uma visita pela nossa página de contato.',
    action: 'Ver contato',
  },
]

export const principles = [
  { icon: 'fa-bullseye', title: 'Missão', description: 'Promover saúde e bem-estar com atendimento médico acessível, humanizado e de excelência.' },
  { icon: 'fa-eye', title: 'Visão', description: 'Ser referência em cuidado multidisciplinar, integrando diferentes especialidades para a saúde da família.' },
  { icon: 'fa-heart-o', title: 'Valores', description: 'Respeito, ética, empatia e responsabilidade em cada atendimento realizado.' },
]

export const commitments = [
  { icon: 'fa-users', title: 'Atendimento multidisciplinar', description: 'Mais de 10 especialidades médicas reunidas em um único espaço.' },
  { icon: 'fa-heartbeat', title: 'Cuidado humanizado', description: 'Escuta ativa e atenção individualizada para cada paciente e sua história.' },
  { icon: 'fa-shield', title: 'Segurança e qualidade', description: 'Protocolos de atendimento baseados em evidências e boas práticas médicas.' },
  { icon: 'fa-wheelchair', title: 'Acessibilidade', description: 'Clínica preparada para receber todos com conforto, dignidade e respeito.' },
]

export const steps = [
  { title: 'Escolha a especialidade', description: 'Identifique qual médico atende a sua necessidade de saúde.' },
  { title: 'Entre em contato', description: 'Envie uma mensagem ou ligue para tirar dúvidas e marcar consulta.' },
  { title: 'Compareça ao consultório', description: 'Leve documentos, exames anteriores e chegue com 15 minutos de antecedência.' },
]

export const photos = [
  {
    caption: 'Recepção',
    image: imageUrl('clinic/clinic-lobby.webp'),
    icon: 'fa-user',
    description: 'Espaço de acolhimento desde a sua chegada.',
  },
  {
    caption: 'Consultório médico',
    image: imageUrl('clinic/about-office.webp'),
    icon: 'fa-stethoscope',
    description: 'Ambiente privativo para consultas e avaliações médicas.',
  },
  {
    caption: 'Sala de espera',
    image: imageUrl('clinic/about-waiting.webp'),
    icon: 'fa-clock-o',
    description: 'Conforto e tranquilidade enquanto você aguarda sua consulta.',
  },
]

// Section copy, calls to action, and gallery labels for the About page.
export const aboutSections = {
  purpose: {
    title: 'O que nos move',
    label: 'Nosso propósito',
    description: 'Princípios que orientam nossa atuação.',
  },
  commitment: {
    label: 'Nosso compromisso',
    title: 'Cuidado em cada detalhe',
    description: 'Além das consultas, o cuidado inclui escuta, orientações claras e atenção às necessidades de cada paciente.',
  },
  steps: {
    label: 'Seu atendimento',
    title: 'Do primeiro contato ao cuidado',
  },
  guide: {
    title: 'Encontre o que você precisa',
    label: 'Explore a clínica',
  },
  spaces: {
    title: 'Um ambiente pensado para você',
    label: 'Conheça nosso espaço',
    description: 'Conheça os espaços de atendimento da clínica fictícia.',
    galleryLabel: 'Galeria',
    closeLabel: 'Fechar galeria',
    previousLabel: 'Foto anterior',
    nextLabel: 'Próxima foto',
    openPrefix: 'Abrir ',
    imageAltSuffix: ' imagem ilustrativa',
  },
}
