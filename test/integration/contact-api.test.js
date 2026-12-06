import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { createContactHandler } from '../../server/routes/contact.routes.js'
import { mailtrapEnv } from '../fixtures/email.js'

test('a API valida os dados e confirma somente o envio aceito pelo provedor', async (t) => {
  const env = mailtrapEnv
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
  for (let request = 0; request < 5; request++) {
    assert.equal((await submit(fields)).status, 503)
  }
  const limited = await submit(fields)
  assert.equal(limited.status, 429)
  assert.equal(limited.headers.get('retry-after'), '60')
  assert.equal(deliveries.length, 2)
})
