// Build the mailto: draft used by the contact form. Labels are user-facing (pt-BR).
function buildDetails(contact) {
  const details = [
    'Nome: ' + contact.name.trim(),
    contact.replyByPhone
      ? 'Retorno por telefone: ' + contact.phone.trim()
      : 'Retorno por e-mail: ' + contact.email.trim(),
  ]

  if (contact.replyByPhone && contact.replyTime)
    details.push('Horário preferido para retorno: ' + contact.replyTime)
  if (contact.specialty) details.push('Especialidade: ' + contact.specialty)
  if (contact.doctor) details.push('Profissional: ' + contact.doctor)

  return details
}

export function prepareContactDraft(contact, email) {
  const subject = encodeURIComponent('Pergunta à clínica: ' + contact.topic)
  const body = encodeURIComponent([...buildDetails(contact), '', contact.message.trim()].join('\r\n'))
  return `mailto:${email}?subject=${subject}&body=${body}`
}
