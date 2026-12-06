// Static content for the contact page (all copy is pt-BR).
export const contactHeader = {
  title: 'Fale conosco',
  description: 'Encontre os dados de contato da clínica, verifique os horários de atendimento ou envie sua pergunta para nossa equipe.',
}

export const contactItems = [
  { field: 'address', icon: 'fa-map-marker', label: 'Endereço' },
  { field: 'phone', icon: 'fa-phone', label: 'Telefone' },
  { field: 'email', icon: 'fa-envelope-o', label: 'E-mail' },
  { field: 'hours', icon: 'fa-clock-o', label: 'Horário de atendimento' },
]

// Clinic details block shown next to the message form.
export const contactInfo = {
  label: 'Informação clínica',
  title: 'Planeje sua visita',
  description: 'São detalhes de uma clínica fictícia.',
}

export const contactMessage = {
  title: 'Envie uma pergunta',
  note: 'Este formulário é demonstrativo. Use apenas dados fictícios e nunca inclua informações pessoais ou médicas reais.',
}

// Labels, options, and feedback shown by the contact form.
export const contactForm = {
  replyLegend: 'Como podemos responder?',
  nameLabel: 'Seu nome',
  namePlaceholder: 'Visitante Exemplo',
  replyMethodLabel: 'Como prefere receber a resposta?',
  replyMethods: { email: 'E-mail', phone: 'Telefone' },
  emailLabel: 'Seu e-mail',
  emailPlaceholder: 'visitante@exemplo.example',
  phoneLabel: 'Seu telefone',
  phonePlaceholder: '(11) 0000-0000',
  replyTimeLabel: 'Melhor horário para retorno (opcional)',
  replyTimeDefault: 'Qualquer horário de atendimento',
  replyTimes: ['Manhã', 'Tarde'],
  subjectLegend: 'Qual é o assunto da sua pergunta?',
  subjectLabel: 'Assunto',
  topics: {
    general: 'Pergunta geral',
    services: 'Serviços',
    doctors: 'Médicos',
    hours: 'Horário de atendimento',
  },
  specialtyLabel: 'Especialidade (opcional)',
  specialtyPlaceholder: 'Selecione uma especialidade',
  doctorLabel: 'Profissional (opcional)',
  doctorPlaceholder: 'Selecione um profissional',
  messageLabel: 'Sua pergunta',
  messagePlaceholder: 'Exemplo: Que serviços estão disponíveis para fisioterapia?',
  submit: 'Enviar mensagem',
  sending: 'Enviando mensagem…',
  sent: 'Mensagem enviada à caixa de testes da demonstração.',
  sendError: 'Não foi possível enviar a mensagem. Tente novamente.',
  rateLimited: 'Aguarde um momento antes de enviar outra mensagem.',
}
