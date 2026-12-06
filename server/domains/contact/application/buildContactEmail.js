import { escapeHtml } from '../../../mailers/utils/templateRenderer.js'

function buildDetails(contact) {
  const details = [
    ['Nome', contact.name.trim()],
    contact.replyByPhone
      ? ['Retorno por telefone', contact.phone.trim()]
      : ['Retorno por e-mail', contact.email.trim()],
  ]

  if (contact.replyByPhone && contact.replyTime)
    details.push(['Horário preferido para retorno', contact.replyTime])
  if (contact.specialty) details.push(['Especialidade', contact.specialty])
  if (contact.doctor) details.push(['Profissional', contact.doctor])

  return details
}

function renderText(value) {
  return value.split(/(\S{32,})/u)
    .map((part, index) => index % 2
      ? part.match(/.{1,20}/gu).map(escapeHtml).join('<wbr>')
      : escapeHtml(part))
    .join('')
}

function renderContactEmail(contact, details, message, renderTemplate) {
  const replyUrl = contact.replyByPhone ? '' : 'mailto:' + encodeURIComponent(contact.email.trim()).replace('%40', '@')
  const rows = details.map(([label, value], index) => {
    const content = index === 1 && replyUrl
      ? `<a href="${replyUrl}" style="color:#00747c">${renderText(value)}</a>`
      : renderText(value)

    return `<p style="margin:0;color:#536568;font-size:10px;text-transform:uppercase">${escapeHtml(label)}</p>
      <p style="margin:3px 0 ${index === details.length - 1 ? '0' : '10px'};font-size:13px">${content}</p>`
  }).join('\n')

  return renderTemplate('contact', { title: 'Nova mensagem de contato', topic: contact.topic }, {
    details: rows,
    message: renderText(message).replace(/\r\n|\r|\n/g, '<br>'),
    replyAction: replyUrl
      ? `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:14px 0 0">
          <tr><td style="padding:10px 12px;border:1px solid #003b46;border-radius:5px;background-color:#eaf2f5">
            <a href="${replyUrl}" style="color:#003b46;font-size:12px;font-weight:bold">Responder ao remetente</a>
          </td></tr>
        </table>`
      : '',
  })
}

export function buildContactEmail(contact, { renderTemplate, renderTextTemplate }) {
  const details = buildDetails(contact)
  const message = contact.message.trim()
  return {
    subject: 'Pergunta à clínica: ' + contact.topic,
    text: renderTextTemplate('contact', {
      details: details.map(([label, value]) => `${label}: ${value}`).join('\r\n'),
      message,
    }),
    html: renderContactEmail(contact, details, message, renderTemplate),
  }
}
