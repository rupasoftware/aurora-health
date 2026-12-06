import assert from 'node:assert/strict'
import { test } from 'node:test'
import { onRequest } from '../../functions/api/contact.js'

test('a função do Pages encaminha somente o contato para a origem HTTPS configurada', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url: url.href, method: options.method, headers: options.headers })
    assert.deepEqual(await new Response(options.body).json(), { message: 'Teste' })
    return new Response(null, { status: 429, headers: { 'Retry-After': '60' } })
  })
  const request = (origin) => new Request('https://demo.example/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin, Authorization: 'irrelevante' },
    body: JSON.stringify({ message: 'Teste' }),
  })
  const env = { CONTACT_API_ORIGIN: 'https://api.example' }
  assert.equal((await onRequest({ request: request('https://external.example'), env })).status, 403)
  assert.equal((await onRequest({ request: request('https://demo.example'), env: {} })).status, 503)
  const response = await onRequest({ request: request('https://demo.example'), env })
  assert.equal(response.status, 429)
  assert.equal(response.headers.get('Cache-Control'), 'no-store')
  assert.equal(response.headers.get('Retry-After'), '60')
  assert.deepEqual(calls, [{
    url: 'https://api.example/api/contact',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  }])
})
