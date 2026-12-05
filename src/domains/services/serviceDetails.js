// Extended service details keyed by service id; ids link back to the catalog.
export const serviceDetails = {
  35: {
    lead: 'Consultas especializadas para ouvido, nariz, garganta, alterações auditivas, sinusite e outras condições respiratórias.',
    overview: [
      'A Otorrinolaringologia cuida de ouvido, nariz e garganta em um só lugar. Você pode entender melhor os tipos de queixas atendidas antes de marcar uma consulta.',
    ],
    topics: [
      {
        title: 'Dor de ouvido e perda auditiva',
        description: 'Consulte sobre zumbido, infecções de ouvido, dificuldade para ouvir e acompanhamento com fonoaudiólogo.',
      },
      {
        title: 'Sinusite e problemas nasais',
        description: 'Informações sobre obstrução nasal, rinite, sinusite e outras condições das fossas nasais.',
      },
      {
        title: 'Dor de garganta e rouquidão',
        description: 'Pergunte sobre faringite, amigdalite, problemas de voz e dificuldade para engolir.',
      },
    ],
    audience: 'Crianças e adultos',
    enquiry: 'Pergunte quais faixas etárias atendemos e se é necessário encaminhamento médico.',
    doctorIds: [],
    relatedIds: ['38', '41', '43'],
  },
  36: {
    overview: [
      'A Dermatologia atende primeiras visitas e acompanhamentos para pele, cabelo e unhas. Veja abaixo os principais tópicos que podem ser abordados na consulta.',
    ],
    topics: [
      {
        title: 'Doenças de pele',
        description: 'Consulte sobre acne, eczema, psoríase, dermatite e outras alterações cutâneas.',
      },
      {
        title: 'Queda de cabelo e couro cabeludo',
        description: 'Informações sobre alopecia, caspa, seborreia e cuidados capilares.',
      },
      {
        title: 'Unhas e micoses',
        description: 'Pergunte sobre micoses de unha, micoses de pele e tratamentos antifúngicos.',
      },
    ],
    audience: 'Adolescentes e adultos',
    enquiry: 'Leve exames anteriores ou uma lista de produtos de skincare que já utiliza.',
    doctorIds: ['14'],
    relatedIds: ['41', '38', '43'],
  },
  37: {
    overview: [
      'A Cardiologia oferece consulta para avaliação do coração, controle da pressão arterial e prevenção de infarto e AVC. Você pode levar exames anteriores para reavaliação.',
    ],
    topics: [
      {
        title: 'Consulta cardiológica',
        description: 'Avaliação de dor no peito, palpitações, falta de ar e fatores de risco cardiovascular.',
      },
      {
        title: 'Controle da pressão arterial',
        description: 'Acompanhamento da hipertensão, ajuste de medicamentos e medidas preventivas.',
      },
      {
        title: 'Reavaliação de exames',
        description: 'Leve ecocardiograma, teste de esforço, Holter e outros exames para interpretação.',
      },
    ],
    audience: 'Adultos e idosos',
    enquiry: 'Leve resultados de exames anteriores e lista de medicamentos em uso.',
    doctorIds: ['20'],
    relatedIds: ['41', '43', '47'],
  },
  38: {
    overview: [
      'A Pediatria acompanha crianças e adolescentes desde o nascimento até a fase adulta jovem, com foco em vacinação, crescimento, desenvolvimento e doenças infantis.',
    ],
    topics: [
      {
        title: 'Consultas de rotina infantil',
        description: 'Avaliação do desenvolvimento, vacinas em dia, alimentação e sono da criança.',
      },
      {
        title: 'Crescimento e desenvolvimento',
        description: 'Acompanhamento de marcos do desenvolvimento, comportamento e aprendizagem.',
      },
      {
        title: 'Recém-nascidos e adolescentes',
        description: 'Cuidados específicos para bebês de colo e saúde do adolescente.',
      },
    ],
    audience: 'Crianças, adolescentes e seus cuidadores',
    enquiry: 'Leve a caderneta de vacinação e o prontuário da criança, se tiver.',
    doctorIds: ['12'],
    relatedIds: ['41', '35', '43'],
  },
  39: {
    overview: [
      'A Ortopedia trata de ossos, articulações, lesões esportivas, fraturas e problemas de coluna e mobilidade. Você pode levar exames de imagem para a consulta.',
    ],
    topics: [
      {
        title: 'Dor nas articulações e mobilidade',
        description: 'Avaliação de artrose, artrite, dor no joelho, quadril, ombro e rigidez articular.',
      },
      {
        title: 'Lesões esportivas',
        description: 'Tratamento de entorses, distensões, lesões de ligamentos e tendões.',
      },
      {
        title: 'Fraturas e coluna vertebral',
        description: 'Acompanhamento de fraturas, hérnia de disco, escoliose e problemas de coluna.',
      },
    ],
    audience: 'Adultos e idosos',
    enquiry: 'Leve radiografias, ressonâncias ou tomografias que já tenha feito.',
    doctorIds: ['11'],
    relatedIds: ['47', '42', '41'],
  },
  40: {
    overview: [
      'A Ginecologia e Obstetrícia acompanha a saúde da mulher em todas as fases da vida, com consultas de rotina, planejamento familiar, pré-natal e menopausa.',
    ],
    topics: [
      {
        title: 'Consultas ginecológicas',
        description: 'Exame preventivo (Papanicolau), saúde menstrual, infecções e anticoncepção.',
      },
      {
        title: 'Acompanhamento da gravidez',
        description: 'Pré-natal, ultrassonografias, planejamento do parto e pós-parto.',
      },
      {
        title: 'Saúde reprodutiva',
        description: 'Fertilidade, planejamento familiar e aconselhamento pré-concepcional.',
      },
    ],
    audience: 'Adolescentes e adultos',
    enquiry: 'Leve exames anteriores e anote a data da última menstruação.',
    doctorIds: ['18', '34'],
    relatedIds: ['38', '43', '41'],
  },
  41: {
    overview: [
      'A Medicina da Família é o ponto de partida para cuidados gerais de saúde do adulto, prevenção de doenças e coordenação com outras especialidades. Inclui acompanhamento de diabetes e hipertensão.',
    ],
    topics: [
      {
        title: 'Consultas gerais de saúde',
        description: 'Check-up anual, avaliação de sintomas e encaminhamento para especialistas.',
      },
      {
        title: 'Cuidados preventivos',
        description: 'Exames de rotina, vacinas do adulto e orientações de estilo de vida saudável.',
      },
      {
        title: 'Acompanhamento do diabetes',
        description: 'Controle da glicemia, uso de insulina e medicamentos, e prevenção de complicações.',
      },
    ],
    audience: 'Adultos e idosos',
    enquiry: 'Leve resultados de exames de sangue recentes e lista de medicamentos.',
    doctorIds: ['13'],
    relatedIds: ['37', '43', '38'],
  },
  42: {
    overview: [
      'A Cirurgia Geral avalia pacientes que precisam de procedimentos cirúrgicos, revisa encaminhamentos e orienta sobre o pós-operatório.',
    ],
    topics: [
      {
        title: 'Primeira consulta cirúrgica',
        description: 'Avaliação de hérnias, vesícula, pele e outras condições que podem precisar de cirurgia.',
      },
      {
        title: 'Preparação para cirurgia',
        description: 'Exames pré-operatórios, jejum, medicamentos a suspender e cuidados internos.',
      },
      {
        title: 'Pós-operatório',
        description: 'Acompanhamento da cicatrização, retirada de pontos e retorno às atividades.',
      },
    ],
    audience: 'Adultos com indicação de cirurgia ou encaminhamento médico',
    enquiry: 'Leve o encaminhamento médico e exames que já tenha realizado.',
    doctorIds: [],
    relatedIds: ['39', '43', '41'],
  },
  43: {
    overview: [
      'O Laboratório coleta amostras para exames de sangue, urina e outros testes, com orientação sobre preparo e entrega de resultados.',
    ],
    topics: [
      {
        title: 'Coleta de amostras',
        description: 'Horários de coleta, jejum necessário e onde realizar a coleta de sangue e urina.',
      },
      {
        title: 'Pedidos de exames',
        description: 'Confirme se é necessário pedido médico ou encaminhamento para cada exame.',
      },
      {
        title: 'Resultado de exames',
        description: 'Como acessar laudos, prazos de entrega e com quem falar sobre dúvidas nos resultados.',
      },
    ],
    audience: 'Pessoas com pedido de exames médicos',
    enquiry: 'Confirme o horário de coleta e se precisa de jejum antes do exame.',
    doctorIds: [],
    relatedIds: ['41', '37', '40'],
  },
  46: {
    overview: [
      'A Psiquiatria atende adultos com queixas de ansiedade, depressão, transtornos de humor, estresse e insônia, com escuta acolhedora e plano de tratamento individualizado.',
    ],
    topics: [
      {
        title: 'Consulta inicial',
        description: 'A primeira conversa investiga sintomas, histórico familiar e impactos na vida cotidiana.',
      },
      {
        title: 'Ansiedade, estresse e sono',
        description: 'Tratamento de transtornos de ansiedade, estresse crônico e dificuldades para dormir.',
      },
      {
        title: 'Acompanhamento terapêutico',
        description: 'Ajuste de medicamentos, psicoterapia e revisão periódica do quadro clínico.',
      },
    ],
    audience: 'Adultos que buscam apoio em saúde mental',
    enquiry: 'Pergunte sobre formatos de consulta presencial ou por telemedicina.',
    doctorIds: ['19'],
    relatedIds: ['41', '38', '47'],
  },
  47: {
    overview: [
      'A Fisioterapia oferece reabilitação para mobilidade, dor muscular, recuperação pós-cirúrgica e condições neurológicas, com avaliação funcional e plano de exercícios.',
    ],
    topics: [
      {
        title: 'Movimento e mobilidade',
        description: 'Avaliação da marcha, equilíbrio, postura e limitações funcionais do dia a dia.',
      },
      {
        title: 'Lesões e pós-operatório',
        description: 'Reabilitação após fraturas, cirurgias ortopédicas e lesões esportivas.',
      },
      {
        title: 'Reabilitação contínua',
        description: 'Acompanhamento do progresso, exercícios em casa e alta do tratamento.',
      },
    ],
    audience: 'Adultos e idosos que precisam de reabilitação física',
    enquiry: 'Leve laudo médico, exames de imagem e relatórios de fisioterapia anteriores, se houver.',
    doctorIds: [],
    relatedIds: ['39', '41', '42'],
  },
  geriatria: {
    overview: [
      'A Geriatria acompanha a saúde de pessoas idosas e considera a rotina, o histórico de saúde e a autonomia no atendimento.',
    ],
    topics: [
      {
        title: 'Avaliação da saúde',
        description: 'Conversa sobre histórico, rotina e necessidades de cuidado.',
      },
      {
        title: 'Autonomia e mobilidade',
        description: 'Acompanhamento das dificuldades que afetam as atividades do dia a dia.',
      },
    ],
    audience: 'Pessoas idosas e seus cuidadores',
    enquiry: 'Consulte a equipe sobre disponibilidade e como preparar a primeira visita.',
    doctorIds: [],
    relatedIds: ['41', '47', '37'],
  },
}
