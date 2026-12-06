import assert from 'node:assert/strict'
import { test } from 'node:test'
import { formatContactEmail } from '../../../server/domains/contact/application/formatContactEmail.js'
import { renderTemplate, renderTextTemplate } from '../../../server/mailers/utils/renderTemplate.js'
import { getEmailConfig } from '../../../server/config/email.js'
import { mailtrapEnv } from '../../fixtures/email.js'

test('o modo demonstrativo só permite transporte em Sandbox', () => {
  assert.equal(getEmailConfig({ ...mailtrapEnv, MAILTRAP_MODE: 'production' }), undefined)
  assert.equal(getEmailConfig({ ...mailtrapEnv, MAILTRAP_INBOX_ID: '' }), undefined)
  assert.equal(getEmailConfig(mailtrapEnv).options.sandbox, true)
})

test('renderiza a confirmação com layout compartilhado e dados escapados', () => {
  const html = renderTemplate('confirmation', {
    title: 'Mensagem recebida',
    name: 'Ana <Silva>',
  })

  assert.match(html, /<title>Mensagem recebida<\/title>/)
  assert.match(html, /Olá, Ana &lt;Silva&gt;/)
  assert.match(html, /Esta é uma notificação automática do site/)
  assert.match(renderTextTemplate('confirmation', { name: 'Ana <Silva>' }), /^Olá, Ana <Silva>\.\r\n\r\n/)
})

test('inclui os dados de contato escolhidos no e-mail', () => {
  const email = formatContactEmail({
    name: ' Ana & João ',
    replyByPhone: true,
    phone: '(11) 0000-0000',
    replyTime: 'Manhã',
    topic: 'Serviços',
    specialty: 'Ginecologia e Obstetrícia',
    message: ' Posso enviar uma pergunta? ',
  })

  assert.equal(email.subject, 'Pergunta à clínica: Serviços')
  assert.equal(
    email.text,
    [
      'Nome: Ana & João',
      'Retorno por telefone: (11) 0000-0000',
      'Horário preferido para retorno: Manhã',
      'Especialidade: Ginecologia e Obstetrícia',
      '',
      'Posso enviar uma pergunta?',
    ].join('\r\n'),
  )
  assert.match(email.html, /Ana &amp; João/)
  assert.match(email.html, /<img src="https:\/\/[^"]+\/brand\/logo\.png" alt="Aurora Health"/)
  assert.match(email.html, /Horário preferido para retorno<\/p>\s*<p[^>]*>Manhã/)
  assert.match(email.html, /Especialidade<\/p>\s*<p[^>]*>Ginecologia e Obstetrícia/)
  assert.doesNotMatch(email.html, /Profissional|mailto:|Responder ao remetente/)
})
