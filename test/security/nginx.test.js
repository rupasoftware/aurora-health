// Security checks against a running Nginx instance serving the built site.
import assert from 'node:assert/strict'
import { test } from 'node:test'

const base = process.env.TEST_ORIGIN ?? 'http://127.0.0.1:8080'

test('Nginx encaminha a API de contato sem armazenar a resposta em cache', async () => {
  const response = await fetch(new URL('/api/contact', base))
  assert.equal(response.status, 405)
  assert.equal(response.headers.get('allow'), 'POST')
  assert.equal(response.headers.get('cache-control'), 'no-store')
})

// Client-side routes must fall back to index.html and send the hardening headers.
test('Nginx serves client routes with security headers and revalidation', async () => {
  const response = await fetch(new URL('/servicos', base))
  assert.equal(response.status, 200)
  assert.match(await response.text(), /id="app"/)
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  assert.equal(response.headers.get('x-frame-options'), 'DENY')
  assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin')
  assert.doesNotMatch(response.headers.get('server') ?? '', /nginx\//i)
  assert.equal(response.headers.get('cache-control'), 'no-cache')
})

// Static assets and dotfiles must not be served.
test('Nginx returns 404 for missing assets and hidden files', async () => {
  for (const path of ['/assets/missing.js', '/medics/missing.png', '/images/missing.webp', '/.env', '/.git/config']) {
    const response = await fetch(new URL(path, base))
    assert.equal(response.status, 404, path)
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff', path)
    assert.equal(response.headers.get('x-frame-options'), 'DENY', path)
    assert.doesNotMatch(await response.text(), /nginx\//i, path)
  }
})
