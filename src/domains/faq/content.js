// FAQ content. `visitQuestions` is reused on the home page.
export const faqHeader = {
  "title": "Perguntas frequentes",
  "description": "Encontre respostas claras sobre a Aurora Health, nossas especialidades médicas, convênios e como agendar sua consulta."
}

export const visitQuestions = [
  {
    "question": "Quais são os horários de atendimento?",
    "answer": [
      "Consulte o horário e o endereço na ",
      {
        "to": "/contato#contact-details",
        "text": "página de contato"
      },
      "."
    ]
  },
  {
    "question": "Preciso marcar consulta antes de ir?",
    "answer": [
      "O ",
      {
        "to": "/contato#mensagem",
        "text": "formulário de contato"
      },
      " recebe dúvidas gerais e prepara um rascunho de e-mail. Para marcar consulta, entre em contato diretamente pelo telefone ou e-mail da clínica."
    ]
  },
  {
    "question": "A clínica atende convênios médicos?",
    "answer": [
      "Atendemos particulares e alguns convênios. Entre em contato pelo ",
      {
        "to": "/contato",
        "text": "formulário de contato"
      },
      " ou telefone para verificar se o seu plano é aceito."
    ]
  },
  {
    "question": "Como posso entrar em contato?",
    "answer": [
      "Abra o ",
      {
        "to": "/contato#mensagem",
        "text": "formulário de contato"
      },
      ", escolha o assunto e escreva sua pergunta. Pode indicar a especialidade ou o médico desejado. Ao clicar em “Abrir rascunho de e-mail”, seu aplicativo de e-mail abre a mensagem pronta para revisão."
    ]
  }
]

export const faqQuestions = [
  {
    "question": "A Aurora Health é uma clínica real?",
    "answer": [
      "Sim. A Aurora Health é uma clínica multidisciplinar localizada na Av. Paulista, em São Paulo, atendendo pacientes de todas as idades."
    ]
  },
  {
    "question": "Quais especialidades estão disponíveis?",
    "answer": [
      "O ",
      {
        "to": "/servicos",
        "text": "catálogo de serviços"
      },
      " reúne 11 especialidades, incluindo cardiologia, pediatria, dermatologia, ginecologia, ortopedia, fisioterapia e outras. Cada página detalha os atendimentos oferecidos."
    ]
  },
  {
    "question": "Como conhecer os médicos da clínica?",
    "answer": [
      "Acesse a ",
      {
        "to": "/medicos",
        "text": "equipe médica"
      },
      " e veja o perfil de cada profissional, com formação, especialidade, tempo de experiência e áreas de atuação."
    ]
  },
  ...visitQuestions,
  {
    "question": "O site permite agendamento online?",
    "answer": [
      "Não. O site serve para tirar dúvidas e enviar mensagens. O agendamento de consultas é feito por telefone ou diretamente na clínica."
    ]
  },
  {
    "question": "Que informações devo incluir na mensagem?",
    "answer": [
      "Descreva sua dúvida de forma geral, como qual especialidade procura ou sintomas leves. Evite enviar prontuários, laudos de exames ou documentos de identidade pelo formulário."
    ]
  }
]

// Accessibility label for the FAQ list section.
export const faqUi = {
  listLabel: 'Perguntas e respostas',
}
