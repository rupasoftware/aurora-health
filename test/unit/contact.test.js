import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { test } from 'node:test'
import { createContactHandler } from '../../server/contact.js'
import { formatContactEmail } from '../../src/domains/contact/application/formatContactEmail.js'
import { renderTemplate } from '../../src/shared/email/utils/renderTemplate.js'
import { validateContact } from '../../src/domains/contact/domain/contactMessage.js'

// The phone is only validated when the visitor selects a phone reply.
test('valida o método de retorno ativo e rejeita perguntas em branco', () => {
  const fields = { name: 'Visitante', message: '   ', phone: '123', replyByPhone: false }
  assert.deepEqual(validateContact(fields), { message: 'Escreva uma pergunta.' })
  assert.deepEqual(validateContact({ ...fields, replyByPhone: true }), {
    message: 'Escreva uma pergunta.',
    phone: 'Informe um telefone com 7 a 15 dígitos.',
  })
})

test('renderiza a confirmação com layout compartilhado e dados escapados', () => {
  const html = renderTemplate('confirmation', {
    title: 'Mensagem recebida',
    name: 'Ana <Silva>',
  })

  assert.match(html, /<title>Mensagem recebida<\/title>/)
  assert.match(html, /Olá, Ana &lt;Silva&gt;/)
  assert.match(html, /Esta é uma notificação automática do site/)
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

test('a API valida os dados e confirma somente o envio aceito pelo provedor', async (t) => {
  const env = {
    MAILTRAP_API_TOKEN: 'test-key',
    MAILTRAP_INBOX_ID: '12345',
    CONTACT_EMAIL_FROM: 'site@example.com',
    CONTACT_EMAIL_TO: 'recepcao@example.com',
  }
  const deliveries = []
  let providerSuccess = true
  class TestMailtrapClient {
    constructor(options) {
      assert.deepEqual(options, { token: 'test-key', sandbox: true, sandboxId: 12345 })
    }

    async send(message) {
      deliveries.push(message)
      return { success: providerSuccess }
    }
  }
  let handler = createContactHandler(env, TestMailtrapClient)
  const server = createServer((request, response) => handler(request, response))
  server.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')

  const fields = {
    name: 'Ana', email: 'ana@example.com', replyByPhone: false,
    topic: 'Pergunta geral', message: 'Qual é o horário?\n<em>Teste & retorno</em>',
  }
  const submit = (body) => fetch(`http://127.0.0.1:${server.address().port}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  assert.equal((await submit({ ...fields, email: 'ana@example.com, outro@example.com' })).status, 400)
  assert.equal((await submit({ ...fields, message: 'x'.repeat(17000) })).status, 413)
  assert.equal(deliveries.length, 0)

  assert.equal((await submit({ ...fields, to: 'outro@example.com' })).status, 204)
  const { html, ...delivery } = deliveries[0]
  assert.deepEqual(delivery, {
    from: { email: 'site@example.com' },
    to: [{ email: 'recepcao@example.com' }],
    reply_to: { email: 'ana@example.com' },
    subject: 'Pergunta à clínica: Pergunta geral',
    text: 'Nome: Ana\r\nRetorno por e-mail: ana@example.com\r\n\r\nQual é o horário?\n<em>Teste & retorno</em>',
  })
  assert.match(html, /href="mailto:ana@example\.com"[^>]*>ana@example\.com/)
  assert.match(html, /href="mailto:ana@example\.com"[^>]*>Responder ao remetente/)
  assert.match(html, /Qual é o horário\?<br>&lt;em&gt;Teste &amp; retorno&lt;\/em&gt;/)
  assert.doesNotMatch(html, /<em>/)

  providerSuccess = false
  assert.equal((await submit({ ...fields, replyByPhone: true, phone: '(11) 91234-5678' })).status, 502)
  assert.equal(deliveries[1].reply_to, undefined)
  assert.match(deliveries[1].text, /Retorno por telefone: \(11\) 91234-5678/)

  handler = createContactHandler({ ...env, MAILTRAP_INBOX_ID: 'invalido' }, TestMailtrapClient)
  assert.equal((await submit(fields)).status, 503)
  assert.equal(deliveries.length, 2)
})
