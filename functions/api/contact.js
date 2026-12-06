export async function onRequest({ request, env }) {
  const noStore = { 'Cache-Control': 'no-store' }
  const respond = (status, headers = {}) => new Response(null, { status, headers: { ...noStore, ...headers } })
  if (request.method !== 'POST') return respond(405, { Allow: 'POST' })
  const origin = request.headers.get('Origin')
  if (request.headers.get('Sec-Fetch-Site') === 'cross-site' || (origin && origin !== new URL(request.url).origin)) {
    return respond(403)
  }
  const type = request.headers.get('Content-Type')
  if (type?.split(';')[0].trim() !== 'application/json') return respond(415)
  if (Number(request.headers.get('Content-Length')) > 16384) return respond(413)

  const backend = URL.parse(env.CONTACT_API_ORIGIN || '')
  if (backend?.protocol !== 'https:' || backend.username || backend.password || backend.pathname !== '/' || backend.search || backend.hash || backend.origin === new URL(request.url).origin) {
    return respond(503)
  }
  try {
    const response = await fetch(new URL('/api/contact', backend), {
      method: 'POST',
      headers: { 'Content-Type': type },
      body: request.body,
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    })
    const retryAfter = response.headers.get('Retry-After')
    await response.body?.cancel()
    return respond(response.status, retryAfter ? { 'Retry-After': retryAfter } : {})
  } catch {
    return respond(502)
  }
}
