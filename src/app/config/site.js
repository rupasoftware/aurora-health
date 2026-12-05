// Central site settings shared by the layout and contact features.
export const site = {
  name: 'Aurora Health',
  language: 'pt-BR',
  description: 'Clínica multidisciplinar em São Paulo (SP) com atendimento para toda a família, de pediatria à geriatria.',
  email: 'contato@aurorahealth.com.br',
  address: 'Av. Paulista, 1500, conj. 1201, Bela Vista, São Paulo (SP), CEP 01310-100',
  phone: '(11) 3254-7890',
  hours: 'Seg. a sex., das 8h às 19h | Sáb., das 8h às 13h',
}

// Header controls and accessibility labels.
export const headerContent = {
  menuLabel: 'Menu principal',
  menuToggleLabel: 'Abrir ou fechar o menu',
  phonePrefix: 'Telefone: ',
  askAction: 'Envie uma pergunta',
}

// Footer navigation and legal copy.
export const footerContent = {
  usefulTitle: 'Links úteis',
  helpTitle: 'Ajuda',
  contactTitle: 'Fale conosco',
  usefulLinks: [
    { to: '/', label: 'Início' },
    { to: '/sobre', label: 'Sobre nós' },
    { to: '/servicos', label: 'Nossos serviços' },
    { to: '/medicos', label: 'Nossa equipe médica' },
    { to: '/contato', label: 'Fale conosco' },
  ],
  helpLinks: [
    { to: '/perguntas-frequentes', label: 'Perguntas frequentes' },
    { to: '/termos-e-condicoes', label: 'Termos e condições' },
    { to: '/politica-de-privacidade', label: 'Política de privacidade' },
  ],
  rights: 'Todos os direitos reservados.',
  demoNote: 'Site de uma clínica fictícia',
}
