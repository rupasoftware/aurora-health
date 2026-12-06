import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSendContactMessage } from '../../server/domains/contact/application/sendContactMessage.js'
import { contactWithEmail } from '../fixtures/contact.js'
import { mailtrapEnv } from '../fixtures/email.js'

test('o envio preserva HTML, texto e Reply-To quando o transporte falha', async () => {
  const messages = []
  class UnavailableMailtrap {
    async send(message) {
      messages.push(message)
      throw new Error('Serviço indisponível')
    }
  }
  const send = createSendContactMessage(mailtrapEnv, UnavailableMailtrap)

  assert.equal(await send(contactWithEmail), 'failed')
  assert.equal(messages.length, 1)
  assert.deepEqual(messages[0].reply_to, { email: contactWithEmail.email })
  assert.match(messages[0].html, /Responder ao remetente/)
  assert.ok(messages[0].text.includes(contactWithEmail.message))
})
