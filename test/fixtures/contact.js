export const contactWithEmail = {
  name: 'Ana Silva',
  email: 'ana@example.com',
  replyByPhone: false,
  topic: 'Serviços',
  specialty: 'Cardiologia',
  doctor: 'Dra. Maria',
  message: 'Gostaria de saber os horários de atendimento.\nObrigada!',
}

export const contactWithPhone = {
  ...contactWithEmail,
  email: '',
  phone: '(11) 91234-5678',
  replyByPhone: true,
  replyTime: 'Manhã',
}
