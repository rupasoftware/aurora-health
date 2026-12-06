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

test('Nginx serves prerendered routes with security headers and revalidation', async () => {
  const response = await fetch(new URL('/servicos', base))
  assert.equal(response.status, 200)
  assert.match(await response.text(), /<h1[^>]*>Nossos serviços<\/h1>/)
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  assert.equal(response.headers.get('x-frame-options'), 'DENY')
  assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin')
  assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/)
  assert.doesNotMatch(response.headers.get('server') ?? '', /nginx\//i)
  assert.equal(response.headers.get('cache-control'), 'no-cache')
})

test('Nginx serves a real 404 and redirects legacy links with their query parameters', async () => {
  const missing = await fetch(new URL('/medicos/detalhes/999999', base))
  assert.equal(missing.status, 404)
  assert.match(await missing.text(), /Página não encontrada/)
  const redirected = await fetch(new URL('/contactus?doctor=12', base), { redirect: 'manual' })
  assert.equal(redirected.status, 301)
  const target = new URL(redirected.headers.get('location'), base)
  assert.equal(target.pathname + target.search, '/contato?doctor=12')
})

// Static assets and dotfiles must not be served.
test('Nginx returns 404 for missing assets and hidden files', async () => {
  for (const path of ['/assets/missing.js', '/legacy/medics/missing.png', '/vendors/missing.css', '/fonts/missing.woff2', '/images/missing.webp', '/.env', '/.git/config']) {
    const response = await fetch(new URL(path, base))
    assert.equal(response.status, 404, path)
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff', path)
    assert.equal(response.headers.get('x-frame-options'), 'DENY', path)
    assert.doesNotMatch(await response.text(), /nginx\//i, path)
  }
})
