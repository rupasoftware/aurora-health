import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createPagesContactHandler } from '../../server/domains/contact/controllers/pagesContactController.js'
import * as renderer from '../../server/mailers/utils/renderTemplate.js'
import { contactWithEmail } from '../fixtures/contact.js'

test('Pages valida o contato e envia HTML e texto somente ao Mailtrap Sandbox', async (t) => {
  const handle = createPagesContactHandler(renderer)
  const send = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://sandbox.api.mailtrap.io/api/send/123')
    assert.equal(options.headers.Authorization, 'Bearer test-token')
    const body = JSON.parse(options.body)
    assert.equal(body.from.email, 'sender@example.com')
    assert.equal(body.to[0].email, 'inbox@example.com')
    assert.equal(body.reply_to.email, contactWithEmail.email)
    assert.match(body.html, /&lt;b&gt;Teste&lt;\/b&gt;/)
    assert.match(body.text, /<b>Teste<\/b>/)
    return Response.json({ success: true })
  })
  const request = (origin = 'https://demo.example', message = { ...contactWithEmail, message: '<b>Teste</b>' }) =>
    new Request('https://demo.example/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: origin },
      body: JSON.stringify(message),
    })
  const env = {
    MAILTRAP_API_TOKEN: 'test-token',
    MAILTRAP_INBOX_ID: '123',
    CONTACT_EMAIL_FROM: 'sender@example.com',
    CONTACT_EMAIL_TO: 'inbox@example.com',
  }
  assert.equal((await handle({ request: request('https://external.example'), env })).status, 403)
  assert.equal((await handle({ request: request(undefined, { ...contactWithEmail, website: 'spam' }), env })).status, 400)
  assert.equal((await handle({ request: request(undefined, 'x'.repeat(17000)), env })).status, 413)
  assert.equal((await handle({ request: request(), env: { ...env, MAILTRAP_MODE: 'live' } })).status, 503)
  const accepted = await handle({ request: request(), env })
  assert.equal(accepted.status, 204)
  assert.equal(accepted.headers.get('Cache-Control'), 'no-store')
  assert.equal(send.mock.callCount(), 1)
  assert.equal((await handle({ request: request(), env: {} })).status, 503)
  assert.equal((await handle({ request: request(), env })).status, 429)
})
